-- ZOQ's Gallery — put stock back when an order is cancelled
--
-- create_order() takes stock off as soon as an order is placed, but nothing
-- ever returned it: cancelling an order (a refused COD parcel, a prank order)
-- left those pieces missing from stock for good.
--
-- A trigger rather than app code, so stock and status always change together
-- in one transaction, whichever path changes the status.
--
-- Orders cancelled before this migration are left alone: their stock may
-- already have been corrected by hand. stock_restored_at records which orders
-- this trigger has restored, so reopening one of those older orders never
-- takes its stock off a second time.
alter table orders
  add column stock_restored_at timestamptz;

create or replace function sync_stock_with_order_cancellation()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
declare
  v_item record;
  v_direction integer;
  v_change integer;
  v_new_quantity integer;
  v_sku text;
begin
  if new.status = 'cancelled' and new.stock_restored_at is null then
    v_direction := 1;
    new.stock_restored_at := now();
  elsif old.status = 'cancelled' and new.stock_restored_at is not null then
    -- Reopened: the pieces are needed for this order again.
    v_direction := -1;
    new.stock_restored_at := null;
  else
    return new;
  end if;

  for v_item in
    select product_id, variant_id, product_name, variant_name, quantity
      from order_items
      where order_id = new.id
      order by product_id, variant_id
  loop
    v_change := v_direction * v_item.quantity;
    v_new_quantity := null;

    -- The product was deleted, or this item's option was: there is no longer
    -- a stock count that is known to be the one the sale came from.
    if v_item.product_id is null
      or (v_item.variant_id is null and v_item.variant_name is not null)
    then
      continue;
    end if;

    -- Same rule as create_order(): an option with its own stock count uses
    -- it, otherwise it shares the product's.
    if v_item.variant_id is not null then
      update product_variants
        set stock = stock + v_change
        where id = v_item.variant_id
          and stock is not null
          and stock + v_change >= 0
        returning stock, sku into v_new_quantity, v_sku;

      if not found and exists (
        select 1 from product_variants
          where id = v_item.variant_id and stock is not null
      ) then
        raise exception 'Not enough stock of % to reopen this order.', v_item.product_name
          using errcode = 'P0001';
      end if;
    end if;

    if v_new_quantity is null then
      update products
        set stock = stock + v_change
        where id = v_item.product_id and stock + v_change >= 0
        returning stock, sku into v_new_quantity, v_sku;

      if not found then
        raise exception 'Not enough stock of % to reopen this order.', v_item.product_name
          using errcode = 'P0001';
      end if;
    end if;

    insert into inventory_movements (
      product_id, variant_id, sku, movement_type, quantity_change,
      previous_quantity, new_quantity, reason, reference_number, created_by
    ) values (
      v_item.product_id, v_item.variant_id, v_sku,
      case when v_direction = 1 then 'return' else 'sale' end,
      v_change, v_new_quantity - v_change, v_new_quantity,
      case when v_direction = 1 then 'Order cancelled' else 'Cancelled order reopened' end,
      new.order_number, auth.uid()
    );
  end loop;

  return new;
end;
$$;

revoke execute on function sync_stock_with_order_cancellation() from public, anon, authenticated;

create trigger trg_orders_sync_stock_on_cancel
before update of status on orders
for each row
when (old.status is distinct from new.status)
execute function sync_stock_with_order_cancellation();
