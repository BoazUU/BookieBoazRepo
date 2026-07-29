CREATE TABLE players (
    id SERIAL PRIMARY KEY,
    name VARCHAR(50) UNIQUE NOT NULL,
    points INTEGER DEFAULT 1000
);


CREATE TABLE events (
    id SERIAL PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    active BOOLEAN DEFAULT TRUE
);


CREATE TABLE options (
    id SERIAL PRIMARY KEY,
    event_id INTEGER REFERENCES events(id),
    description VARCHAR(100) NOT NULL,
    odds DECIMAL(5,2) NOT NULL
);


CREATE TABLE bets (
    id SERIAL PRIMARY KEY,
    player_id INTEGER REFERENCES players(id),
    option_id INTEGER REFERENCES options(id),
    stake INTEGER NOT NULL,
    odds DECIMAL(5,2) NOT NULL,
    status VARCHAR(20) DEFAULT 'open',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);


CREATE TABLE results (
    id SERIAL PRIMARY KEY,
    event_id INTEGER REFERENCES events(id),
    winning_option INTEGER REFERENCES options(id)
);