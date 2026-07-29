-- =====================
-- PLAYERS
-- =====================

INSERT INTO players (id, name, points) VALUES
(1, 'Boaz', 1000),
(2, 'Jan', 1000),
(3, 'Pieter', 1000),
(4, 'Sophie', 1000),
(5, 'Emma', 1000);


-- =====================
-- EVENTS
-- =====================

INSERT INTO events (id, name, active) VALUES
(1, 'Beermile', TRUE),
(2, 'Risk kampioenschap', TRUE),
(3, 'Casino avond', TRUE),
(4, 'Kratzitten', TRUE),
(5, 'Gebroken bot', TRUE);


-- =====================
-- OPTIONS
-- =====================

-- Beermile
INSERT INTO options (id, event_id, description, odds) VALUES
(1, 1, 'Boaz wint', 2.50),
(2, 1, 'Jan wint', 3.00),
(3, 1, 'Pieter wint', 4.00),
(4, 1, 'Niemand haalt de finish', 8.00);


-- Risk
INSERT INTO options (id, event_id, description, odds) VALUES
(5, 2, 'Boaz verovert de wereld', 3.50),
(6, 2, 'Jan wint', 2.80),
(7, 2, 'Pieter wordt laatste', 1.90);


-- Casino
INSERT INTO options (id, event_id, description, odds) VALUES
(8, 3, 'Sophie wint meeste punten', 3.00),
(9, 3, 'Boaz verliest alles', 5.00),
(10, 3, 'Iemand wint meer dan 500 punten', 2.20);


-- Kratzitten
INSERT INTO options (id, event_id, description, odds) VALUES
(11, 4, 'Jan houdt het langst vol', 2.00),
(12, 4, 'Boaz houdt het langst vol', 2.50),
(13, 4, 'Pieter geeft als eerste op', 3.50);


-- Gebroken bot
INSERT INTO options (id, event_id, description, odds) VALUES
(14, 5, 'Geen gebroken botten', 1.50),
(15, 5, 'Iemand breekt een arm', 10.00),
(16, 5, 'Iemand breekt een been', 15.00);


-- =====================
-- BETS
-- =====================

INSERT INTO bets 
(id, player_id, option_id, stake, odds, status) VALUES
(1, 1, 2, 100, 3.00, 'open'),
(2, 2, 1, 50, 2.50, 'open'),
(3, 3, 6, 200, 2.80, 'won'),
(4, 4, 10, 75, 5.00, 'lost'),
(5, 5, 14, 150, 1.50, 'open');


-- =====================
-- RESULTS
-- =====================

INSERT INTO results
(id, event_id, winning_option) VALUES
(1, 1, 1);