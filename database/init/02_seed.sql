BEGIN;

INSERT INTO categories (name, slug) VALUES
 ('Dress','dress'), ('Diver','diver'), ('Chronograph','chronograph'), ('Pilot','pilot'), ('Heritage','heritage');

WITH w(cat, sku, name, movement, case_mm, price, qty, description) AS (VALUES
 ('dress','EW-DR-01','Sovereign Noir','Automatic',39,1450,12,'Lacquered black dial, slim steel case and hand-applied silver indices.'),
 ('dress','EW-DR-02','Meridian Argent','Manual',38,1890,8,'Sunburst silver dial with a hand-wound calibre and leather strap.'),
 ('dress','EW-DR-03','Crimson Regent','Automatic',40,2100,6,'Deep red dial framed by a polished bezel.'),
 ('dress','EW-DR-04','Atelier Slim','Quartz',36,690,20,'An ultra-thin everyday piece with a minimalist charcoal dial.'),
 ('diver','EW-DV-01','Abyss 300','Automatic',42,1750,15,'300 m water resistance, ceramic bezel and luminous markers.'),
 ('diver','EW-DV-02','Tidemaster Red','Automatic',43,1950,9,'Professional diver with a red rotating bezel.'),
 ('diver','EW-DV-03','Obsidian Depth','Automatic',44,2350,5,'Black-coated steel case built for deep water.'),
 ('diver','EW-DV-04','Coastline Solar','Solar',41,850,18,'Light-powered sports diver with a brushed bracelet.'),
 ('chronograph','EW-CH-01','Velocity GT','Automatic',42,2650,7,'Tachymeter bezel and three-register racing dial.'),
 ('chronograph','EW-CH-02','Apex Carbon','Quartz',44,980,14,'Carbon-pattern dial with red chronograph hands.'),
 ('chronograph','EW-CH-03','Paddock Silver','Manual',40,2980,4,'Panda dial chronograph with pump pushers.'),
 ('chronograph','EW-CH-04','Midnight Lap','Quartz',43,890,16,'All-black chronograph with silver sub-dials.'),
 ('pilot','EW-PL-01','Altimeter 41','Automatic',41,1320,11,'High-legibility cockpit dial and onion crown.'),
 ('pilot','EW-PL-02','Night Squadron','Automatic',43,1580,10,'Matte black case with luminous numerals.'),
 ('pilot','EW-PL-03','Jetstream GMT','Automatic',42,2240,6,'Track a second time zone with a 24-hour bezel.'),
 ('pilot','EW-PL-04','Horizon Field','Solar',40,620,22,'Rugged field watch on a charcoal canvas strap.'),
 ('heritage','EW-HR-01','Founder 1962','Manual',37,2750,3,'Vintage proportions with a domed crystal.'),
 ('heritage','EW-HR-02','Legacy Moonphase','Automatic',40,3450,4,'Moonphase complication on a silver guilloche dial.'),
 ('heritage','EW-HR-03','Regal Tonneau','Manual',35,2150,5,'Barrel-shaped case with Roman numerals.'),
 ('heritage','EW-HR-04','Ember Reserve','Automatic',41,3900,2,'Limited burgundy dial with power reserve indicator.')
), inserted AS (
    INSERT INTO products (category_id, sku, name, slug, description, movement, case_mm, price, image_url)
    SELECT c.id, w.sku, w.name, replace(lower(w.name),' ','-'), w.description, w.movement, w.case_mm, w.price,
           '/images/watches/' || replace(lower(w.name),' ','-') || '.jpg'
    FROM w JOIN categories c ON c.slug = w.cat
    RETURNING id, sku
)
INSERT INTO inventory (product_id, quantity)
SELECT i.id, w.qty FROM inserted i JOIN w ON w.sku = i.sku;

COMMIT;
