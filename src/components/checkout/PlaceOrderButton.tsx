"use client";

import { useEffect, useRef } from "react";
import { AuthMessage } from "@/components/auth";
import { Button } from "@/components/ui/Button";
import type { PaymentMethod } from "@/types/order";

interface PlaceOrderButtonProps {
  paymentMethod: PaymentMethod | null;
  isSubmitting: boolean;
  disabled: boolean;
  /** Why the order was refused. Shown right above the button. */
  error: string | null;
  /** Shown instead when an address field needs fixing first. */
  fieldErrorHint?: string;
}

export function PlaceOrderButton({
  paymentMethod,
  isSubmitting,
  disabled,
  error,
  fieldErrorHint,
}: PlaceOrderButtonProps) {
  const label =
    paymentMethod === "cod" ? "Place Order — Cash on Delivery" : "Place Order";

  // The form can also be submitted from the keyboard while the button is off
  // screen. Does nothing in the copy hidden at this screen size.
  const errorRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (error) errorRef.current?.scrollIntoView({ block: "center" });
  }, [error]);

  const message = error ?? fieldErrorHint;

  return (
    <div className="flex flex-col gap-3">
      {message && (
        <div ref={errorRef}>
          <AuthMessage variant="error" message={message} />
        </div>
      )}
      <Button
        type="submit"
        variant="gold"
        size="lg"
        className="w-full"
        isLoading={isSubmitting}
        disabled={disabled || isSubmitting}
      >
        {label}
      </Button>
    </div>
  );
}
