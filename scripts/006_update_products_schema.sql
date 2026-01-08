-- Update products table to add category (theme) and rename category to subcategory
ALTER TABLE products ADD COLUMN theme TEXT;
UPDATE products SET theme = 'Plain T-Shirt With Our Brand Logo' WHERE category = 't-shirts';
UPDATE products SET theme = 'Anime' WHERE category IN ('hoodies', 'sweatshirts', 't-shirts') AND name LIKE '%Neko%' OR name LIKE '%Wave%';
-- Add more updates for other themes as needed
-- For simplicity, assign themes randomly or based on existing

-- Then, rename category to subcategory
ALTER TABLE products RENAME COLUMN category TO subcategory;

-- Update check constraint
ALTER TABLE products DROP CONSTRAINT products_category_check;
ALTER TABLE products ADD CONSTRAINT products_subcategory_check CHECK (subcategory IN ('sweatshirts', 'hoodies', 't-shirts'));

-- Add check for theme if needed, but since it's new, no constraint yet</content>
<parameter name="filePath">d:/StartUp/ecommerce-website-build/scripts/006_update_products_schema.sql