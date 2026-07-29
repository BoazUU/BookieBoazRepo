const pool = require("./database");

async function seed() {
    try {
        console.log("Database vullen...");

        // Oude data verwijderen
        await pool.query(`
            TRUNCATE TABLE 
            results, bets, options, events, players 
            RESTART IDENTITY CASCADE;
        `);

        // Players
        await pool.query(`
            INSERT INTO players (id, name, points) VALUES
            (1, 'Boaz', 1000),
            (2, 'Jan', 1000),
            (3, 'Pieter', 1000),
            (4, 'Sophie', 1000),
            (5, 'Emma', 1000);
        `);

        // Events
        await pool.query(`
            INSERT INTO events (id, name, active) VALUES
            (1, 'Beermile', true),
            (2, 'Risk kampioenschap', true),
            (3, 'Casino avond', true),
            (4, 'Kratzitten', true),
            (5, 'Gebroken bot', true);
        `);

        // Options
        await pool.query(`
            INSERT INTO options (id, event_id, description, odds) VALUES
            (1, 1, 'Boaz wint', 2.50),
            (2, 1, 'Jan wint', 3.00),
            (3, 1, 'Pieter wint', 4.00),
            (4, 1, 'Niemand haalt de finish', 8.00),

            (5, 2, 'Boaz verovert de wereld', 3.50),
            (6, 2, 'Jan wint', 2.80),
            (7, 2, 'Pieter wordt laatste', 1.90),

            (8, 3, 'Sophie wint meeste punten', 3.00),
            (9, 3, 'Boaz verliest alles', 5.00),

            (10, 4, 'Jan houdt het langst vol', 2.00),
            (11, 4, 'Boaz houdt het langst vol', 2.50),

            (12, 5, 'Geen gebroken botten', 1.50),
            (13, 5, 'Iemand breekt een arm', 10.00);
        `);

        // Bets
        await pool.query(`
            INSERT INTO bets 
            (id, player_id, option_id, stake, odds, status) VALUES
            (1, 1, 2, 100, 3.00, 'open'),
            (2, 2, 1, 50, 2.50, 'open'),
            (3, 3, 6, 200, 2.80, 'won'),
            (4, 4, 9, 75, 5.00, 'lost');
        `);

        // Resultaat
        await pool.query(`
            INSERT INTO results (id, event_id, winning_option)
            VALUES (1, 1, 1);
        `);

        console.log("Database gevuld!");
        process.exit();

    } catch (error) {
        console.error(error);
        process.exit(1);
    }
}

seed();