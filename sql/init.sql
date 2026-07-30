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
-- Mogelijke weddenschappen
CREATE TABLE options (
    id SERIAL PRIMARY KEY,
    event_id INTEGER NOT NULL REFERENCES events(id) ON DELETE CASCADE,
    description VARCHAR(100) NOT NULL,
    odds DECIMAL(10,2) NOT NULL,
    raw_odds DOUBLE PRECISION NOT NULL DEFAULT 0,
    category VARCHAR(50) NOT NULL,
    status VARCHAR(20) DEFAULT 'open'
);

-- raw_odds initialiseren op basis van odds, zodat ze bij start gelijk staan
UPDATE options SET raw_odds = odds::double precision;

-- Trigger: raw_odds automatisch gelijkstellen aan odds bij elke nieuwe insert,
-- zodat dit niet meer los in elke seed/insert meegegeven hoeft te worden.
CREATE OR REPLACE FUNCTION sync_raw_odds()
RETURNS TRIGGER AS $$
BEGIN
    NEW.raw_odds := NEW.odds::double precision;
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER trg_sync_raw_odds
    BEFORE INSERT ON options
    FOR EACH ROW
    EXECUTE FUNCTION sync_raw_odds();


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
