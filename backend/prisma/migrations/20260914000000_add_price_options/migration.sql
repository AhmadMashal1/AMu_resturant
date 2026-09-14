-- Store optional labeled prices for dishes offered in more than one size or portion.
ALTER TABLE "menu_items" ADD COLUMN "price_options" JSONB;
