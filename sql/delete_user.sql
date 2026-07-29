-- Vul hier de naam van de user in
SET @username = 'user';

-- Optioneel: eerst even checken wie je gaat verwijderen
SELECT * FROM users WHERE username = @username;
SELECT * FROM bets WHERE user_id = (SELECT id FROM users WHERE username = @username);

-- Start een transactie zodat je kan terugdraaien bij een fout
START TRANSACTION;

-- Verwijder eerst de bets van de user (i.v.m. foreign key constraint)
DELETE FROM bets
WHERE user_id = (SELECT id FROM users WHERE username = @username);

-- Verwijder daarna de user zelf
DELETE FROM users
WHERE username = @username;

-- Controleer het resultaat, en commit pas als het klopt
-- COMMIT;
-- ROLLBACK; -- gebruik dit als er iets niet klopt