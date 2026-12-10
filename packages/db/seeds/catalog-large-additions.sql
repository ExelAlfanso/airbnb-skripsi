-- Run after catalog.sql. Keep the original 36 seeded records unchanged and
-- add deterministic variants until the catalog contains exactly 10,000 rows.
WITH digits(digit) AS (
	VALUES (0), (1), (2), (3), (4), (5), (6), (7), (8), (9)
),
numbers(value) AS (
	SELECT ones.digit + tens.digit * 10 + hundreds.digit * 100 + thousands.digit * 1000
	FROM digits AS ones
	CROSS JOIN digits AS tens
	CROSS JOIN digits AS hundreds
	CROSS JOIN digits AS thousands
	WHERE ones.digit + tens.digit * 10 + hundreds.digit * 100 + thousands.digit * 1000 < 9964
),
templates AS (
	SELECT CAST(SUBSTR(id, 6) AS INTEGER) - 1 AS template_index, *
	FROM properties
	WHERE id BETWEEN 'prop_001' AND 'prop_036'
)
INSERT INTO properties (
	id, title, slug, description, location_id, property_type_id, host_id,
	price_per_night, rating, review_count, max_guests, bedrooms, beds,
	bathrooms, is_guest_favorite, created_at, updated_at
)
SELECT
	'prop_synth_' || PRINTF('%05d', numbers.value + 37),
	templates.title || ' #' || PRINTF('%05d', numbers.value + 37),
	templates.slug || '-large-' || PRINTF('%05d', numbers.value + 37),
	templates.description || ' Entri sintetis katalog skala besar.',
	templates.location_id,
	templates.property_type_id,
	templates.host_id,
	CAST(templates.price_per_night * (0.75 + ((numbers.value * 13) % 51) / 100.0) AS INTEGER),
	4.0 + ((numbers.value * 17) % 101) / 100.0,
	(numbers.value * 53) % 2001,
	templates.max_guests,
	templates.bedrooms,
	templates.beds,
	templates.bathrooms,
	templates.is_guest_favorite,
	PRINTF('2025-%02d-%02dT08:00:00.000Z', ((numbers.value / 28) % 12) + 1, (numbers.value % 28) + 1),
	PRINTF('2025-%02d-%02dT08:00:00.000Z', ((numbers.value / 28) % 12) + 1, (numbers.value % 28) + 1)
FROM numbers
JOIN templates ON templates.template_index = numbers.value % 36
WHERE 1
ON CONFLICT(id) DO UPDATE SET
	title = excluded.title,
	slug = excluded.slug,
	description = excluded.description,
	location_id = excluded.location_id,
	property_type_id = excluded.property_type_id,
	host_id = excluded.host_id,
	price_per_night = excluded.price_per_night,
	rating = excluded.rating,
	review_count = excluded.review_count,
	max_guests = excluded.max_guests,
	bedrooms = excluded.bedrooms,
	beds = excluded.beds,
	bathrooms = excluded.bathrooms,
	is_guest_favorite = excluded.is_guest_favorite,
	created_at = excluded.created_at,
	updated_at = excluded.updated_at;

WITH digits(digit) AS (
	VALUES (0), (1), (2), (3), (4), (5), (6), (7), (8), (9)
),
numbers(value) AS (
	SELECT ones.digit + tens.digit * 10 + hundreds.digit * 100 + thousands.digit * 1000
	FROM digits AS ones
	CROSS JOIN digits AS tens
	CROSS JOIN digits AS hundreds
	CROSS JOIN digits AS thousands
	WHERE ones.digit + tens.digit * 10 + hundreds.digit * 100 + thousands.digit * 1000 < 9964
),
templates AS (
	SELECT CAST(SUBSTR(id, 6) AS INTEGER) - 1 AS template_index, *
	FROM properties
	WHERE id BETWEEN 'prop_001' AND 'prop_036'
)
INSERT INTO property_images (id, property_id, image_url, alt_text, sort_order, is_cover)
SELECT
	'img_large_' || PRINTF('%05d_%02d', numbers.value + 37, property_images.sort_order),
	'prop_synth_' || PRINTF('%05d', numbers.value + 37),
	property_images.image_url,
	property_images.alt_text || ' - katalog skala besar',
	property_images.sort_order,
	property_images.is_cover
FROM numbers
JOIN templates ON templates.template_index = numbers.value % 36
JOIN property_images ON property_images.property_id = templates.id
WHERE 1
ON CONFLICT(id) DO UPDATE SET
	property_id = excluded.property_id,
	image_url = excluded.image_url,
	alt_text = excluded.alt_text,
	sort_order = excluded.sort_order,
	is_cover = excluded.is_cover;

WITH digits(digit) AS (
	VALUES (0), (1), (2), (3), (4), (5), (6), (7), (8), (9)
),
numbers(value) AS (
	SELECT ones.digit + tens.digit * 10 + hundreds.digit * 100 + thousands.digit * 1000
	FROM digits AS ones
	CROSS JOIN digits AS tens
	CROSS JOIN digits AS hundreds
	CROSS JOIN digits AS thousands
	WHERE ones.digit + tens.digit * 10 + hundreds.digit * 100 + thousands.digit * 1000 < 9964
),
templates AS (
	SELECT CAST(SUBSTR(id, 6) AS INTEGER) - 1 AS template_index, *
	FROM properties
	WHERE id BETWEEN 'prop_001' AND 'prop_036'
)
INSERT INTO property_amenities (property_id, amenity_id)
SELECT 'prop_synth_' || PRINTF('%05d', numbers.value + 37), property_amenities.amenity_id
FROM numbers
JOIN templates ON templates.template_index = numbers.value % 36
JOIN property_amenities ON property_amenities.property_id = templates.id
WHERE 1
ON CONFLICT(property_id, amenity_id) DO NOTHING;

WITH digits(digit) AS (
	VALUES (0), (1), (2), (3), (4), (5), (6), (7), (8), (9)
),
numbers(value) AS (
	SELECT ones.digit + tens.digit * 10 + hundreds.digit * 100 + thousands.digit * 1000
	FROM digits AS ones
	CROSS JOIN digits AS tens
	CROSS JOIN digits AS hundreds
	CROSS JOIN digits AS thousands
	WHERE ones.digit + tens.digit * 10 + hundreds.digit * 100 + thousands.digit * 1000 < 9964
),
templates AS (
	SELECT CAST(SUBSTR(id, 6) AS INTEGER) - 1 AS template_index, *
	FROM properties
	WHERE id BETWEEN 'prop_001' AND 'prop_036'
)
INSERT INTO wishlist_states (property_id, is_wishlisted)
SELECT 'prop_synth_' || PRINTF('%05d', numbers.value + 37), wishlist_states.is_wishlisted
FROM numbers
JOIN templates ON templates.template_index = numbers.value % 36
JOIN wishlist_states ON wishlist_states.property_id = templates.id
WHERE 1
ON CONFLICT(property_id) DO UPDATE SET
	is_wishlisted = excluded.is_wishlisted;
