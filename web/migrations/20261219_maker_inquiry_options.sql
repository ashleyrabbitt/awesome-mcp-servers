-- Only the list of inquiry types changes. Preserve every previous option.
SET LOCAL lock_timeout = '4s';
ALTER TABLE public.superpowers_orders
  ADD CONSTRAINT superpowers_orders_offer_next
  CHECK (offer IN ('working-session','launch-kit','featured','workflow','training','newsletter',
                   'listing-copy','sponsored-demo','launch-campaign','listing-help'));
ALTER TABLE public.superpowers_orders DROP CONSTRAINT superpowers_orders_offer_check;
ALTER TABLE public.superpowers_orders RENAME CONSTRAINT superpowers_orders_offer_next TO superpowers_orders_offer_check;
