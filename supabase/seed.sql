-- 20 dummy products. Safe to run again: existing rows are kept, not duplicated.

insert into public.categories (slug, name, department, garment_type, position) values
  ('women-dresses',  'Dresses',     'women', 'full',     1),
  ('women-ethnic',   'Ethnic wear', 'women', 'full',     2),
  ('women-shirts',   'Shirts',      'women', 'upper',    3),
  ('women-jeans',    'Jeans',       'women', 'lower',    4),
  ('women-trousers', 'Trousers',    'women', 'lower',    5),
  ('women-jackets',  'Jackets',     'women', 'upper',    6),
  ('women-footwear', 'Footwear',    'women', 'footwear', 7),
  ('men-t-shirts',   'T-shirts',    'men',   'upper',    1),
  ('men-shirts',     'Shirts',      'men',   'upper',    2),
  ('men-jeans',      'Jeans',       'men',   'lower',    3),
  ('men-trousers',   'Trousers',    'men',   'lower',    4),
  ('men-jackets',    'Jackets',     'men',   'upper',    5),
  ('men-footwear',   'Footwear',    'men',   'footwear', 6)
on conflict (slug) do nothing;

-- Prices below are in rupees and converted to paise on insert.
create temp table seed_products (
  n int, category text, slug text, name text, brand text, colour text, fabric text,
  price int, mrp int, trending boolean, kind text, alt text, description text
);
insert into seed_products values
  (1, 'women-dresses', 'poppy-belted-dress', 'Poppy Belted Dress', 'DRAPÉ Studio', 'Red', 'Cotton', 2499, 3499, true, 'model',
   'Woman wearing a red floral knee-length dress with a wide belt',
   'A red floral dress with a gathered waist and a skirt made to move. The belt comes with it.'),
  (2, 'women-dresses', 'rose-vine-wrap-dress', 'Rose Vine Wrap Dress', 'DRAPÉ Studio', 'Cream', 'Viscose', 2799, 3999, false, 'model',
   'Woman by the sea in a cream wrap dress printed with red roses',
   'Red roses on soft cream, cut as a true wrap so you set the fit yourself.'),
  (3, 'women-ethnic', 'marigold-embroidered-kaftan', 'Marigold Embroidered Kaftan', 'DRAPÉ Loom', 'Yellow', 'Cotton silk', 3299, 4499, true, 'model',
   'Woman wearing a long marigold kaftan with floral embroidery and a belt',
   'A long marigold kaftan with bright floral embroidery at the neck, sleeves and sides.'),
  (4, 'women-ethnic', 'plum-zari-silk-saree', 'Plum Zari Silk Saree', 'DRAPÉ Loom', 'Purple', 'Silk blend', 6499, 8999, true, 'model',
   'Woman wearing a deep purple silk saree with a wide gold border',
   'Deep plum with a wide gold border. A saree for the evenings you plan ahead for.'),
  (5, 'women-ethnic', 'gulabi-dotted-saree', 'Gulabi Dotted Saree', 'DRAPÉ Loom', 'Pink', 'Silk blend', 5499, 7499, false, 'model',
   'Woman wearing a pink and red dotted saree with a gold border',
   'Warm pink scattered with gold dots, finished with a gold border.'),
  (6, 'women-ethnic', 'mint-anarkali-set', 'Mint Anarkali Set', 'DRAPÉ Loom', 'Green', 'Georgette', 4299, 5999, false, 'model',
   'Woman wearing a pale mint anarkali with a sheer dupatta',
   'A floor-length mint anarkali with a sheer dupatta to match.'),
  (7, 'women-shirts', 'banker-stripe-shirt', 'Banker Stripe Shirt', 'DRAPÉ Daily', 'Black', 'Cotton', 1499, 1999, false, 'model',
   'Woman wearing a black and white striped shirt tucked into a skirt',
   'Fine black and white stripes with a neat collar. Tuck it in or leave it loose.'),
  (8, 'women-jeans', 'high-rise-straight-jeans', 'High-Rise Straight Jeans', 'DRAPÉ Daily', 'Blue', 'Denim', 2199, 2999, true, 'model',
   'Woman wearing mid-blue high-rise straight-leg jeans',
   'Mid-blue denim with a high waist and a straight leg.'),
  (9, 'women-trousers', 'blush-cuffed-trousers', 'Blush Cuffed Trousers', 'DRAPÉ Studio', 'Pink', 'Viscose', 1799, 2499, false, 'model',
   'Blush pink trousers with front pockets and gathered cuffs',
   'Soft blush trousers with an easy waist, front pockets and gathered cuffs.'),
  (10, 'women-jackets', 'camel-wrap-coat', 'Camel Wrap Coat', 'DRAPÉ Studio', 'Brown', 'Wool blend', 5999, 8499, true, 'model',
   'Woman on stone steps in a camel coat tied at the waist',
   'A camel coat with wide lapels and a tie belt.'),
  (11, 'women-footwear', 'painted-garden-heels', 'Painted Garden Heels', 'DRAPÉ Studio', 'Blue', 'Satin', 2999, 3999, false, 'flat',
   'Blue pointed heels printed with red and pink flowers',
   'Pointed heels in bright blue, covered in garden flowers.'),
  (12, 'men-t-shirts', 'everyday-white-tee', 'Everyday White Tee', 'DRAPÉ Daily', 'White', 'Cotton', 699, 999, true, 'model',
   'Man wearing a plain white crew-neck T-shirt',
   'A plain white crew neck in soft cotton.'),
  (13, 'men-shirts', 'crisp-white-formal-shirt', 'Crisp White Formal Shirt', 'DRAPÉ Studio', 'White', 'Cotton', 1899, 2499, false, 'model',
   'Man wearing a white formal shirt with a dotted brown tie',
   'A clean white formal shirt with a firm collar. The tie is not included.'),
  (14, 'men-trousers', 'khaki-tapered-chinos', 'Khaki Tapered Chinos', 'DRAPÉ Daily', 'Green', 'Cotton twill', 1699, 2299, false, 'model',
   'Man wearing khaki chinos with white sneakers',
   'Khaki chinos that narrow towards the ankle. Easy with sneakers.'),
  (15, 'men-jeans', 'washed-black-jeans', 'Washed Black Jeans', 'DRAPÉ Daily', 'Black', 'Denim', 1999, 2799, false, 'flat',
   'Washed black straight-leg jeans laid flat on grey fabric',
   'Straight black denim with a soft, washed finish.'),
  (16, 'men-jackets', 'rust-bomber-jacket', 'Rust Bomber Jacket', 'DRAPÉ Daily', 'Orange', 'Polyester', 2999, 4299, true, 'flat',
   'Rust-coloured bomber jacket on a hanger',
   'A light rust bomber with a ribbed collar, cuffs and hem.'),
  (17, 'men-jackets', 'cocoa-biker-jacket', 'Cocoa Biker Jacket', 'DRAPÉ Studio', 'Brown', 'Faux leather', 4499, 6499, true, 'model',
   'Man in sunglasses wearing a brown biker jacket over a blue shirt',
   'A cocoa-brown biker jacket with wide lapels and metal zips.'),
  (18, 'men-jackets', 'blue-windowpane-blazer', 'Blue Windowpane Blazer', 'DRAPÉ Studio', 'Blue', 'Wool blend', 6999, 9999, false, 'model',
   'Man wearing a blue checked blazer with a matching waistcoat and dark tie',
   'A blue blazer with a fine windowpane check. Waistcoat, trousers and tie are not included.'),
  (19, 'men-footwear', 'tan-monk-strap-shoes', 'Tan Monk-Strap Shoes', 'DRAPÉ Studio', 'Brown', 'Leather', 3999, 5499, false, 'flat',
   'Pair of tan leather shoes with double buckles',
   'Tan leather shoes with a double buckle in place of laces.'),
  (20, 'men-footwear', 'brown-lace-up-boots', 'Brown Lace-Up Boots', 'DRAPÉ Studio', 'Brown', 'Leather', 4299, 5999, false, 'flat',
   'Pair of dark brown leather lace-up boots',
   'Dark brown ankle boots with metal eyelets and a low heel.');

insert into public.products
  (category_id, slug, name, brand, description, fabric, colour, price, mrp, is_trending, created_at)
select c.id, s.slug, s.name, s.brand, s.description, s.fabric, s.colour,
  s.price * 100, s.mrp * 100, s.trending, now() - s.n * interval '1 day'
from seed_products s join public.categories c on c.slug = s.category
on conflict (slug) do nothing;

-- Two photos each: the main photo and a close-up.
insert into public.product_images (product_id, url, alt, kind, position)
select p.id, '/products/' || s.slug || '-' || i.position || '.jpg',
  case i.position when 1 then s.alt else 'Close-up of the ' || s.name end,
  case i.position when 1 then s.kind else 'detail' end, i.position
from seed_products s join public.products p on p.slug = s.slug
cross join (values (1), (2)) as i (position)
on conflict (product_id, position) do nothing;

-- Sizes. Each size lists the body measurements it is made for, in cm.
create temp table seed_sizes (
  department text, chart text, position int, size text,
  chest numeric, waist numeric, hips numeric, foot numeric
);
insert into seed_sizes values
  ('women', 'letter', 1, 'XS', 80, 64, 88, null),
  ('women', 'letter', 2, 'S', 84, 68, 92, null),
  ('women', 'letter', 3, 'M', 88, 72, 96, null),
  ('women', 'letter', 4, 'L', 94, 78, 102, null),
  ('women', 'letter', 5, 'XL', 100, 84, 108, null),
  ('women', 'waist', 1, '26', null, 66, 90, null),
  ('women', 'waist', 2, '28', null, 71, 95, null),
  ('women', 'waist', 3, '30', null, 76, 100, null),
  ('women', 'waist', 4, '32', null, 81, 105, null),
  ('women', 'shoe', 1, 'UK 4', null, null, null, 22.9),
  ('women', 'shoe', 2, 'UK 5', null, null, null, 23.7),
  ('women', 'shoe', 3, 'UK 6', null, null, null, 24.6),
  ('women', 'shoe', 4, 'UK 7', null, null, null, 25.4),
  ('women', 'free', 1, 'Free size', null, null, null, null),
  ('men', 'letter', 1, 'S', 92, 78, 92, null),
  ('men', 'letter', 2, 'M', 98, 84, 98, null),
  ('men', 'letter', 3, 'L', 104, 90, 104, null),
  ('men', 'letter', 4, 'XL', 110, 96, 110, null),
  ('men', 'letter', 5, 'XXL', 116, 102, 116, null),
  ('men', 'waist', 1, '30', null, 76, 92, null),
  ('men', 'waist', 2, '32', null, 81, 97, null),
  ('men', 'waist', 3, '34', null, 86, 102, null),
  ('men', 'waist', 4, '36', null, 91, 107, null),
  ('men', 'shoe', 1, 'UK 7', null, null, null, 25.4),
  ('men', 'shoe', 2, 'UK 8', null, null, null, 26.2),
  ('men', 'shoe', 3, 'UK 9', null, null, null, 27.1),
  ('men', 'shoe', 4, 'UK 10', null, null, null, 27.9);

-- Stock is a made-up number from 0 to 11, so some sizes are sold out.
insert into public.product_variants
  (product_id, size, position, stock, body_chest_cm, body_waist_cm, body_hips_cm, foot_length_cm)
select p.id, z.size, z.position, (s.n * 7 + z.position * 5) % 12, z.chest, z.waist, z.hips, z.foot
from seed_products s
join public.products p on p.slug = s.slug
join public.categories c on c.id = p.category_id
join seed_sizes z on z.department = c.department and z.chart = case
  when s.slug like '%-saree' then 'free'
  when c.garment_type = 'footwear' then 'shoe'
  when c.garment_type = 'lower' then 'waist'
  else 'letter' end
on conflict (product_id, size) do nothing;

insert into public.collections (slug, title, description, cover_url) values
  ('wedding-guest', 'Wedding Guest', 'Silk, gold and good shoes for a long guest list.', '/products/plum-zari-silk-saree-1.jpg'),
  ('off-duty', 'Off Duty', 'Denim, cotton and nothing that needs ironing twice.', '/products/high-rise-straight-jeans-1.jpg'),
  ('outer-layer', 'The Outer Layer', 'Coats and jackets that finish the outfit.', '/products/camel-wrap-coat-1.jpg')
on conflict (slug) do nothing;

insert into public.collection_products (collection_id, product_id, position)
select c.id, p.id, v.position
from (values
  ('wedding-guest', 'plum-zari-silk-saree', 1), ('wedding-guest', 'gulabi-dotted-saree', 2),
  ('wedding-guest', 'mint-anarkali-set', 3), ('wedding-guest', 'blue-windowpane-blazer', 4),
  ('wedding-guest', 'tan-monk-strap-shoes', 5),
  ('off-duty', 'high-rise-straight-jeans', 1), ('off-duty', 'everyday-white-tee', 2),
  ('off-duty', 'khaki-tapered-chinos', 3), ('off-duty', 'washed-black-jeans', 4),
  ('off-duty', 'banker-stripe-shirt', 5),
  ('outer-layer', 'camel-wrap-coat', 1), ('outer-layer', 'cocoa-biker-jacket', 2),
  ('outer-layer', 'rust-bomber-jacket', 3), ('outer-layer', 'blue-windowpane-blazer', 4)
) as v (collection, product, position)
join public.collections c on c.slug = v.collection
join public.products p on p.slug = v.product
on conflict (collection_id, product_id) do nothing;

drop table seed_products, seed_sizes;
