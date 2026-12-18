require("dotenv").config();
const {Client} = require("pg");

const SQL = `
DROP TABLE IF EXISTS items;
DROP TABLE IF EXISTS brands;
DROP TABLE IF EXISTS categories;

CREATE TABLE categories (
   id          INTEGER GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
   name        VARCHAR(100)NOT NULL UNIQUE,
   description TEXT
);

CREATE TABLE brands (
   id       INTEGER GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
   name     VARCHAR(100) NOT NULL UNIQUE,
   country  VARCHAR(100)
);

CREATE TABLE items (
   id           INTEGER GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
   name         VARCHAR(150) NOT NULL,
   description  TEXT,
   price        NUMERIC(10,2) NOT NULL CHECK (price >= 0),
   quantity     INTEGER NOT NULL DEFAULT 0 CHECK (quantity >= 0),
   category_id  INTEGER NOT NULL REFERENCES categories(id) ON DELETE RESTRICT,
   brand_id     INTEGER REFERENCES brands(id) ON DELETE SET NULL
);

INSERT INTO categories (name,description) VALUES
  ('Guitars',   'Acoustic, electric and bass guitars'),
  ('Drums',     'Drum kits, snares and percussion'),
  ('Keyboards', 'Digital pianos, synthesizers and workstations'),
  ('Accessories', 'Strings, picks, stands and cables');

  INSERT INTO brands (name,country) VALUES
    ('Fender',  'USA'),
    ('Yamaha',  'Japan'),
    ('Roland',  'Japan'),
    ('Pearl',   'Japan'),
    ('Ernie Ball', 'USA');

INSERT INTO items (name,description,price,quantity,category_id,brand_id) VALUES
  ('Stratocaster Player', 'Classic electric guitar with three single-coil pickups', 849.99, 5,
    (SELECT id FROM categories WHERE name = 'Guitars'),
    (SELECT id FROM brands WHERE name = 'Fender')),
  ('FG800 Acoustic', 'Solid spruce top acoustic guitar', 229.00, 8,
    (SELECT id FROM categories WHERE name = 'Guitars'),
    (SELECT id FROM brands WHERE name = 'Yamaha')),
  ('Export EXX 5-Piece Kit', 'Complete drum kit with hardware', 699.00, 3,
    (SELECT id FROM categories WHERE name = 'Drums'),
    (SELECT id FROM brands WHERE name = 'Pearl')),
  ('FP-30X Digital Piano', '88-key weighted digital piano', 749.00, 4,
    (SELECT id FROM categories WHERE name = 'Keyboards'),
    (SELECT id FROM brands WHERE name = 'Roland')),
  ('P-45 Digital Piano', '88-key weighted action, compact design', 499.99, 6,
    (SELECT id FROM categories WHERE name = 'Keyboards'),
    (SELECT id FROM brands WHERE name = 'Yamaha')),
  ('Super Slinky Strings', 'Nickel wound electric guitar strings, 9-42', 7.99, 60,
    (SELECT id FROM categories WHERE name = 'Accessories'),
    (SELECT id FROM brands WHERE name = 'Ernie Ball'));
`;

async function main() {
  const url = process.env.DATABASE_URL;
  console.log("Seeding database on host:", new URL(url).host);

  const client = new Client({ connectionString: url });
  await client.connect();
  await client.query(SQL);
  await client.end();
  console.log("Done!");
}
main().catch((err) => {
    console.error(err);
    process.getMaxListeners(1);
});