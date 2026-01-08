-- Seed products for Maneki Neko store
INSERT INTO products (name, slug, description, price, theme, subcategory, images, sizes, featured, trending, stock) VALUES
-- Hoodies
('Lucky Cat Hoodie', 'lucky-cat-hoodie', 'Premium cotton hoodie featuring our signature lucky cat design. Perfect for bringing good fortune to your everyday style.', 89.99, 'Plain T-Shirt With Our Brand Logo', 'hoodies', ARRAY['/placeholder.svg?height=600&width=600'], ARRAY['XS', 'S', 'M', 'L', 'XL', 'XXL'], true, true, 50),
('Neko Wave Hoodie', 'neko-wave-hoodie', 'Soft brushed fleece hoodie with Japanese wave pattern and lucky cat embroidery. Comfort meets style.', 79.99, 'Anime', 'hoodies', ARRAY['/placeholder.svg?height=600&width=600'], ARRAY['XS', 'S', 'M', 'L', 'XL', 'XXL'], false, true, 40),
('Fortune Oversized Hoodie', 'fortune-oversized-hoodie', 'Relaxed fit oversized hoodie with bold lucky cat graphic. Made from organic cotton for ultimate comfort.', 94.99, 'Pop Culture', 'hoodies', ARRAY['/placeholder.svg?height=600&width=600'], ARRAY['XS', 'S', 'M', 'L', 'XL', 'XXL'], true, false, 35),

-- Sweatshirts
('Minimalist Luck Crewneck', 'minimalist-luck-crewneck', 'Clean minimal design with subtle lucky cat emblem. Premium heavyweight cotton crewneck sweatshirt.', 69.99, 'Nostalgia Theme', 'sweatshirts', ARRAY['/placeholder.svg?height=600&width=600'], ARRAY['XS', 'S', 'M', 'L', 'XL', 'XXL'], true, true, 60),
('Maneki Spirit Sweatshirt', 'maneki-spirit-sweatshirt', 'Vintage-inspired sweatshirt celebrating the spirit of the lucky cat. Soft cotton blend with retro graphics.', 64.99, 'Song/Singers/Lyrics', 'sweatshirts', ARRAY['/placeholder.svg?height=600&width=600'], ARRAY['XS', 'S', 'M', 'L', 'XL', 'XXL'], false, true, 45),
('Positivity Crewneck', 'positivity-crewneck', 'Spread positivity with this vibrant crewneck featuring lucky cat and positive affirmations.', 74.99, 'Motivational/Quotes/One word inspiration', 'sweatshirts', ARRAY['/placeholder.svg?height=600&width=600'], ARRAY['XS', 'S', 'M', 'L', 'XL', 'XXL'], false, false, 30),

-- T-Shirts
('Classic Neko Tee', 'classic-neko-tee', 'Essential lucky cat t-shirt in premium cotton. Simple, clean, and effortlessly cool.', 39.99, 'Devotional', 't-shirts', ARRAY['/placeholder.svg?height=600&width=600'], ARRAY['XS', 'S', 'M', 'L', 'XL', 'XXL'], true, true, 100),
('Fortune Favors Tee', 'fortune-favors-tee', 'Bold graphic tee with "Fortune Favors" and lucky cat design. Soft ringspun cotton for all-day comfort.', 34.99, 'Hero/Re-Release/Collage Events/Corporate Events', 't-shirts', ARRAY['/placeholder.svg?height=600&width=600'], ARRAY['XS', 'S', 'M', 'L', 'XL', 'XXL'], false, true, 80),
('Neko Love Tee', 'neko-love-tee', 'Spread love and positivity with this heart-centered lucky cat design. Super soft and breathable.', 37.99, 'Plain T-Shirt With Our Brand Logo', 't-shirts', ARRAY['/placeholder.svg?height=600&width=600'], ARRAY['XS', 'S', 'M', 'L', 'XL', 'XXL'], false, false, 70),
('Retro Wave Neko Tee', 'retro-wave-neko-tee', 'Vintage Japanese aesthetic meets modern streetwear. Lucky cat with retro wave graphics.', 42.99, 'Anime', 't-shirts', ARRAY['/placeholder.svg?height=600&width=600'], ARRAY['XS', 'S', 'M', 'L', 'XL', 'XXL'], true, true, 90),
('Luck & Love Tee', 'luck-and-love-tee', 'Minimal design celebrating luck and love. Perfect everyday tee in soft organic cotton.', 36.99, 'Pop Culture', 't-shirts', ARRAY['/placeholder.svg?height=600&width=600'], ARRAY['XS', 'S', 'M', 'L', 'XL', 'XXL'], false, false, 75);
