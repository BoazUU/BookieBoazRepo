-- Bookie Boaz database init script

-- Oude tabellen verwijderen
DROP TABLE IF EXISTS results;
DROP TABLE IF EXISTS bets;
DROP TABLE IF EXISTS options;
DROP TABLE IF EXISTS events;
DROP TABLE IF EXISTS players;


-- Spelers
CREATE TABLE players (
    id SERIAL PRIMARY KEY,
    name VARCHAR(50) UNIQUE NOT NULL,
    points INTEGER DEFAULT 1000
);


-- Events
CREATE TABLE events (
    id SERIAL PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    active BOOLEAN DEFAULT TRUE
);


-- Mogelijke weddenschappen
CREATE TABLE options (
    id SERIAL PRIMARY KEY,
    event_id INTEGER NOT NULL REFERENCES events(id) ON DELETE CASCADE,
    description VARCHAR(100) NOT NULL,
    odds DECIMAL(5,2) NOT NULL,
    category VARCHAR(50) NOT NULL,
    status VARCHAR(20) DEFAULT 'open'
);


-- Geplaatste bets
CREATE TABLE bets (
    id SERIAL PRIMARY KEY,
    player_id INTEGER NOT NULL REFERENCES players(id),
    option_id INTEGER NOT NULL REFERENCES options(id),
    stake INTEGER NOT NULL,
    odds DECIMAL(5,2) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);


-- Resultaten (optioneel, voor later gebruik)
CREATE TABLE results (
    id SERIAL PRIMARY KEY,
    event_id INTEGER NOT NULL REFERENCES events(id),
    winning_option INTEGER REFERENCES options(id)
);
