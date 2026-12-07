-- Fake data for preview databases (no real people). Used as the "Link to a dump file" source in the dashboard:
-- https://raw.githubusercontent.com/Asheryram/hello-infra/main/seed/demo-users.sql
CREATE TABLE users (id serial PRIMARY KEY, email text NOT NULL, created_at timestamptz DEFAULT now());
INSERT INTO users (email) VALUES ('ada@example.test'), ('kofi@example.test'), ('ama@example.test');
