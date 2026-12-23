-- ZOQ's Gallery — admin-managed Mehndi Look page
--
-- Adds the site_settings row behind /admin/mehndi-look, which chooses the
-- items shown on /mehndi-look (same key/value pattern as wedding_promotion).
-- Admins may update settings rows but not insert them, so the row has to be
-- created here. The value matches DEFAULT_MEHNDI_LOOK_SETTINGS in
-- src/types/mehndiLook.ts, so running this changes nothing for shoppers.
insert into site_settings (key, value, description)
values (
  'mehndi_look',
  '{
    "enabled": true,
    "title": "The Mehndi Look",
    "intro": "Jhumka, gajra bracelet and ring, matched in gold tone.",
    "groups": [
      {
        "id": "jhumka",
        "label": "Jhumka",
        "productSlugs": [
          "royal-pearl-jhumka-earrings-golden-elegance",
          "royal-sunburst-jhumka-earrings-golden-elegance",
          "royal-white-zircon-jhumka-earrings-golden-noor",
          "royal-crystal-drop-jhumka-earrings-golden-elegance"
        ]
      },
      {
        "id": "gajra",
        "label": "Gajra bracelet",
        "productSlugs": [
          "pearl-bloom-adjustable-cream-pearl-gajra-bracelet",
          "blush-pink-adjustable-beaded-gajra-bracelet",
          "pistachio-bloom-adjustable-green-beaded-gajra-bracelet",
          "champagne-bloom-adjustable-beaded-gajra-bracelet",
          "crimson-bloom-ruby-red-beaded-gajra-bracelet",
          "navratan-bloom-adjustable-multicolour-beaded-pearl-gajra-bracelet"
        ]
      },
      {
        "id": "ring",
        "label": "Ring",
        "productSlugs": [
          "royal-clover-sparkle-crystal-ring-gold-silver",
          "royal-sparkle-clover-crystal-ring-gold",
          "royal-radiance-crystal-sunburst-ring-gold-silver",
          "royal-radiance-oval-crystal-halo-ring-gold",
          "royal-luxe-crystal-link-band-ring-gold",
          "royal-four-row-white-stone-gold-band-ring"
        ]
      }
    ]
  }'::jsonb,
  'Title, intro and item choices for the /mehndi-look page. Edited from Admin → Mehndi Look.'
)
on conflict (key) do nothing;
