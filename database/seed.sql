USE hotelproj;

INSERT INTO room_types (name, slug, description, capacity, base_price, currency)
VALUES
    ('Deluxe Room', 'deluxe-room', 'Queen bed, complimentary WiFi, city view, television, and ensuite bathroom.', 2, 25000.00, 'NGN'),
    ('Executive Suite', 'executive-suite', 'Spacious suite with living area, king bed, minibar, and breakfast option.', 3, 45000.00, 'NGN'),
    ('Presidential Suite', 'presidential-suite', 'Top-floor suite with private jacuzzi, butler service, and panoramic views.', 4, 120000.00, 'NGN');

INSERT INTO rooms (room_type_id, room_number, floor, status)
SELECT id, room_number, floor, 'available'
FROM (
    SELECT (SELECT id FROM room_types WHERE slug = 'deluxe-room') AS id, '101' AS room_number, '1' AS floor
    UNION ALL SELECT (SELECT id FROM room_types WHERE slug = 'deluxe-room'), '102', '1'
    UNION ALL SELECT (SELECT id FROM room_types WHERE slug = 'deluxe-room'), '103', '1'
    UNION ALL SELECT (SELECT id FROM room_types WHERE slug = 'deluxe-room'), '104', '1'
    UNION ALL SELECT (SELECT id FROM room_types WHERE slug = 'deluxe-room'), '105', '1'
    UNION ALL SELECT (SELECT id FROM room_types WHERE slug = 'deluxe-room'), '106', '1'
    UNION ALL SELECT (SELECT id FROM room_types WHERE slug = 'deluxe-room'), '107', '1'
    UNION ALL SELECT (SELECT id FROM room_types WHERE slug = 'deluxe-room'), '108', '1'
    UNION ALL SELECT (SELECT id FROM room_types WHERE slug = 'executive-suite'), '201', '2'
    UNION ALL SELECT (SELECT id FROM room_types WHERE slug = 'executive-suite'), '202', '2'
    UNION ALL SELECT (SELECT id FROM room_types WHERE slug = 'executive-suite'), '203', '2'
    UNION ALL SELECT (SELECT id FROM room_types WHERE slug = 'executive-suite'), '204', '2'
    UNION ALL SELECT (SELECT id FROM room_types WHERE slug = 'presidential-suite'), '301', '3'
    UNION ALL SELECT (SELECT id FROM room_types WHERE slug = 'presidential-suite'), '302', '3'
) AS starter_rooms;

INSERT INTO room_amenities (room_type_id, name)
SELECT id, 'Free WiFi' FROM room_types WHERE slug IN ('deluxe-room', 'executive-suite', 'presidential-suite');

INSERT INTO room_amenities (room_type_id, name)
SELECT id, 'Air conditioning' FROM room_types WHERE slug IN ('deluxe-room', 'executive-suite', 'presidential-suite');

INSERT INTO room_amenities (room_type_id, name)
SELECT id, 'Room service' FROM room_types WHERE slug IN ('deluxe-room', 'executive-suite', 'presidential-suite');

INSERT INTO room_amenities (room_type_id, name)
SELECT id, 'Breakfast' FROM room_types WHERE slug IN ('executive-suite', 'presidential-suite');

INSERT INTO room_amenities (room_type_id, name)
SELECT id, 'Private jacuzzi' FROM room_types WHERE slug = 'presidential-suite';

