const sqlite3 = require('sqlite3').verbose();

// ==================================================================
// AREA KONEKSI DATABASE
// ==================================================================
const db = new sqlite3.Database('./game.sqlite');

db.serialize(() => {
    // ==============================================================
    // AREA TABLE USERS
    // ==============================================================
    db.run(`CREATE TABLE IF NOT EXISTS users (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        user_id INTEGER UNIQUE,
        username TEXT,
        first_name TEXT,
        coins INTEGER DEFAULT 0,
        gems INTEGER DEFAULT 0,
        level INTEGER DEFAULT 1,
        xp INTEGER DEFAULT 0,
        energy INTEGER DEFAULT 100,
        mine_area TEXT DEFAULT 'Beginner Cave',
        pickaxe_level INTEGER DEFAULT 1,
        last_daily INTEGER DEFAULT 0,
        last_mining INTEGER DEFAULT 0,
        lucky_until INTEGER DEFAULT 0,
        hp INTEGER DEFAULT 100,
        max_hp INTEGER DEFAULT 100,
        in_combat TEXT DEFAULT 'none',
        fishing_rod_level INTEGER DEFAULT 1,
        armor_level INTEGER DEFAULT 1,
        energy_tank_level INTEGER DEFAULT 1,
        max_energy INTEGER DEFAULT 100
    )`);

    // ==============================================================
    // AREA MIGRASI KOLOM USERS LAMA
    // ==============================================================
    db.run("ALTER TABLE users ADD COLUMN gems INTEGER DEFAULT 0", (err) => {
        // Abaikan jika kolom sudah ada
    });
    db.run(`ALTER TABLE users ADD COLUMN pickaxe_level INTEGER DEFAULT 1`, (err) => {});
    db.run(`ALTER TABLE users ADD COLUMN mine_area TEXT DEFAULT 'Beginner Cave'`, (err) => {});
    db.run(`ALTER TABLE users ADD COLUMN last_daily INTEGER DEFAULT 0`, (err) => {});
    db.run(`ALTER TABLE users ADD COLUMN last_mining INTEGER DEFAULT 0`, (err) => {});
    db.run(`ALTER TABLE users ADD COLUMN lucky_until INTEGER DEFAULT 0`, (err) => {});
    db.run(`ALTER TABLE users ADD COLUMN hp INTEGER DEFAULT 100`, (err) => {});
    db.run(`ALTER TABLE users ADD COLUMN max_hp INTEGER DEFAULT 100`, (err) => {});
    db.run(`ALTER TABLE users ADD COLUMN in_combat TEXT DEFAULT 'none'`, (err) => {});
    db.run(`ALTER TABLE users ADD COLUMN fishing_rod_level INTEGER DEFAULT 1`, (err) => {});
    db.run(`ALTER TABLE users ADD COLUMN armor_level INTEGER DEFAULT 1`, (err) => {});
    db.run(`ALTER TABLE users ADD COLUMN energy_tank_level INTEGER DEFAULT 1`, (err) => {});
    db.run(`ALTER TABLE users ADD COLUMN max_energy INTEGER DEFAULT 100`, (err) => {});

    // ==============================================================
    // AREA TABLE INVENTORY
    // ==============================================================
    db.run(`
        CREATE TABLE IF NOT EXISTS inventory (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            user_id INTEGER,
            item_name TEXT,
            quantity INTEGER DEFAULT 0
        )
    `);

    // ==============================================================
    // AREA TABLE STATS
    // ==============================================================
    db.run(`
        CREATE TABLE IF NOT EXISTS stats (
            user_id INTEGER PRIMARY KEY,
            total_mining INTEGER DEFAULT 0,
            total_coal INTEGER DEFAULT 0,
            total_copper INTEGER DEFAULT 0,
            total_iron INTEGER DEFAULT 0,
            total_gold INTEGER DEFAULT 0,
            total_diamond INTEGER DEFAULT 0,
            total_coin_earned INTEGER DEFAULT 0
        )
    `);

    // Add total_dungeon_wins column if missing (migration safe)
    db.run(`ALTER TABLE stats ADD COLUMN total_dungeon_wins INTEGER DEFAULT 0`, (err) => {
        // ignore if column exists
    });

    // ==============================================================
    // AREA TABLE COIN LEDGER (for weekly leaderboards)
    // ==============================================================
    db.run(`
        CREATE TABLE IF NOT EXISTS coin_ledger (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            user_id INTEGER,
            amount INTEGER,
            ts INTEGER
        )
    `);

    // ==============================================================
    // AREA TABLE DAILY QUESTS
    // ==============================================================
    db.run(`
        CREATE TABLE IF NOT EXISTS daily_quests (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            user_id INTEGER,
            quest_key TEXT,
            quest_date TEXT,
            progress INTEGER DEFAULT 0,
            claimed INTEGER DEFAULT 0,
            UNIQUE(user_id, quest_key, quest_date)
        )
    `);

    // ==============================================================
    // AREA TABLE ACHIEVEMENTS
    // ==============================================================
    db.run(`
        CREATE TABLE IF NOT EXISTS achievements (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            user_id INTEGER,
            achievement_key TEXT,
            progress INTEGER DEFAULT 0,
            claimed INTEGER DEFAULT 0,
            UNIQUE(user_id, achievement_key)
        )
    `);
});

// ==================================================================
// AREA EXPORT DATABASE
// ==================================================================
module.exports = db;
