// ==================================================================
// AREA IMPORT & KONFIGURASI DASAR
// ==================================================================
const db = require('./database/db');
const mainMenu = require('./keyboards/mainMenu');

// ==================================================================
// AREA DATA IKAN & SISTEM FISH IT
// ==================================================================
const FISH_POOL = [
    { name: 'Common Tilapia 🐟', rarity: 'Common', price: 80, weight: 50 },
    { name: 'Rare Catfish 🦈', rarity: 'Rare', price: 250, weight: 30 },
    { name: 'Mythic Golden Arowana 👑', rarity: 'Mythic', price: 900, weight: 15 },
    { name: 'Secret Abyssal Leviathan 🦑', rarity: 'Secret', price: 3500, weight: 5 }
];

const FISHING_ENERGY_COST = 5;
const FISHING_ROD_UPGRADE_COST_MULTIPLIER = 750;
const FISH_PRICES = Object.fromEntries(FISH_POOL.map((fish) => [fish.name, fish.price]));

// ==================================================================
// AREA DATA EQUIPMENT TAMBAHAN
// ==================================================================
const BASE_MAX_ENERGY = 100;
const ARMOR_UPGRADE_COST_MULTIPLIER = 1000;
const ENERGY_TANK_UPGRADE_COST_MULTIPLIER = 1200;
const ARMOR_HP_BONUS_PER_LEVEL = 25;
const ENERGY_TANK_BONUS_PER_LEVEL = 20;

// ==================================================================
// AREA DATA HARGA JUAL ITEM
// ==================================================================
const PRICES = {
    Coal: 15,
    Copper: 35,
    Iron: 75,
    Gold: 250,
    Diamond: 500,
    ...FISH_PRICES
};

const SELLABLE_ITEMS = Object.keys(PRICES);
const SELLABLE_ITEM_PLACEHOLDERS = SELLABLE_ITEMS.map(() => '?').join(', ');

// ==================================================================
// AREA DATA BLACK MARKET
// ==================================================================
const BLACK_MARKET_PRICES = {
    'Energy Drink': 5,
    'Lucky Potion': 12
};

const BLACK_MARKET_ITEMS = {
    energy: 'Energy Drink',
    lucky: 'Lucky Potion'
};

// ==================================================================
// AREA DATA MONSTER DUNGEON
// ==================================================================
const MONSTERS = {
    'Goblin Miner': { hp: 80, maxHp: 80, atk: 8, coinReward: 1200, gemReward: 1, energyCost: 10, reqLevel: 1 },
    'Rock Golem': { hp: 200, maxHp: 200, atk: 15, coinReward: 3500, gemReward: 3, energyCost: 20, reqLevel: 8 },
    'Crystal Guardian': { hp: 450, maxHp: 450, atk: 28, coinReward: 8000, gemReward: 8, energyCost: 35, reqLevel: 15 }
};

// ==================================================================
// AREA DATA DAILY QUEST & ACHIEVEMENT
// ==================================================================
const DAILY_QUESTS = [
    {
        key: 'daily_mine_20',
        title: 'Shift Tambang',
        description: 'Menambang 20 kali hari ini',
        eventType: 'mine',
        target: 20,
        reward: { coins: 800, gems: 1 }
    },
    {
        key: 'daily_fish_8',
        title: 'Ember Basah',
        description: 'Menangkap 8 ikan hari ini',
        eventType: 'fish',
        target: 8,
        reward: { coins: 1000 }
    },
    {
        key: 'daily_sell_3',
        title: 'Pedagang Rajin',
        description: 'Melakukan 3 transaksi jual hari ini',
        eventType: 'sell',
        target: 3,
        reward: { coins: 700, items: { 'Energy Drink': 1 } }
    },
    {
        key: 'daily_dungeon_1',
        title: 'Pembersih Gua',
        description: 'Memenangkan 1 pertarungan dungeon hari ini',
        eventType: 'dungeon_win',
        target: 1,
        reward: { coins: 1500, gems: 2 }
    }
];

const ACHIEVEMENTS = [
    {
        key: 'ach_first_mine',
        title: 'Ayunan Pertama',
        description: 'Menambang untuk pertama kali',
        eventType: 'mine',
        statField: 'total_mining',
        target: 1,
        reward: { coins: 300 }
    },
    {
        key: 'ach_miner_100',
        title: 'Tangan Baja',
        description: 'Total menambang 100 kali',
        eventType: 'mine',
        statField: 'total_mining',
        target: 100,
        reward: { coins: 2500, gems: 5, items: { 'Mystery Crate': 1 } }
    },
    {
        key: 'ach_fisher_50',
        title: 'Penjaga Danau',
        description: 'Total menangkap 50 ikan',
        eventType: 'fish',
        target: 50,
        reward: { coins: 3000, gems: 3 }
    },
    {
        key: 'ach_boss_10',
        title: 'Penakluk Gua',
        description: 'Memenangkan 10 pertarungan dungeon',
        eventType: 'dungeon_win',
        target: 10,
        reward: { coins: 6000, gems: 10 }
    },
    {
        key: 'ach_trader_25',
        title: 'Saudagar MineVerse',
        description: 'Melakukan 25 transaksi jual',
        eventType: 'sell',
        target: 25,
        reward: { coins: 5000, items: { 'Lucky Potion': 1 } }
    },
    {
        key: 'ach_pickaxe_5',
        title: 'Kapak Teruji',
        description: 'Mencapai Pickaxe Level 5',
        userField: 'pickaxe_level',
        target: 5,
        reward: { gems: 5, items: { 'Mystery Crate': 1 } }
    },
    {
        key: 'ach_rod_5',
        title: 'Joran Andalan',
        description: 'Mencapai Fishing Rod Level 5',
        userField: 'fishing_rod_level',
        target: 5,
        reward: { gems: 5, items: { 'Lucky Potion': 1 } }
    },
    {
        key: 'ach_armor_5',
        title: 'Baju Baja Gua',
        description: 'Mencapai Armor Level 5',
        userField: 'armor_level',
        target: 5,
        reward: { coins: 4000, gems: 6 }
    },
    {
        key: 'ach_tank_5',
        title: 'Stamina Cadangan',
        description: 'Mencapai Energy Tank Level 5',
        userField: 'energy_tank_level',
        target: 5,
        reward: { coins: 4500, items: { 'Energy Drink': 2 } }
    }
];

const DAILY_QUEST_MAP = Object.fromEntries(DAILY_QUESTS.map((quest) => [quest.key, quest]));
const ACHIEVEMENT_MAP = Object.fromEntries(ACHIEVEMENTS.map((achievement) => [achievement.key, achievement]));

// ==================================================================
// AREA DATA ITEM TEST DEVELOPER
// ==================================================================
const DEV_TEST_ITEMS = [
    ...SELLABLE_ITEMS.map((itemName) => ({ itemName, quantity: 50 })),
    { itemName: 'Mystery Crate', quantity: 10 },
    { itemName: 'Energy Drink', quantity: 5 },
    { itemName: 'Lucky Potion', quantity: 5 }
];

// ==================================================================
// AREA KONFIGURASI COOLDOWN & BUFF
// ==================================================================
const MINING_COOLDOWN_MS = 3 * 1000;
const BASE_CRATE_CHANCE_PERCENT = 10;
const LUCKY_CRATE_CHANCE_PERCENT = 25;
const LUCKY_POTION_DURATION_MS = 15 * 60 * 1000;

function formatDuration(ms) {
    const totalSeconds = Math.max(0, Math.ceil(ms / 1000));
    const minutes = Math.floor(totalSeconds / 60);
    const seconds = totalSeconds % 60;

    if (minutes <= 0) return `${seconds} detik`;
    if (seconds === 0) return `${minutes} menit`;
    return `${minutes} menit ${seconds} detik`;
}

function getLuckyStatusLine(user) {
    const luckyUntil = user.lucky_until || 0;
    const now = Date.now();

    if (luckyUntil <= now) return '';
    return `\n🍀 Lucky Potion: aktif ${formatDuration(luckyUntil - now)}`;
}

function getMaxEnergy(user) {
    return user.max_energy || BASE_MAX_ENERGY;
}

function getTodayKey() {
    return new Date().toISOString().slice(0, 10);
}

function runTasks(tasks, callback = () => {}) {
    if (!tasks.length) return callback();

    let pending = tasks.length;
    let finished = false;

    tasks.forEach((task) => {
        task((err) => {
            if (finished) return;
            if (err) {
                finished = true;
                return callback(err);
            }

            pending -= 1;
            if (pending === 0) callback();
        });
    });
}

function addInventoryItem(userId, itemName, quantity, callback = () => {}) {
    if (!itemName || quantity <= 0) return callback();

    db.get('SELECT * FROM inventory WHERE user_id = ? AND item_name = ?', [userId, itemName], (err, row) => {
        if (err) return callback(err);

        if (!row) {
            return db.run(
                'INSERT INTO inventory (user_id, item_name, quantity) VALUES (?, ?, ?)',
                [userId, itemName, quantity],
                callback
            );
        }

        return db.run('UPDATE inventory SET quantity = quantity + ? WHERE id = ?', [quantity, row.id], callback);
    });
}

function formatReward(reward) {
    const parts = [];

    if (reward.coins) parts.push(`💰 ${reward.coins.toLocaleString()} Coins`);
    if (reward.gems) parts.push(`💎 ${reward.gems} Gems`);
    if (reward.items) {
        Object.entries(reward.items).forEach(([itemName, quantity]) => {
            parts.push(`📦 ${quantity}x ${itemName}`);
        });
    }

    return parts.join(', ');
}

function grantReward(userId, reward, callback = () => {}) {
    const tasks = [];
    const coins = reward.coins || 0;
    const gems = reward.gems || 0;

    if (coins || gems) {
        tasks.push((done) => {
            db.run(
                'UPDATE users SET coins = coins + ?, gems = gems + ? WHERE user_id = ?',
                [coins, gems, userId],
                done
            );
        });
    }

    if (coins) {
        tasks.push((done) => {
            db.run('INSERT OR IGNORE INTO stats (user_id) VALUES (?)', [userId], (statsErr) => {
                if (statsErr) return done(statsErr);
                db.run('UPDATE stats SET total_coin_earned = total_coin_earned + ? WHERE user_id = ?', [coins, userId], done);
            });
        });
    }

    if (reward.items) {
        Object.entries(reward.items).forEach(([itemName, quantity]) => {
            tasks.push((done) => addInventoryItem(userId, itemName, quantity, done));
        });
    }

    runTasks(tasks, (err) => {
        if (!err && coins) logCoinChange(userId, coins);
        callback(err);
    });
}

function logCoinChange(userId, amount) {
    if (!userId || !amount) return;
    const ts = Date.now();
    db.run('INSERT INTO coin_ledger (user_id, amount, ts) VALUES (?, ?, ?)', [userId, amount, ts], (err) => {
        if (err) console.error('Coin ledger insert error:', err);
    });
}

function incrementDailyQuestProgress(userId, quest, amount, callback = () => {}) {
    const today = getTodayKey();

    db.run(
        'INSERT OR IGNORE INTO daily_quests (user_id, quest_key, quest_date) VALUES (?, ?, ?)',
        [userId, quest.key, today],
        (insertErr) => {
            if (insertErr) return callback(insertErr);

            db.run(
                `UPDATE daily_quests
                 SET progress = CASE WHEN progress + ? > ? THEN ? ELSE progress + ? END
                 WHERE user_id = ? AND quest_key = ? AND quest_date = ?`,
                [amount, quest.target, quest.target, amount, userId, quest.key, today],
                callback
            );
        }
    );
}

function incrementAchievementProgress(userId, achievement, amount, callback = () => {}) {
    db.run(
        'INSERT OR IGNORE INTO achievements (user_id, achievement_key) VALUES (?, ?)',
        [userId, achievement.key],
        (insertErr) => {
            if (insertErr) return callback(insertErr);

            db.run(
                `UPDATE achievements
                 SET progress = CASE WHEN progress + ? > ? THEN ? ELSE progress + ? END
                 WHERE user_id = ? AND achievement_key = ?`,
                [amount, achievement.target, achievement.target, amount, userId, achievement.key],
                callback
            );
        }
    );
}

function setAchievementProgress(userId, achievement, progress, callback = () => {}) {
    const cappedProgress = Math.min(progress || 0, achievement.target);

    db.run(
        'INSERT OR IGNORE INTO achievements (user_id, achievement_key) VALUES (?, ?)',
        [userId, achievement.key],
        (insertErr) => {
            if (insertErr) return callback(insertErr);

            db.run(
                `UPDATE achievements
                 SET progress = CASE WHEN progress < ? THEN ? ELSE progress END
                 WHERE user_id = ? AND achievement_key = ?`,
                [cappedProgress, cappedProgress, userId, achievement.key],
                callback
            );
        }
    );
}

function recordGameEvent(userId, eventType, amount = 1) {
    const dailyTasks = DAILY_QUESTS
        .filter((quest) => quest.eventType === eventType)
        .map((quest) => (done) => incrementDailyQuestProgress(userId, quest, amount, done));

    const achievementTasks = ACHIEVEMENTS
        .filter((achievement) => achievement.eventType === eventType)
        .map((achievement) => (done) => incrementAchievementProgress(userId, achievement, amount, done));

    runTasks([...dailyTasks, ...achievementTasks], (err) => {
        if (err) console.error('Quest Progress Error:', err);
    });
}

function syncDerivedAchievements(userId, user, stats, callback = () => {}) {
    const tasks = [];

    ACHIEVEMENTS.forEach((achievement) => {
        if (achievement.userField) {
            tasks.push((done) => setAchievementProgress(userId, achievement, user[achievement.userField] || 0, done));
        }

        if (achievement.statField && stats) {
            tasks.push((done) => setAchievementProgress(userId, achievement, stats[achievement.statField] || 0, done));
        }
    });

    runTasks(tasks, callback);
}

function getProgressIcon(progress, target, claimed) {
    if (claimed) return '✅';
    if (progress >= target) return '🎁';
    return '▫️';
}

// ==================================================================
// AREA HELPER MYSTERY CRATE
// ==================================================================
async function handleOpenCrate(ctx) {
    const userId = ctx.from.id;

    db.get('SELECT * FROM inventory WHERE user_id = ? AND item_name = ?', [userId, 'Mystery Crate'], async (err, row) => {
        if (err || !row || row.quantity <= 0) {
            return ctx.answerCbQuery('❌ Anda tidak memiliki Mystery Crate untuk dibuka!', { show_alert: true });
        }

        if (row.quantity === 1) {
            db.run('DELETE FROM inventory WHERE id = ?', [row.id]);
        } else {
            db.run('UPDATE inventory SET quantity = quantity - 1 WHERE id = ?', [row.id]);
        }

        const roll = Math.random() * 100;
        let rewardMessage = '';

        if (roll <= 70) {
            const coinReward = Math.floor(Math.random() * 1001) + 500;
            rewardMessage = `💰 **Koin Berlimpah:** +${coinReward.toLocaleString()} Coins`;
            db.run('UPDATE users SET coins = coins + ? WHERE user_id = ?', [coinReward, userId], (uErr) => {
                if (uErr) console.error('Open Crate Coin Update Error:', uErr);
                else logCoinChange(userId, coinReward);
            });
            db.run('UPDATE stats SET total_coin_earned = total_coin_earned + ? WHERE user_id = ?', [coinReward, userId]);
        } else if (roll <= 90) {
            rewardMessage = `⚡ **Ramuan Energi:** +50 Energi Ekstra`;
            db.get('SELECT energy, max_energy FROM users WHERE user_id = ?', [userId], (err, userRow) => {
                const maxEnergy = getMaxEnergy(userRow || {});
                let newEnergy = ((userRow && userRow.energy) || 0) + 50;
                if (newEnergy > maxEnergy) newEnergy = maxEnergy;
                db.run('UPDATE users SET energy = ? WHERE user_id = ?', [newEnergy, userId]);
            });
        } else {
            const gemReward = Math.floor(Math.random() * 11) + 5;
            rewardMessage = `💎 **JACKPOT PERMATA:** +${gemReward} Gems`;
            db.run('UPDATE users SET gems = gems + ? WHERE user_id = ?', [gemReward, userId]);
        }

        try {
            await ctx.editMessageText(
`📦 **MEMBUKA MYSTERY CRATE...**

_Anda menghancurkan gembok peti lama dengan kapak..._
_Cahaya terang memancar keluar dari celah kayu!_

✨ **HADIAH ANDA:**
${rewardMessage}

Semoga beruntung di peti berikutnya, Penambang!`,
                {
                    parse_mode: 'Markdown',
                    reply_markup: {
                        inline_keyboard: [
                            [{ text: '🎒 Buka Tas Lagi', callback_data: 'inventory' }],
                            [{ text: '🔙 Menu Utama', callback_data: 'menu' }]
                        ]
                    }
                }
            );
        } catch (e) {
            console.error('Error sending crate reward text:', e);
        }
    });
}

// ==================================================================
// AREA REGISTRASI SEMUA HANDLER BOT
// ==================================================================
function registerHandlers(bot) {
    // ==============================================================
    // AREA START & PEMBUATAN AKUN
    // ==============================================================
    bot.start(async (ctx) => {
        const user = ctx.from;

        db.get('SELECT * FROM users WHERE user_id = ?', [user.id], async (err, row) => {
            if (err) {
                console.error('Database Error:', err);
                return ctx.reply('❌ Terjadi kesalahan internal pada database.');
            }

            if (!row) {
                db.run(
                    'INSERT INTO users (user_id, username, first_name) VALUES (?, ?, ?)',
                    [user.id, user.username || '', user.first_name || ''],
                    (insertErr) => {
                        if (insertErr) {
                            console.error('Insert User Error:', insertErr);
                            return ctx.reply('❌ Gagal membuat akun baru.');
                        }

                        db.run('INSERT INTO stats (user_id) VALUES (?)', [user.id], (statsErr) => {
                            ctx.reply(
`⛏️ MineVerse

💰 Coin : 0
💎 Gem  : 0
⭐ Level : 1
⚡ Energy : 100/100
🗺️ Area : Beginner Cave
❤️ HP : 100/100

Selamat datang di MineVerse! Gunakan menu di bawah untuk mulai menambang.`,
                                mainMenu()
                            );
                        });
                    }
                );
            } else {
                try {
                    await ctx.reply(
`⛏️ MineVerse

💰 Coin : ${(row.coins || 0).toLocaleString()}
💎 Gem  : ${row.gems || 0}
⭐ Level : ${row.level}
⚡ Energy : ${row.energy}/${getMaxEnergy(row)}
🗺️ Area : ${row.mine_area}
❤️ HP : ${row.hp ?? 100}/${row.max_hp ?? 100}${getLuckyStatusLine(row)}

Selamat datang kembali, ${row.first_name}!`,
                        mainMenu()
                    );
                } catch (e) {
                    console.error('Reply Error:', e);
                }
            }
        });
    });

    // ==============================================================
    // AREA MENU UTAMA
    // ==============================================================
    bot.action('menu', async (ctx) => {
        const userId = ctx.from.id;
        db.get('SELECT * FROM users WHERE user_id = ?', [userId], async (err, row) => {
            if (!row) return ctx.answerCbQuery('User tidak ditemukan.');
            try {
                await ctx.editMessageText(
`⛏️ MineVerse

💰 Coin : ${(row.coins || 0).toLocaleString()}
💎 Gem  : ${row.gems || 0}
⭐ Level : ${row.level}
⚡ Energy : ${row.energy}/${getMaxEnergy(row)}
🗺️ Area : ${row.mine_area}
❤️ HP : ${row.hp ?? 100}/${row.max_hp ?? 100}${getLuckyStatusLine(row)}`,
                    mainMenu()
                );
            } catch (e) {
                // Abaikan jika pesan sama
            }
        });
    });

    // ==============================================================
    // AREA DUNGEON MENU & BATTLE
    // ==============================================================
    bot.action('dungeon_menu', async (ctx) => {
        const userId = ctx.from.id;

        db.get('SELECT level, hp, max_hp, in_combat FROM users WHERE user_id = ?', [userId], async (err, user) => {
            if (err || !user) return ctx.answerCbQuery('User tidak ditemukan.');

            if (user.in_combat !== 'none') {
                return ctx.answerCbQuery('⚔️ Anda sedang dalam pertempuran! Selesaikan dulu pertarungan Anda!', { show_alert: true });
            }

            if (user.hp <= 0) {
                return ctx.editMessageText(
`❌ *Anda Terlalu Terluka!*

❤️ HP Anda saat ini: ${user.hp}/${user.max_hp}
Anda tidak memiliki stamina untuk bertarung. Silakan kembali ke Menu Utama untuk beristirahat (Rest).`,
                    {
                        parse_mode: 'Markdown',
                        reply_markup: {
                            inline_keyboard: [[{ text: '🔙 Kembali', callback_data: 'menu' }]]
                        }
                    }
                );
            }

            let msg = '⚔️ *ZONA DUNGEON GUA BOS MINEVERSE* ⚔️\n\n';
            msg += `❤️ HP Anda: *${user.hp}/${user.max_hp}*\n`;
            msg += 'Pilih bos penunggu gua yang ingin Anda tantang. Mengalahkan mereka akan memberikan imbalan Koin & Permata melimpah!\n\n';

            const keyboard = [];

            Object.keys(MONSTERS).forEach((name) => {
                const monster = MONSTERS[name];
                const isLocked = user.level < monster.reqLevel;

                if (isLocked) {
                    keyboard.push([{ text: `🔒 ${name} (Butuh Lvl ${monster.reqLevel})`, callback_data: `dungeon_locked_${monster.reqLevel}` }]);
                } else {
                    keyboard.push([{ text: `👹 ${name} (HP: ${monster.hp} | ATK: ${monster.atk})`, callback_data: `dungeon_start_${name.replace(/\s+/g, '_')}` }]);
                }
            });

            keyboard.push([{ text: '🔙 Kembali ke Menu', callback_data: 'menu' }]);

            await ctx.editMessageText(msg, {
                parse_mode: 'Markdown',
                reply_markup: { inline_keyboard: keyboard }
            });
        });
    });

    bot.action(/^dungeon_locked_(.+)$/, async (ctx) => {
        const reqLvl = ctx.match[1];
        return ctx.answerCbQuery(`❌ Level Anda tidak mencukupi! Anda harus mencapai Level ${reqLvl} untuk menantang bos ini.`, { show_alert: true });
    });

    bot.action(/^dungeon_start_(.+)$/, async (ctx) => {
        const monsterName = ctx.match[1].replace(/_/g, ' ');
        const userId = ctx.from.id;
        const monster = MONSTERS[monsterName];

        if (!monster) return ctx.answerCbQuery('Monster tidak ditemukan.');

        db.get('SELECT energy, hp, level, in_combat FROM users WHERE user_id = ?', [userId], (err, user) => {
            if (err || !user) return ctx.answerCbQuery('User tidak ditemukan.');

            if (user.in_combat !== 'none') {
                return ctx.answerCbQuery('⚔️ Anda sedang dalam pertempuran! Selesaikan dulu pertarungan Anda!', { show_alert: true });
            }

            if (user.hp <= 0) {
                return ctx.answerCbQuery('❤️ HP Anda habis. Beristirahat dulu sebelum masuk dungeon.', { show_alert: true });
            }

            if (user.level < monster.reqLevel) {
                return ctx.answerCbQuery(`❌ Level Anda tidak mencukupi! Butuh Level ${monster.reqLevel}.`, { show_alert: true });
            }

            if (user.energy < monster.energyCost) {
                return ctx.answerCbQuery(`⚡ Energi Anda tidak cukup! Butuh ${monster.energyCost} Energi untuk masuk ke sarang ${monsterName}.`, { show_alert: true });
            }

            db.run(
                "UPDATE users SET in_combat = ?, energy = energy - ? WHERE user_id = ?",
                [monsterName, monster.energyCost, userId],
                async () => {
                    await ctx.answerCbQuery(`⚔️ Memasuki wilayah ${monsterName}! Bersiaplah!`);

                    ctx.editMessageText(
`⚔️ *ARENA PERTEMPURAN DIMULAI* ⚔️

Pemain sengit berhadapan dengan penguasa gua!

👤 *Anda (Player)*
├ ❤️ HP: ${user.hp}
└ ⭐ Level: ${user.level}

👹 *${monsterName} (Gua Bos)*
├ ❤️ HP: ${monster.hp} / ${monster.maxHp}
└ ⚔️ Kekuatan ATK: ${monster.atk}

Ambil tindakan Anda sekarang!`,
                        {
                            parse_mode: 'Markdown',
                            reply_markup: {
                                inline_keyboard: [
                                    [
                                        { text: '💥 Serang/Attack', callback_data: `battle_attack_${monsterName.replace(/\s+/g, '_')}_${monster.hp}` },
                                        { text: '🏳️ Kabur/Flee', callback_data: 'battle_flee' }
                                    ]
                                ]
                            }
                        }
                    );
                }
            );
        });
    });

    bot.action(/^battle_attack_(.+)_(.+)$/, async (ctx) => {
        const monsterName = ctx.match[1].replace(/_/g, ' ');
        let monsterHp = parseInt(ctx.match[2], 10);
        const userId = ctx.from.id;
        const monster = MONSTERS[monsterName];

        if (!monster) return ctx.answerCbQuery('Monster tidak ditemukan.');

        db.get('SELECT * FROM users WHERE user_id = ?', [userId], async (err, user) => {
            if (err || !user) return ctx.answerCbQuery('Gagal memuat data pemain.');
            if (user.in_combat === 'none') return ctx.answerCbQuery('⚔️ Pertarungan ini sudah berakhir.');
            if (user.in_combat !== monsterName) return ctx.answerCbQuery('⚔️ Data pertarungan tidak cocok.', { show_alert: true });

            const playerMinDmg = (user.pickaxe_level || 1) * 5;
            const playerMaxDmg = (user.pickaxe_level || 1) * 12 + user.level;
            const playerDamage = Math.floor(Math.random() * (playerMaxDmg - playerMinDmg + 1)) + playerMinDmg;

            monsterHp -= playerDamage;

            let battleLog = `💥 Anda mengayunkan Kapak dan menghantam *${monsterName}* sebesar *${playerDamage} Damage*!\n`;

            if (monsterHp <= 0) {
                const rewardCoins = monster.coinReward;
                const rewardGems = monster.gemReward;
                const rewardXp = Math.floor(Math.random() * 21) + 15;

                let nextXp = user.xp + rewardXp;
                const xpNeeded = user.level * 100;
                let lvlUpMsg = '';

                if (nextXp >= xpNeeded) {
                    nextXp -= xpNeeded;
                    const newLevel = user.level + 1;
                    lvlUpMsg = `\n🎉 *UP LEVEL!* Anda sekarang naik ke *Level ${newLevel}*!`;
                    db.run(
                        "UPDATE users SET level = ?, xp = ?, coins = coins + ?, gems = gems + ?, in_combat = 'none' WHERE user_id = ?",
                        [newLevel, nextXp, rewardCoins, rewardGems, userId],
                        (uErr) => {
                            if (uErr) console.error('Dungeon Win User Update Error:', uErr);
                            else logCoinChange(userId, rewardCoins);
                        }
                    );
                } else {
                    db.run(
                        "UPDATE users SET xp = ?, coins = coins + ?, gems = gems + ?, in_combat = 'none' WHERE user_id = ?",
                        [nextXp, rewardCoins, rewardGems, userId],
                        (uErr) => {
                            if (uErr) console.error('Dungeon Win User Update Error:', uErr);
                            else logCoinChange(userId, rewardCoins);
                        }
                    );
                }

                db.run('UPDATE stats SET total_coin_earned = total_coin_earned + ?, total_dungeon_wins = COALESCE(total_dungeon_wins,0) + 1 WHERE user_id = ?', [rewardCoins, userId]);
                recordGameEvent(userId, 'dungeon_win', 1);

                return ctx.editMessageText(
`🏆 *PERTEMPURAN MENANG!* 🏆

Anda berhasil menumbangkan *${monsterName}* yang perkasa!

🎁 *HADIAH JARAHAN:*
💰 +${rewardCoins.toLocaleString()} Coins
💎 +${rewardGems} Gems
✨ +${rewardXp} XP${lvlUpMsg}`,
                    {
                        parse_mode: 'Markdown',
                        reply_markup: {
                            inline_keyboard: [
                                [{ text: '⚔️ Masuk Dungeon Lagi', callback_data: 'dungeon_menu' }],
                                [{ text: '🔙 Kembali', callback_data: 'menu' }]
                            ]
                        }
                    }
                );
            }

            const monsterMinDmg = Math.floor(monster.atk * 0.7);
            const monsterDamage = Math.floor(Math.random() * (monster.atk - monsterMinDmg + 1)) + monsterMinDmg;
            const nextPlayerHp = user.hp - monsterDamage;

            battleLog += `👹 *${monsterName}* mengamuk dan mencakar Anda sebesar *${monsterDamage} Damage*!`;

            if (nextPlayerHp <= 0) {
                db.run("UPDATE users SET hp = 0, in_combat = 'none' WHERE user_id = ?", [userId]);

                return ctx.editMessageText(
`💀 *ANDA TEWAS DI DALAM GUA!* 💀

*${monsterName}* terlalu tangguh untuk Anda saat ini. Tubuh Anda lemas dan diseret keluar dari gua oleh penambang lain.

❤️ HP Anda: *0 / ${user.max_hp}*
💡 _Saran: Upgrade Pickaxe Anda atau gunakan item pemulih sebelum bertarung lagi!_`,
                    {
                        parse_mode: 'Markdown',
                        reply_markup: {
                            inline_keyboard: [[{ text: '🔙 Kembali ke Desa', callback_data: 'menu' }]]
                        }
                    }
                );
            }

            db.run('UPDATE users SET hp = ? WHERE user_id = ?', [nextPlayerHp, userId], () => {
                ctx.editMessageText(
`⚔️ *ARENA PERTEMPURAN (RONDE BERIKUTNYA)* ⚔️

${battleLog}

👤 *Anda (Player)*
├ ❤️ HP: *${nextPlayerHp}* / ${user.max_hp}
└ ⭐ Level: ${user.level}

👹 *${monsterName} (Gua Bos)*
├ ❤️ HP: *${monsterHp}* / ${monster.maxHp}
└ ⚔️ Kekuatan ATK: ${monster.atk}

Pilih langkahmu selanjutnya:`,
                    {
                        parse_mode: 'Markdown',
                        reply_markup: {
                            inline_keyboard: [
                                [
                                    { text: '💥 Serang Lagi!', callback_data: `battle_attack_${monsterName.replace(/\s+/g, '_')}_${monsterHp}` },
                                    { text: '🏳️ Kabur/Flee', callback_data: 'battle_flee' }
                                ]
                            ]
                        }
                    }
                );
            });
        });
    });

    bot.action('battle_flee', async (ctx) => {
        const userId = ctx.from.id;

        db.get('SELECT in_combat FROM users WHERE user_id = ?', [userId], (err, user) => {
            if (err || !user || user.in_combat === 'none') {
                return ctx.answerCbQuery('Anda tidak sedang dalam pertempuran.');
            }

            const monsterName = user.in_combat;

            db.run("UPDATE users SET in_combat = 'none' WHERE user_id = ?", [userId], () => {
                ctx.answerCbQuery('🏃 Anda berhasil melarikan diri dengan selamat!', { show_alert: true });

                ctx.editMessageText(
`💨 *Anda Melarikan Diri!*

Anda lari tunggang-langgang meninggalkan sarang *${monsterName}*. Beruntung Anda berhasil lolos tanpa terluka lebih parah.`,
                    {
                        parse_mode: 'Markdown',
                        reply_markup: {
                            inline_keyboard: [[{ text: '🔙 Kembali ke Lobi', callback_data: 'dungeon_menu' }]]
                        }
                    }
                );
            });
        });
    });

    // ==============================================================
    // AREA FISH IT / MEMANCING
    // ==============================================================
    bot.action('fishing_menu', async (ctx) => {
        const userId = ctx.from.id;

        db.get('SELECT energy, max_energy, fishing_rod_level, in_combat FROM users WHERE user_id = ?', [userId], async (err, user) => {
            if (err || !user) return ctx.answerCbQuery('User tidak ditemukan.');

            if (user.in_combat !== 'none') {
                return ctx.answerCbQuery('⚔️ Anda masih dalam pertempuran. Selesaikan dulu sebelum memancing!', { show_alert: true });
            }

            const rodLevel = user.fishing_rod_level || 1;

            await ctx.editMessageText(
`🌊 *DANAU BAWAH TANAH MINEVERSE* 🌊

Alat Pancing Anda: 🎣 *Fishing Rod Lvl ${rodLevel}*
Stamina Energi Anda: ⚡ *${user.energy}/${getMaxEnergy(user)}*

"Suasana di danau ini begitu tenang... Airnya jernih dan memancarkan cahaya biru samar. Tempat yang sempurna untuk mencari ikan langka."

💡 Setiap kali melempar umpan, Anda akan mengonsumsi *${FISHING_ENERGY_COST} Energi*.`,
                {
                    parse_mode: 'Markdown',
                    reply_markup: {
                        inline_keyboard: [
                            [{ text: `🎣 Lempar Umpan / Cast Line (⚡ ${FISHING_ENERGY_COST})`, callback_data: 'fish_cast' }],
                            [{ text: '🛠️ Upgrade Fishing Rod', callback_data: 'upgrade_fishing_rod' }],
                            [{ text: '💰 Jual Hasil Tangkapan Ikan', callback_data: 'fish_sell_menu' }],
                            [{ text: '🔙 Kembali ke Menu Utama', callback_data: 'menu' }]
                        ]
                    }
                }
            );
        });
    });

    bot.action(/^(fish_cast|fishing_cast)$/, async (ctx) => {
        const userId = ctx.from.id;

        db.get('SELECT energy, max_energy, fishing_rod_level, in_combat FROM users WHERE user_id = ?', [userId], (err, user) => {
            if (err || !user) return ctx.answerCbQuery('User tidak ditemukan.');

            if (user.in_combat !== 'none') {
                return ctx.answerCbQuery('⚔️ Anda masih dalam pertempuran. Selesaikan dulu sebelum memancing!', { show_alert: true });
            }

            if (user.energy < FISHING_ENERGY_COST) {
                return ctx.answerCbQuery('❌ Energi Anda tidak cukup untuk memancing! Pergi tidur (Rest) atau minum ramuan.', { show_alert: true });
            }

            db.run('UPDATE users SET energy = energy - ? WHERE user_id = ?', [FISHING_ENERGY_COST, userId], async (energyErr) => {
                if (energyErr) {
                    console.error('Fishing Energy Update Error:', energyErr);
                    return ctx.answerCbQuery('❌ Gagal mengurangi energi.');
                }

                await ctx.answerCbQuery('🎣 Plung! Umpan dilempar, menunggu umpan dimakan...');

                const rodLevel = user.fishing_rod_level || 1;
                const weightedFish = FISH_POOL.map((fish, index) => ({
                    ...fish,
                    adjustedWeight: fish.weight + (index * rodLevel * 2)
                }));
                const totalWeight = weightedFish.reduce((sum, fish) => sum + fish.adjustedWeight, 0);
                let randomNum = Math.random() * totalWeight;
                let caughtFish = weightedFish[0];

                for (const fish of weightedFish) {
                    randomNum -= fish.adjustedWeight;
                    if (randomNum <= 0) {
                        caughtFish = fish;
                        break;
                    }
                }

                db.get('SELECT * FROM inventory WHERE user_id = ? AND item_name = ?', [userId, caughtFish.name], (invErr, invRow) => {
                    if (invErr) {
                        console.error('Fishing Inventory Error:', invErr);
                        return ctx.answerCbQuery('❌ Gagal menyimpan ikan.');
                    }

                    const finishFishing = async (saveErr) => {
                        if (saveErr) {
                            console.error('Fishing Save Error:', saveErr);
                            return ctx.answerCbQuery('❌ Gagal menyimpan ikan.');
                        }

                        recordGameEvent(userId, 'fish', 1);

                        let rarityBadge = '⚪ COMMON';
                        if (caughtFish.rarity === 'Rare') rarityBadge = '🔵 RARE';
                        if (caughtFish.rarity === 'Mythic') rarityBadge = '🔴 MYTHIC';
                        if (caughtFish.rarity === 'Secret') rarityBadge = '🟢 SECRET';

                        await ctx.editMessageText(
`🎣 *JORAN PANCING ANDA BERGETAR HEBAT!*

*Sreeeeeet!* Anda menarik kail dengan sekuat tenaga dan berhasil mengangkat seekor makhluk air!

🏆 *HASIL TANGKAPAN:*
├ 🏷️ Jenis: *${caughtFish.name}*
├ 💎 Kelangkaan: [ ${rarityBadge} ]
└ 💰 Estimasi Harga: *${caughtFish.price.toLocaleString()} Coins*

⚡ Sisa Energi: *${user.energy - FISHING_ENERGY_COST} / ${getMaxEnergy(user)}*`,
                            {
                                parse_mode: 'Markdown',
                                reply_markup: {
                                    inline_keyboard: [
                                        [{ text: `🎣 Lempar Umpan Lagi (⚡ ${FISHING_ENERGY_COST})`, callback_data: 'fish_cast' }],
                                        [{ text: '🔙 Kembali ke Kolam', callback_data: 'fishing_menu' }]
                                    ]
                                }
                            }
                        );
                    };

                    if (!invRow) {
                        return db.run(
                            'INSERT INTO inventory (user_id, item_name, quantity) VALUES (?, ?, ?)',
                            [userId, caughtFish.name, 1],
                            finishFishing
                        );
                    }

                    return db.run(
                        'UPDATE inventory SET quantity = quantity + 1 WHERE id = ?',
                        [invRow.id],
                        finishFishing
                    );
                });
            });
        });
    });

    bot.action('fish_sell_menu', async (ctx) => {
        const userId = ctx.from.id;

        db.all('SELECT * FROM inventory WHERE user_id = ? AND quantity > 0', [userId], async (err, rows) => {
            if (err) return ctx.answerCbQuery('Gagal memuat isi tas ikan.');

            let totalCoinsEarned = 0;
            let fishSummaryText = '';
            let hasFish = false;

            if (rows && rows.length > 0) {
                rows.forEach((item) => {
                    if (FISH_PRICES[item.item_name]) {
                        hasFish = true;
                        const itemTotalValue = item.quantity * FISH_PRICES[item.item_name];
                        totalCoinsEarned += itemTotalValue;
                        fishSummaryText += `🐟 *${item.item_name}* x${item.quantity} -> +${itemTotalValue.toLocaleString()} Coins\n`;
                    }
                });
            }

            if (!hasFish) {
                return ctx.editMessageText(
`🪣 *EMBER IKAN ANDA KOSONG*

Anda belum memiliki ikan apa pun di dalam tas untuk dijual saat ini. Silakan memancing terlebih dahulu!`,
                    {
                        parse_mode: 'Markdown',
                        reply_markup: {
                            inline_keyboard: [[{ text: '🔙 Kembali Memancing', callback_data: 'fishing_menu' }]]
                        }
                    }
                );
            }

            await ctx.editMessageText(
`🏪 *KEDAI PENGEPUL IKAN BAWAH TANAH*

"Wah, hasil tangkapanmu sangat menarik! Saya siap memborong seluruh ikanmu dengan harga pasar yang tinggi."

📋 *DAFTAR IKAN DI EMBER ANDA:*
${fishSummaryText}
💸 *TOTAL PENAWARAN CAIR:* 💰 *${totalCoinsEarned.toLocaleString()} Coins*

Apakah Anda bersedia menjual semua ikan ini?`,
                {
                    parse_mode: 'Markdown',
                    reply_markup: {
                        inline_keyboard: [
                            [{ text: '🤝 Deal! Jual Semua Ikan', callback_data: `fish_execute_sell_${totalCoinsEarned}` }],
                            [{ text: '🔙 Kembali', callback_data: 'fishing_menu' }]
                        ]
                    }
                }
            );
        });
    });

    bot.action(/^fish_execute_sell_(.+)$/, async (ctx) => {
        const userId = ctx.from.id;

        db.all('SELECT * FROM inventory WHERE user_id = ? AND quantity > 0', [userId], (err, rows) => {
            if (err) return ctx.answerCbQuery('Gagal memuat isi tas ikan.');

            let totalRewardCoins = 0;
            const fishNames = [];

            if (rows && rows.length > 0) {
                rows.forEach((item) => {
                    if (FISH_PRICES[item.item_name]) {
                        fishNames.push(item.item_name);
                        totalRewardCoins += item.quantity * FISH_PRICES[item.item_name];
                    }
                });
            }

            if (totalRewardCoins <= 0 || fishNames.length === 0) {
                return ctx.answerCbQuery('Ember ikan Anda kosong.', { show_alert: true });
            }

            db.run('UPDATE users SET coins = coins + ? WHERE user_id = ?', [totalRewardCoins, userId], (coinErr) => {
                if (coinErr) {
                    console.error('Fish Sell Coin Error:', coinErr);
                    return ctx.answerCbQuery('Gagal menjual ikan.');
                }

                // Log coin income for weekly leaderboard
                logCoinChange(userId, totalRewardCoins);

                db.run('UPDATE stats SET total_coin_earned = total_coin_earned + ? WHERE user_id = ?', [totalRewardCoins, userId]);

                const placeholders = fishNames.map(() => '?').join(', ');
                db.run(
                    `DELETE FROM inventory WHERE user_id = ? AND item_name IN (${placeholders})`,
                    [userId, ...fishNames],
                    async (deleteErr) => {
                        if (deleteErr) {
                            console.error('Fish Sell Delete Error:', deleteErr);
                            return ctx.answerCbQuery('Koin masuk, tapi ikan gagal dibersihkan dari tas.');
                        }

                        recordGameEvent(userId, 'sell', 1);
                        await ctx.answerCbQuery('🤝 Transaksi Sukses! Seluruh ikan terjual kaku!');

                        await ctx.editMessageText(
`✅ *PENJUALAN IKAN BERHASIL!*

Ember ikan Anda telah dibersihkan. Pengepul menyerahkan sekantong koin penuh ke tangan Anda!

💰 *Keuntungan Bersih:* +${totalRewardCoins.toLocaleString()} Coins`,
                            {
                                parse_mode: 'Markdown',
                                reply_markup: {
                                    inline_keyboard: [
                                        [{ text: '🎣 Kembali Memancing', callback_data: 'fishing_menu' }],
                                        [{ text: '🔙 Menu Utama', callback_data: 'menu' }]
                                    ]
                                }
                            }
                        );
                    }
                );
            });
        });
    });

    // ==============================================================
    // AREA PROFIL PEMAIN
    // ==============================================================
    bot.action('profile', async (ctx) => {
        const userId = ctx.from.id;

        db.get('SELECT * FROM users WHERE user_id = ?', [userId], (err, user) => {
            if (err || !user) return ctx.answerCbQuery('Gagal mengambil data profil.');

            db.get('SELECT * FROM stats WHERE user_id = ?', [userId], async (err, stats) => {
                const totalMining = stats ? stats.total_mining : 0;
                const totalCoin = stats ? stats.total_coin_earned : 0;
                const xpNeeded = user.level * 100;

                await ctx.editMessageText(
`👤 PROFIL PEMAIN MINEVERSE

📝 Nama: ${user.first_name}
🆔 ID: ${user.user_id}
⭐ Level: ${user.level}
✨ XP: ${user.xp} / ${xpNeeded}
⚡ Energi: ${user.energy} / ${getMaxEnergy(user)}
❤️ HP: ${user.hp ?? 100} / ${user.max_hp ?? 100}
💰 Koin: ${(user.coins || 0).toLocaleString()}
💎 Permata: ${user.gems || 0}
⛏️ Level Kapak: ${user.pickaxe_level}
🎣 Level Alat Pancing: ${user.fishing_rod_level || 1}
🛡️ Level Armor: ${user.armor_level || 1}
🔋 Level Energy Tank: ${user.energy_tank_level || 1}
🗺️ Area Tambang: ${user.mine_area}${getLuckyStatusLine(user)}

📊 STATISTIK TOTAL:
⛏️ Total Menambang: ${totalMining} kali
💰 Total Koin Didapat: ${(totalCoin || 0).toLocaleString()} koin`,
                    {
                        reply_markup: {
                            inline_keyboard: [
                                [{ text: '🔙 Kembali', callback_data: 'menu' }]
                            ]
                        }
                    }
                );
            });
        });
    });

    // ==============================================================
    // AREA MINING / MENAMBANG
    // ==============================================================
    bot.action('mining', async (ctx) => {
        const userId = ctx.from.id;

        db.get('SELECT * FROM users WHERE user_id = ?', [userId], async (err, user) => {
            if (err || !user) return ctx.answerCbQuery('User tidak ditemukan.');

            const now = Date.now();
            const miningCooldownLeft = MINING_COOLDOWN_MS - (now - (user.last_mining || 0));
            if (miningCooldownLeft > 0) {
                return ctx.answerCbQuery(`⏳ Tunggu ${formatDuration(miningCooldownLeft)} lagi sebelum menambang.`, { show_alert: false });
            }

            let energyCost = 1;
            if (user.mine_area === 'Iron Shaft') {
                energyCost = 2;
            } else if (user.mine_area === 'Gold Vein') {
                energyCost = 3;
            } else if (user.mine_area === 'Crystal Chasm') {
                energyCost = 5;
            }

            if (user.energy < energyCost) {
                return ctx.editMessageText(
                    `❌ Energi Anda tidak cukup! Untuk menambang di *${user.mine_area}* Anda membutuhkan minimal **${energyCost} Energi**.\n\nSilakan gunakan fitur Beristirahat (Rest) untuk memulihkan stamina.`,
                    {
                        parse_mode: 'Markdown',
                        reply_markup: {
                            inline_keyboard: [
                                [{ text: '😴 Rest (Istirahat)', callback_data: 'rest' }],
                                [{ text: '🔙 Kembali', callback_data: 'menu' }]
                            ]
                        }
                    }
                );
            }

            let ores = ['Coal', 'Copper'];
            let weights = [70, 30];

            if (user.mine_area === 'Iron Shaft') {
                ores = ['Coal', 'Copper', 'Iron'];
                weights = [40, 40, 20];
            } else if (user.mine_area === 'Gold Vein') {
                ores = ['Copper', 'Iron', 'Gold'];
                weights = [30, 50, 20];
            } else if (user.mine_area === 'Crystal Chasm') {
                ores = ['Iron', 'Gold', 'Diamond'];
                weights = [40, 40, 20];
            }

            if (user.pickaxe_level > 1) {
                weights = weights.map((w, idx) => idx === weights.length - 1 ? w + (user.pickaxe_level * 2) : w - (user.pickaxe_level));
            }

            let num = Math.random() * 100;
            let s = 0;
            let selectedOre = ores[0];

            for (let i = 0; i < ores.length; i++) {
                s += weights[i] || 0;
                if (num <= s) {
                    selectedOre = ores[i];
                    break;
                }
            }

            const qtyGained = Math.floor(Math.random() * Math.min(user.pickaxe_level, 3)) + 1;
            const xpGained = Math.floor(Math.random() * 5) + 5;

            db.run('UPDATE stats SET total_mining = total_mining + 1 WHERE user_id = ?', [userId]);
            recordGameEvent(userId, 'mine', 1);

            db.get('SELECT * FROM inventory WHERE user_id = ? AND item_name = ?', [userId, selectedOre], (err, invRow) => {
                if (!invRow) {
                    db.run('INSERT INTO inventory (user_id, item_name, quantity) VALUES (?, ?, ?)', [userId, selectedOre, qtyGained]);
                } else {
                    db.run('UPDATE inventory SET quantity = quantity + ? WHERE id = ?', [qtyGained, invRow.id]);
                }
            });

            let crateMessage = '';
            const crateChance = Math.random() * 100;
            const isLuckyActive = (user.lucky_until || 0) > now;
            const crateChanceLimit = isLuckyActive ? LUCKY_CRATE_CHANCE_PERCENT : BASE_CRATE_CHANCE_PERCENT;

            if (crateChance <= crateChanceLimit) {
                crateMessage = '\n📦 *WOW! Anda menemukan 1x Mystery Crate jatuh dari langit-langit gua!*';
                db.get('SELECT * FROM inventory WHERE user_id = ? AND item_name = ?', [userId, 'Mystery Crate'], (err, crateRow) => {
                    if (!crateRow) {
                        db.run('INSERT INTO inventory (user_id, item_name, quantity) VALUES (?, ?, ?)', [userId, 'Mystery Crate', 1]);
                    } else {
                        db.run('UPDATE inventory SET quantity = quantity + 1 WHERE id = ?', [crateRow.id]);
                    }
                });
            }

            let newXp = user.xp + xpGained;
            let xpNeeded = user.level * 100;
            let lvlMessage = '';

            if (newXp >= xpNeeded) {
                newXp -= xpNeeded;
                const newLevel = user.level + 1;
                lvlMessage = `\n🎉 UP LEVEL! Anda sekarang naik ke Level ${newLevel}!`;
                db.run('UPDATE users SET energy = energy - ?, level = ?, xp = ?, last_mining = ? WHERE user_id = ?', [energyCost, newLevel, newXp, now, userId]);
            } else {
                db.run('UPDATE users SET energy = energy - ?, xp = ?, last_mining = ? WHERE user_id = ?', [energyCost, newXp, now, userId]);
            }

            const luckyMessage = isLuckyActive
                ? `\n🍀 Lucky Potion aktif: peluang peti *${crateChanceLimit}%* (${formatDuration(user.lucky_until - now)} tersisa)`
                : '';

            await ctx.editMessageText(
`⛏️ Anda Mengayunkan Kapak di ${user.mine_area}...\n\n📦 Didapat: ${selectedOre} x${qtyGained}${crateMessage}\n✨ Pengalaman: +${xpGained} XP${lvlMessage}\n⚡ Sisa Energi: ${user.energy - energyCost} / ${getMaxEnergy(user)}${luckyMessage}`,
                {
                    parse_mode: 'Markdown',
                    reply_markup: {
                        inline_keyboard: [
                            [{ text: '⛏️ Tambang Lagi', callback_data: 'mining' }],
                            [{ text: '🔙 Kembali', callback_data: 'menu' }]
                        ]
                    }
                }
            );
        });
    });

    // ==============================================================
    // AREA INVENTORY & PENGGUNAAN ITEM
    // ==============================================================
    bot.action('inventory', async (ctx) => {
        const userId = ctx.from.id;

        db.all('SELECT * FROM inventory WHERE user_id = ? AND quantity > 0', [userId], async (err, rows) => {
            if (err) return ctx.answerCbQuery('❌ Gagal memuat tas.');

            let msg = '🎒 **INVENTORY TAS MINEVERSE**\n\n';
            let hasCrate = false;
            let hasEnergyDrink = false;
            let hasLuckyPotion = false;

            if (!rows || rows.length === 0) {
                msg += '_Kantong tas Anda kosong melompong._';
            } else {
                rows.forEach((item) => {
                    if (item.item_name === 'Mystery Crate') hasCrate = true;
                    if (item.item_name === 'Energy Drink') hasEnergyDrink = true;
                    if (item.item_name === 'Lucky Potion') hasLuckyPotion = true;

                    let emoji = '📦';
                    if (item.item_name === 'Energy Drink') emoji = '🧪';
                    if (item.item_name === 'Lucky Potion') emoji = '🍀';
                    if (FISH_PRICES[item.item_name]) emoji = '🎣';

                    msg += `${emoji} *${item.item_name}* : ${item.quantity} biji\n`;
                });
            }

            const keyboard = [];

            if (hasCrate) {
                keyboard.push([{ text: '📦 Buka Mystery Crate', callback_data: 'open_crate' }]);
            }
            if (hasEnergyDrink) {
                keyboard.push([{ text: '🧪 Minum Energy Drink (+50 Energi)', callback_data: 'use_item_energy' }]);
            }
            if (hasLuckyPotion) {
                keyboard.push([{ text: '🍀 Gunakan Lucky Potion', callback_data: 'use_item_lucky' }]);
            }

            keyboard.push([{ text: '🔙 Kembali', callback_data: 'menu' }]);

            await ctx.editMessageText(msg, {
                parse_mode: 'Markdown',
                reply_markup: {
                    inline_keyboard: keyboard
                }
            });
        });
    });

    bot.action('use_item_energy', async (ctx) => {
        const userId = ctx.from.id;

        db.get("SELECT * FROM inventory WHERE user_id = ? AND item_name = 'Energy Drink' AND quantity > 0", [userId], (err, invRow) => {
            if (err) {
                console.error('Energy Drink Inventory Error:', err);
                return ctx.answerCbQuery('❌ Gagal memeriksa Energy Drink.');
            }
            if (!invRow) {
                return ctx.answerCbQuery('❌ Anda tidak memiliki Energy Drink di tas!', { show_alert: true });
            }

            db.get('SELECT energy, max_energy FROM users WHERE user_id = ?', [userId], (userErr, user) => {
                if (userErr) {
                    console.error('Energy Drink User Error:', userErr);
                    return ctx.answerCbQuery('❌ Gagal memeriksa energi.');
                }
                if (!user) return ctx.answerCbQuery('User tidak ditemukan.');

                const currentEnergy = user.energy || 0;
                const maxEnergy = getMaxEnergy(user);
                if (currentEnergy >= maxEnergy) {
                    return ctx.answerCbQuery('⚡ Energi Anda masih penuh/melebihi batas!', { show_alert: true });
                }

                const newEnergy = Math.min(currentEnergy + 50, maxEnergy);
                const consumeQuery = invRow.quantity === 1
                    ? 'DELETE FROM inventory WHERE id = ?'
                    : 'UPDATE inventory SET quantity = quantity - 1 WHERE id = ?';

                db.serialize(() => {
                    db.run('BEGIN TRANSACTION');
                    db.run(consumeQuery, [invRow.id], (consumeErr) => {
                        if (consumeErr) {
                            console.error('Energy Drink Consume Error:', consumeErr);
                            db.run('ROLLBACK');
                            return ctx.answerCbQuery('❌ Gagal menggunakan Energy Drink.');
                        }

                        db.run('UPDATE users SET energy = ? WHERE user_id = ?', [newEnergy, userId], (updateErr) => {
                            if (updateErr) {
                                console.error('Energy Drink Update Energy Error:', updateErr);
                                db.run('ROLLBACK');
                                return ctx.answerCbQuery('❌ Gagal memulihkan energi.');
                            }

                            db.run('COMMIT', async (commitErr) => {
                                if (commitErr) {
                                    console.error('Energy Drink Commit Error:', commitErr);
                                    return ctx.answerCbQuery('❌ Gagal menyelesaikan pemakaian item.');
                                }

                                await ctx.answerCbQuery('🧪 Slurrrp! +50 Energi berhasil dipulihkan!', { show_alert: false });
                                await ctx.editMessageText(
`🧪 *Anda meminum 1x Energy Drink!*

Stamina Anda mendadak segar bugar kembali secara instan.
⚡ Energi sekarang: *${newEnergy} / ${maxEnergy}*`,
                                    {
                                        parse_mode: 'Markdown',
                                        reply_markup: {
                                            inline_keyboard: [[{ text: '🎒 Buka Tas Lagi', callback_data: 'inventory' }]]
                                        }
                                    }
                                );
                            });
                        });
                    });
                });
            });
        });
    });

    bot.action('use_item_lucky', async (ctx) => {
        const userId = ctx.from.id;

        db.get("SELECT * FROM inventory WHERE user_id = ? AND item_name = 'Lucky Potion' AND quantity > 0", [userId], (err, invRow) => {
            if (err) {
                console.error('Lucky Potion Inventory Error:', err);
                return ctx.answerCbQuery('❌ Gagal memeriksa Lucky Potion.');
            }
            if (!invRow) {
                return ctx.answerCbQuery('❌ Anda tidak memiliki Lucky Potion di tas!', { show_alert: true });
            }

            db.get('SELECT lucky_until FROM users WHERE user_id = ?', [userId], (userErr, user) => {
                if (userErr) {
                    console.error('Lucky Potion User Error:', userErr);
                    return ctx.answerCbQuery('❌ Gagal memeriksa status keberuntungan.');
                }
                if (!user) return ctx.answerCbQuery('User tidak ditemukan.');

                const now = Date.now();
                const activeUntil = user.lucky_until || 0;
                const newLuckyUntil = Math.max(now, activeUntil) + LUCKY_POTION_DURATION_MS;
                const consumeQuery = invRow.quantity === 1
                    ? 'DELETE FROM inventory WHERE id = ?'
                    : 'UPDATE inventory SET quantity = quantity - 1 WHERE id = ?';

                db.serialize(() => {
                    db.run('BEGIN TRANSACTION');
                    db.run(consumeQuery, [invRow.id], (consumeErr) => {
                        if (consumeErr) {
                            console.error('Lucky Potion Consume Error:', consumeErr);
                            db.run('ROLLBACK');
                            return ctx.answerCbQuery('❌ Gagal menggunakan Lucky Potion.');
                        }

                        db.run('UPDATE users SET lucky_until = ? WHERE user_id = ?', [newLuckyUntil, userId], (updateErr) => {
                            if (updateErr) {
                                console.error('Lucky Potion Update Error:', updateErr);
                                db.run('ROLLBACK');
                                return ctx.answerCbQuery('❌ Gagal mengaktifkan Lucky Potion.');
                            }

                            db.run('COMMIT', async (commitErr) => {
                                if (commitErr) {
                                    console.error('Lucky Potion Commit Error:', commitErr);
                                    return ctx.answerCbQuery('❌ Gagal menyelesaikan pemakaian item.');
                                }

                                await ctx.answerCbQuery('🍀 Lucky Potion aktif! Peluang Mystery Crate meningkat.', { show_alert: false });
                                await ctx.editMessageText(
`🍀 *Lucky Potion Aktif!*

Aroma daun keberuntungan menyelimuti kapak Anda.
📦 Peluang menemukan Mystery Crate naik dari *${BASE_CRATE_CHANCE_PERCENT}%* menjadi *${LUCKY_CRATE_CHANCE_PERCENT}%*.
⏳ Sisa durasi buff: *${formatDuration(newLuckyUntil - now)}*`,
                                    {
                                        parse_mode: 'Markdown',
                                        reply_markup: {
                                            inline_keyboard: [
                                                [{ text: '⛏️ Mulai Menambang', callback_data: 'mining' }],
                                                [{ text: '🎒 Buka Tas Lagi', callback_data: 'inventory' }]
                                            ]
                                        }
                                    }
                                );
                            });
                        });
                    });
                });
            });
        });
    });

    // ==============================================================
    // AREA SHOP, JUAL ITEM, DAN BLACK MARKET
    // ==============================================================
    bot.action('placeholder', async (ctx) => {
        try {
            await ctx.answerCbQuery('ℹ️ Ini adalah pembatas menu toko.', { show_alert: false });
        } catch (e) {
            console.error(e);
        }
    });

    bot.action('shop', async (ctx) => {
        const userId = ctx.from.id;

        db.get('SELECT * FROM users WHERE user_id = ?', [userId], async (err, user) => {
            if (!user) return ctx.answerCbQuery('User tidak ditemukan');

            await ctx.editMessageText(
`🏪 SHOP MINEVERSE\n\n💰 Coin Anda : ${(user.coins || 0).toLocaleString()}\n💎 Gem Anda  : ${user.gems || 0}\n\nPilih aksi perdagangan:`,
                {
                    reply_markup: {
                        inline_keyboard: [
                            [{ text: '─── JUAL BATUAN TAMBANG ───', callback_data: 'placeholder' }],
                            [
                                { text: '🔴 Jual Semua Ore', callback_data: 'sell_all' },
                                { text: '🔵 Jual Per Item', callback_data: 'sell_items' }
                            ],
                            [{ text: '─── PENINGKATAN ALAT KERJA ───', callback_data: 'placeholder' }],
                            [
                                { text: '🟢 Upgrade Pickaxe', callback_data: 'upgrade_pickaxe' },
                                { text: '🎣 Upgrade Rod', callback_data: 'upgrade_fishing_rod' }
                            ],
                            [
                                { text: '🛡️ Upgrade Armor', callback_data: 'upgrade_armor' },
                                { text: '🔋 Upgrade Tank', callback_data: 'upgrade_energy_tank' }
                            ],
                            [{ text: '─── PASAR RAHASIA ───', callback_data: 'placeholder' }],
                            [{ text: '🕵️‍♂️ Masuk Black Market (Gems)', callback_data: 'black_market' }],
                            [{ text: '🔙 Kembali', callback_data: 'menu' }]
                        ]
                    }
                }
            );
        });
    });

    bot.action('black_market', async (ctx) => {
        const userId = ctx.from.id;

        db.get('SELECT gems FROM users WHERE user_id = ?', [userId], async (err, user) => {
            if (err) {
                console.error('Black Market User Error:', err);
                return ctx.answerCbQuery('❌ Gagal memuat data Black Market.');
            }
            if (!user) return ctx.answerCbQuery('User tidak ditemukan.');

            await ctx.editMessageText(
`🕵️‍♂️ BLACK MARKET (PASAR GELAP)

💎 Permata Anda: ${user.gems || 0}
"Ada barang, ada harga. Di sini kami hanya menerima Permata murni..."

Silakan pilih item langka yang ingin Anda tebus:`,
                {
                    reply_markup: {
                        inline_keyboard: [
                            [{ text: '🧪 Buy Energy Drink (50 Energy) - 💎 5 Gems', callback_data: 'buy_bm_energy' }],
                            [{ text: '🍀 Buy Lucky Potion (Rate Crate Up) - 💎 12 Gems', callback_data: 'buy_bm_lucky' }],
                            [{ text: '🔙 Kembali ke Shop', callback_data: 'shop' }]
                        ]
                    }
                }
            );
        });
    });

    bot.action(/^buy_bm_(.+)$/, async (ctx) => {
        const itemKey = ctx.match[1];
        const userId = ctx.from.id;
        const itemName = BLACK_MARKET_ITEMS[itemKey];

        if (!itemName) {
            return ctx.answerCbQuery('❌ Item Black Market tidak valid.');
        }

        const cost = BLACK_MARKET_PRICES[itemName];

        db.get('SELECT gems FROM users WHERE user_id = ?', [userId], (err, user) => {
            if (err) {
                console.error('Black Market Purchase User Error:', err);
                return ctx.answerCbQuery('❌ Gagal memeriksa permata.');
            }
            if (!user) return ctx.answerCbQuery('User tidak ditemukan.');

            if ((user.gems || 0) < cost) {
                return ctx.answerCbQuery(`❌ Permata tidak cukup! Anda butuh 💎 ${cost} Gems untuk membeli ${itemName}.`, { show_alert: true });
            }

            db.run('UPDATE users SET gems = gems - ? WHERE user_id = ?', [cost, userId], (updateErr) => {
                if (updateErr) {
                    console.error('Black Market Gems Update Error:', updateErr);
                    return ctx.answerCbQuery('❌ Gagal memproses transaksi.');
                }

                db.get('SELECT * FROM inventory WHERE user_id = ? AND item_name = ?', [userId, itemName], (invErr, invRow) => {
                    if (invErr) {
                        console.error('Black Market Inventory Check Error:', invErr);
                        return ctx.answerCbQuery('❌ Gagal menyimpan item.');
                    }

                    const finishPurchase = () => {
                        ctx.editMessageText(
`🛍️ Transaksi Pasar Gelap Sukses!

💸 Anda menukar: 💎 ${cost} Gems
📦 Berhasil mendapatkan: 1x *${itemName}*

Item telah dimasukkan ke dalam kantong tas Anda!`,
                            {
                                parse_mode: 'Markdown',
                                reply_markup: {
                                    inline_keyboard: [
                                        [{ text: '🕵️‍♂️ Tetap di Black Market', callback_data: 'black_market' }],
                                        [{ text: '🔙 Kembali ke Menu', callback_data: 'menu' }]
                                    ]
                                }
                            }
                        );
                    };

                    if (!invRow) {
                        db.run(
                            'INSERT INTO inventory (user_id, item_name, quantity) VALUES (?, ?, ?)',
                            [userId, itemName, 1],
                            (insertErr) => {
                                if (insertErr) {
                                    console.error('Black Market Inventory Insert Error:', insertErr);
                                    return ctx.answerCbQuery('❌ Gagal memasukkan item ke tas.');
                                }
                                finishPurchase();
                            }
                        );
                    } else {
                        db.run('UPDATE inventory SET quantity = quantity + 1 WHERE id = ?', [invRow.id], (itemUpdateErr) => {
                            if (itemUpdateErr) {
                                console.error('Black Market Inventory Update Error:', itemUpdateErr);
                                return ctx.answerCbQuery('❌ Gagal menambah item ke tas.');
                            }
                            finishPurchase();
                        });
                    }
                });
            });
        });
    });

    bot.action('sell_all', async (ctx) => {
        const userId = ctx.from.id;

        db.all(
            `SELECT * FROM inventory WHERE user_id = ? AND item_name IN (${SELLABLE_ITEM_PLACEHOLDERS})`,
            [userId, ...SELLABLE_ITEMS],
            (err, items) => {
                if (err || !items || items.length === 0) {
                    return ctx.answerCbQuery('Tidak ada ore untuk dijual');
                }

                let totalCoins = 0;
                items.forEach(item => {
                    if (PRICES[item.item_name]) {
                        totalCoins += item.quantity * PRICES[item.item_name];
                    }
                });

                if (totalCoins === 0) {
                    return ctx.answerCbQuery('Tidak ada item berharga untuk dijual');
                }

                db.run('UPDATE users SET coins = coins + ? WHERE user_id = ?', [totalCoins, userId], (updateErr) => {
                    if (updateErr) console.error('Sell All Update Error:', updateErr);
                    else logCoinChange(userId, totalCoins);
                });
                db.run(
                    `DELETE FROM inventory WHERE user_id = ? AND item_name IN (${SELLABLE_ITEM_PLACEHOLDERS})`,
                    [userId, ...SELLABLE_ITEMS]
                );
                db.run('UPDATE stats SET total_coin_earned = total_coin_earned + ? WHERE user_id = ?', [totalCoins, userId]);
                recordGameEvent(userId, 'sell', 1);

                ctx.editMessageText(
`💰 Penjualan Semua Hasil Tambang Berhasil!\n\nAnda mendapatkan kelimpahan:\n💰 +${totalCoins.toLocaleString()} Coin`,
                    {
                        reply_markup: {
                            inline_keyboard: [
                                [
                                    { text: '🔙 Ke Toko', callback_data: 'shop' },
                                    { text: 'Menu Utama', callback_data: 'menu' }
                                ]
                            ]
                        }
                    }
                );
            }
        );
    });

    bot.action('sell_items', async (ctx) => {
        const userId = ctx.from.id;

        db.all(
            `SELECT * FROM inventory WHERE user_id = ? AND quantity > 0 AND item_name IN (${SELLABLE_ITEM_PLACEHOLDERS})`,
            [userId, ...SELLABLE_ITEMS],
            async (err, items) => {
                if (!items || !items.length) {
                    return ctx.editMessageText(
                        '🎒 Inventory kosong atau tidak ada ore untuk dijual.',
                        {
                            reply_markup: {
                                inline_keyboard: [[{ text: '🔙 Shop', callback_data: 'shop' }]]
                            }
                        }
                    );
                }

                const keyboard = [];
                items.forEach(item => {
                    if (PRICES[item.item_name]) {
                        keyboard.push([
                            {
                                text: `📦 ${item.item_name} (${item.quantity} biji) - @${PRICES[item.item_name] || 0} koin`,
                                callback_data: `sell_item_${item.id}`
                            }
                        ]);
                    }
                });

                keyboard.push([{ text: '🔙 Kembali ke Shop', callback_data: 'shop' }]);

                await ctx.editMessageText(
                    '📦 Pilih jenis item tambang yang ingin Anda tawarkan ke toko:',
                    {
                        reply_markup: { inline_keyboard: keyboard }
                    }
                );
            }
        );
    });

    bot.action(/^sell_item_(.+)$/, async (ctx) => {
        const itemId = ctx.match[1];

        db.get('SELECT * FROM inventory WHERE id = ?', [itemId], async (err, item) => {
            if (!item) return ctx.answerCbQuery('Item tidak ditemukan');

            const price = PRICES[item.item_name] || 0;
            if (!price) {
                return ctx.answerCbQuery('❌ Item ini tidak bisa dijual di shop.');
            }

            await ctx.editMessageText(
`🪨 DETAIL ORE: ${item.item_name}\n\nJumlah di Tas : ${item.quantity}\nHarga Satuan  : ${price} Coin\n\nSilakan tentukan jumlah batuan yang ingin Anda cairkan menjadi koin:`,
                {
                    reply_markup: {
                        inline_keyboard: [
                            [
                                { text: '➖1', callback_data: `sellqty_${item.id}_1` },
                                { text: '➖5', callback_data: `sellqty_${item.id}_5` },
                                { text: '➖10', callback_data: `sellqty_${item.id}_10` }
                            ],
                            [{ text: '🔴 Jual Semua Batuan Ini', callback_data: `sellqty_${item.id}_all` }],
                            [{ text: '🔙 Kembali', callback_data: 'sell_items' }]
                        ]
                    }
                }
            );
        });
    });

    bot.action(/^sellqty_(.+)_(.+)$/, async (ctx) => {
        const itemId = ctx.match[1];
        const qtyInput = ctx.match[2];
        const userId = ctx.from.id;

        db.get('SELECT * FROM inventory WHERE id = ?', [itemId], (err, item) => {
            if (!item) return ctx.answerCbQuery('Item sudah tidak tersedia di database');

            const itemPrice = PRICES[item.item_name] || 0;
            if (!itemPrice) {
                return ctx.answerCbQuery('❌ Item ini tidak bisa dijual di shop.');
            }

            let qty = qtyInput === 'all' ? item.quantity : parseInt(qtyInput);
            if (qty > item.quantity) qty = item.quantity;

            const totalCoin = qty * itemPrice;

            db.run('UPDATE users SET coins = coins + ? WHERE user_id = ?', [totalCoin, userId]);
            db.run('UPDATE stats SET total_coin_earned = total_coin_earned + ? WHERE user_id = ?', [totalCoin, userId]);

            if (qty === item.quantity) {
                db.run('DELETE FROM inventory WHERE id = ?', [itemId]);
            } else {
                db.run('UPDATE inventory SET quantity = quantity - ? WHERE id = ?', [qty, itemId]);
            }

            ctx.editMessageText(
`✅ Transaksi Sukses!\n\n📦 Berhasil melego: ${item.item_name} x${qty}\n💰 Keuntungan bersih: +${totalCoin.toLocaleString()} Coin`,
                {
                    reply_markup: {
                        inline_keyboard: [
                            [
                                { text: '🔙 Jual Item Lain', callback_data: 'sell_items' },
                                { text: '🔙 Kembali ke Shop', callback_data: 'shop' }
                            ]
                        ]
                    }
                }
            );
            // log coin gain
            logCoinChange(userId, totalCoin);
            recordGameEvent(userId, 'sell', 1);
        });
    });

    bot.action('upgrade_pickaxe', async (ctx) => {
        const userId = ctx.from.id;

        db.get('SELECT * FROM users WHERE user_id = ?', [userId], async (err, user) => {
            if (!user) return ctx.answerCbQuery('User tidak ditemukan.');

            const currentLvl = user.pickaxe_level || 1;
            const cost = currentLvl * 500;

            await ctx.editMessageText(
`🛠️ UPGRADE ALAT KERJA (PICKAXE)\n\nPickaxe saat ini: Level ${currentLvl}\nPickaxe berikutnya: Level ${currentLvl + 1}\n\n💰 Biaya Upgrade: ${cost.toLocaleString()} Coins\n\nApakah Anda ingin meningkatkan efisiensi dan hasil ayunan tambang?`,
                {
                    reply_markup: {
                        inline_keyboard: [
                            [
                                { text: '✅ Ya, Upgrade!', callback_data: 'confirm_upgrade' },
                                { text: '🔙 Kembali', callback_data: 'shop' }
                            ]
                        ]
                    }
                }
            );
        });
    });

    bot.action('confirm_upgrade', async (ctx) => {
        const userId = ctx.from.id;

        db.get('SELECT * FROM users WHERE user_id = ?', [userId], (err, user) => {
            if (!user) return ctx.answerCbQuery('User tidak ditemukan.');

            const currentLvl = user.pickaxe_level || 1;
            const cost = currentLvl * 500;

            if (user.coins < cost) {
                return ctx.answerCbQuery('❌ Koin Anda tidak mencukupi untuk upgrade ini!');
            }

            db.run(
                'UPDATE users SET coins = coins - ?, pickaxe_level = pickaxe_level + 1 WHERE user_id = ?',
                [cost, userId],
                (err) => {
                    if (err) {
                        console.error('Upgrade Error:', err);
                        return ctx.answerCbQuery('❌ Gagal memperbarui database.');
                    }

                    setAchievementProgress(userId, ACHIEVEMENT_MAP.ach_pickaxe_5, currentLvl + 1, (achievementErr) => {
                        if (achievementErr) console.error('Pickaxe Achievement Progress Error:', achievementErr);
                    });

                    ctx.editMessageText(
`🎉 Keren! Pickaxe Anda berhasil di-upgrade ke Level ${currentLvl + 1}!\n\nDaya tambang meningkat, bersiaplah mendapatkan batu mulia melimpah!`,
                        {
                            reply_markup: {
                                inline_keyboard: [[{ text: '🔙 Toko', callback_data: 'shop' }]]
                            }
                        }
                    );
                }
            );
        });
    });

    bot.action('upgrade_fishing_rod', async (ctx) => {
        const userId = ctx.from.id;

        db.get('SELECT * FROM users WHERE user_id = ?', [userId], async (err, user) => {
            if (!user) return ctx.answerCbQuery('User tidak ditemukan.');

            const currentLvl = user.fishing_rod_level || 1;
            const cost = currentLvl * FISHING_ROD_UPGRADE_COST_MULTIPLIER;

            await ctx.editMessageText(
`🎣 UPGRADE ALAT PANCING

Fishing Rod saat ini: Level ${currentLvl}
Fishing Rod berikutnya: Level ${currentLvl + 1}

💰 Biaya Upgrade: ${cost.toLocaleString()} Coins

Semakin tinggi level rod, semakin besar peluang mendapatkan ikan Rare, Mythic, dan Secret saat memancing.

Apakah Anda ingin memperkuat alat pancing Anda?`,
                {
                    reply_markup: {
                        inline_keyboard: [
                            [
                                { text: '✅ Ya, Upgrade Rod!', callback_data: 'confirm_upgrade_rod' },
                                { text: '🔙 Kembali', callback_data: 'shop' }
                            ]
                        ]
                    }
                }
            );
        });
    });

    bot.action('confirm_upgrade_rod', async (ctx) => {
        const userId = ctx.from.id;

        db.get('SELECT * FROM users WHERE user_id = ?', [userId], (err, user) => {
            if (!user) return ctx.answerCbQuery('User tidak ditemukan.');

            const currentLvl = user.fishing_rod_level || 1;
            const cost = currentLvl * FISHING_ROD_UPGRADE_COST_MULTIPLIER;

            if (user.coins < cost) {
                return ctx.answerCbQuery('❌ Koin Anda tidak mencukupi untuk upgrade Fishing Rod ini!', { show_alert: true });
            }

            db.run(
                'UPDATE users SET coins = coins - ?, fishing_rod_level = COALESCE(fishing_rod_level, 1) + 1 WHERE user_id = ?',
                [cost, userId],
                (err) => {
                    if (err) {
                        console.error('Fishing Rod Upgrade Error:', err);
                        return ctx.answerCbQuery('❌ Gagal memperbarui Fishing Rod.');
                    }

                    setAchievementProgress(userId, ACHIEVEMENT_MAP.ach_rod_5, currentLvl + 1, (achievementErr) => {
                        if (achievementErr) console.error('Rod Achievement Progress Error:', achievementErr);
                    });

                    ctx.editMessageText(
`🎉 Fishing Rod berhasil di-upgrade ke Level ${currentLvl + 1}!

Peluang menarik ikan langka dari danau bawah tanah meningkat. Saatnya lempar umpan lagi!`,
                        {
                            reply_markup: {
                                inline_keyboard: [
                                    [{ text: '🎣 Pergi Memancing', callback_data: 'fishing_menu' }],
                                    [{ text: '🔙 Toko', callback_data: 'shop' }]
                                ]
                            }
                        }
                    );
                }
            );
        });
    });

    bot.action('upgrade_armor', async (ctx) => {
        const userId = ctx.from.id;

        db.get('SELECT * FROM users WHERE user_id = ?', [userId], async (err, user) => {
            if (!user) return ctx.answerCbQuery('User tidak ditemukan.');

            const currentLvl = user.armor_level || 1;
            const currentMaxHp = user.max_hp || 100;
            const cost = currentLvl * ARMOR_UPGRADE_COST_MULTIPLIER;

            await ctx.editMessageText(
`🛡️ UPGRADE ARMOR

Armor saat ini: Level ${currentLvl}
Armor berikutnya: Level ${currentLvl + 1}

❤️ Max HP: ${currentMaxHp} -> ${currentMaxHp + ARMOR_HP_BONUS_PER_LEVEL}
💰 Biaya Upgrade: ${cost.toLocaleString()} Coins

Armor yang lebih kuat membuat Anda lebih tahan saat bertarung di dungeon.

Apakah Anda ingin memperkuat Armor?`,
                {
                    reply_markup: {
                        inline_keyboard: [
                            [
                                { text: '✅ Ya, Upgrade Armor!', callback_data: 'confirm_upgrade_armor' },
                                { text: '🔙 Kembali', callback_data: 'shop' }
                            ]
                        ]
                    }
                }
            );
        });
    });

    bot.action('confirm_upgrade_armor', async (ctx) => {
        const userId = ctx.from.id;

        db.get('SELECT * FROM users WHERE user_id = ?', [userId], (err, user) => {
            if (!user) return ctx.answerCbQuery('User tidak ditemukan.');

            const currentLvl = user.armor_level || 1;
            const currentMaxHp = user.max_hp || 100;
            const cost = currentLvl * ARMOR_UPGRADE_COST_MULTIPLIER;

            if (user.coins < cost) {
                return ctx.answerCbQuery('❌ Koin Anda tidak mencukupi untuk upgrade Armor ini!', { show_alert: true });
            }

            db.run(
                `UPDATE users
                 SET coins = coins - ?,
                     armor_level = COALESCE(armor_level, 1) + 1,
                     max_hp = COALESCE(max_hp, 100) + ?,
                     hp = CASE
                         WHEN COALESCE(hp, 100) + ? > COALESCE(max_hp, 100) + ? THEN COALESCE(max_hp, 100) + ?
                         ELSE COALESCE(hp, 100) + ?
                     END
                 WHERE user_id = ?`,
                [
                    cost,
                    ARMOR_HP_BONUS_PER_LEVEL,
                    ARMOR_HP_BONUS_PER_LEVEL,
                    ARMOR_HP_BONUS_PER_LEVEL,
                    ARMOR_HP_BONUS_PER_LEVEL,
                    ARMOR_HP_BONUS_PER_LEVEL,
                    userId
                ],
                (err) => {
                    if (err) {
                        console.error('Armor Upgrade Error:', err);
                        return ctx.answerCbQuery('❌ Gagal memperbarui Armor.');
                    }

                    setAchievementProgress(userId, ACHIEVEMENT_MAP.ach_armor_5, currentLvl + 1, (achievementErr) => {
                        if (achievementErr) console.error('Armor Achievement Progress Error:', achievementErr);
                    });

                    ctx.editMessageText(
`🎉 Armor berhasil di-upgrade ke Level ${currentLvl + 1}!

❤️ Max HP meningkat: ${currentMaxHp} -> ${currentMaxHp + ARMOR_HP_BONUS_PER_LEVEL}
Tubuh Anda terasa jauh lebih siap menghadapi pukulan bos dungeon.`,
                        {
                            reply_markup: {
                                inline_keyboard: [
                                    [{ text: '⚔️ Masuk Dungeon', callback_data: 'dungeon_menu' }],
                                    [{ text: '🔙 Toko', callback_data: 'shop' }]
                                ]
                            }
                        }
                    );
                }
            );
        });
    });

    bot.action('upgrade_energy_tank', async (ctx) => {
        const userId = ctx.from.id;

        db.get('SELECT * FROM users WHERE user_id = ?', [userId], async (err, user) => {
            if (!user) return ctx.answerCbQuery('User tidak ditemukan.');

            const currentLvl = user.energy_tank_level || 1;
            const currentMaxEnergy = getMaxEnergy(user);
            const cost = currentLvl * ENERGY_TANK_UPGRADE_COST_MULTIPLIER;

            await ctx.editMessageText(
`🔋 UPGRADE ENERGY TANK

Energy Tank saat ini: Level ${currentLvl}
Energy Tank berikutnya: Level ${currentLvl + 1}

⚡ Max Energy: ${currentMaxEnergy} -> ${currentMaxEnergy + ENERGY_TANK_BONUS_PER_LEVEL}
💰 Biaya Upgrade: ${cost.toLocaleString()} Coins

Energy Tank yang lebih besar membuat Anda bisa mining, fishing, dan masuk dungeon lebih lama sebelum beristirahat.

Apakah Anda ingin memperbesar Energy Tank?`,
                {
                    reply_markup: {
                        inline_keyboard: [
                            [
                                { text: '✅ Ya, Upgrade Tank!', callback_data: 'confirm_upgrade_energy_tank' },
                                { text: '🔙 Kembali', callback_data: 'shop' }
                            ]
                        ]
                    }
                }
            );
        });
    });

    bot.action('confirm_upgrade_energy_tank', async (ctx) => {
        const userId = ctx.from.id;

        db.get('SELECT * FROM users WHERE user_id = ?', [userId], (err, user) => {
            if (!user) return ctx.answerCbQuery('User tidak ditemukan.');

            const currentLvl = user.energy_tank_level || 1;
            const currentMaxEnergy = getMaxEnergy(user);
            const cost = currentLvl * ENERGY_TANK_UPGRADE_COST_MULTIPLIER;

            if (user.coins < cost) {
                return ctx.answerCbQuery('❌ Koin Anda tidak mencukupi untuk upgrade Energy Tank ini!', { show_alert: true });
            }

            db.run(
                `UPDATE users
                 SET coins = coins - ?,
                     energy_tank_level = COALESCE(energy_tank_level, 1) + 1,
                     max_energy = COALESCE(max_energy, ?) + ?,
                     energy = CASE
                         WHEN COALESCE(energy, ?) + ? > COALESCE(max_energy, ?) + ? THEN COALESCE(max_energy, ?) + ?
                         ELSE COALESCE(energy, ?) + ?
                     END
                 WHERE user_id = ?`,
                [
                    cost,
                    BASE_MAX_ENERGY,
                    ENERGY_TANK_BONUS_PER_LEVEL,
                    BASE_MAX_ENERGY,
                    ENERGY_TANK_BONUS_PER_LEVEL,
                    BASE_MAX_ENERGY,
                    ENERGY_TANK_BONUS_PER_LEVEL,
                    BASE_MAX_ENERGY,
                    ENERGY_TANK_BONUS_PER_LEVEL,
                    BASE_MAX_ENERGY,
                    ENERGY_TANK_BONUS_PER_LEVEL,
                    userId
                ],
                (err) => {
                    if (err) {
                        console.error('Energy Tank Upgrade Error:', err);
                        return ctx.answerCbQuery('❌ Gagal memperbarui Energy Tank.');
                    }

                    setAchievementProgress(userId, ACHIEVEMENT_MAP.ach_tank_5, currentLvl + 1, (achievementErr) => {
                        if (achievementErr) console.error('Energy Tank Achievement Progress Error:', achievementErr);
                    });

                    ctx.editMessageText(
`🎉 Energy Tank berhasil di-upgrade ke Level ${currentLvl + 1}!

⚡ Max Energy meningkat: ${currentMaxEnergy} -> ${currentMaxEnergy + ENERGY_TANK_BONUS_PER_LEVEL}
Cadangan stamina Anda sekarang lebih panjang untuk aktivitas MineVerse.`,
                        {
                            reply_markup: {
                                inline_keyboard: [
                                    [{ text: '⛏️ Mulai Menambang', callback_data: 'mining' }],
                                    [{ text: '🔙 Toko', callback_data: 'shop' }]
                                ]
                            }
                        }
                    );
                }
            );
        });
    });

    // ==============================================================
    // AREA REST / PEMULIHAN ENERGI & HP
    // ==============================================================
    bot.action('rest', async (ctx) => {
        const userId = ctx.from.id;

        db.get('SELECT * FROM users WHERE user_id = ?', [userId], async (err, user) => {
            if (err || !user) return ctx.answerCbQuery('User tidak ditemukan.');

            const maxHp = user.max_hp ?? 100;
            const currentHp = user.hp ?? maxHp;
            const maxEnergy = getMaxEnergy(user);

            if (user.energy >= maxEnergy && currentHp >= maxHp) {
                return ctx.answerCbQuery('⚡ Energi dan HP Anda masih penuh!');
            }

            db.run("UPDATE users SET energy = COALESCE(max_energy, 100), hp = COALESCE(max_hp, 100), in_combat = 'none' WHERE user_id = ?", [userId], async () => {
                await ctx.editMessageText(
`😴 Anda merebahkan tubuh di camp perkemahan...
💤 Sambil meminum air segar, stamina dan kondisi tubuh Anda pulih seutuhnya!

⚡ Energi: ${maxEnergy} / ${maxEnergy}
❤️ HP: ${maxHp} / ${maxHp}`,
                    {
                        reply_markup: {
                            inline_keyboard: [
                                [{ text: '⚔️ Masuk Dungeon', callback_data: 'dungeon_menu' }],
                                [{ text: '⛏️ Kembali Menambang', callback_data: 'mining' }]
                            ]
                        }
                    }
                );
            });
        });
    });

    // ==============================================================
    // AREA PETA TAMBANG & PERPINDAHAN AREA
    // ==============================================================
    bot.action('areas', async (ctx) => {
        const userId = ctx.from.id;

        db.get('SELECT * FROM users WHERE user_id = ?', [userId], async (err, user) => {
            await ctx.editMessageText(
`🗺️ EXPLORASI DAERAH TAMBANG MINEVERSE\n\nLokasi Anda Saat Ini: 📍 ${user.mine_area}\n\nPilih zona ekskavasi yang ingin Anda tuju:`,
                {
                    reply_markup: {
                        inline_keyboard: [
                            [
                                { text: '🪨 1. Beginner Cave (Lvl 1)', callback_data: 'travel_Beginner Cave' },
                                { text: '⚙️ 2. Iron Shaft (Lvl 5)', callback_data: 'travel_Iron Shaft' }
                            ],
                            [
                                { text: '✨ 3. Gold Vein (Lvl 12)', callback_data: 'travel_Gold Vein' },
                                { text: '💎 4. Crystal Chasm (Lvl 20)', callback_data: 'travel_Crystal Chasm' }
                            ],
                            [{ text: '🔙 Menu Utama', callback_data: 'menu' }]
                        ]
                    }
                }
            );
        });
    });

    bot.action(/^travel_(.+)$/, async (ctx) => {
        const targetArea = ctx.match[1];
        const userId = ctx.from.id;

        const areaReqs = {
            'Beginner Cave': 1,
            'Iron Shaft': 5,
            'Gold Vein': 12,
            'Crystal Chasm': 20
        };

        db.get('SELECT * FROM users WHERE user_id = ?', [userId], (err, user) => {
            const requiredLvl = areaReqs[targetArea] || 1;

            if (user.level < requiredLvl) {
                return ctx.answerCbQuery(`❌ Level tidak cukup! Butuh level ${requiredLvl} untuk pergi ke ${targetArea}.`);
            }

            db.run('UPDATE users SET mine_area = ? WHERE user_id = ?', [targetArea, userId], () => {
                ctx.editMessageText(
`✈️ Melakukan perjalanan...\n📍 Anda telah sampai di zona baru: *${targetArea}*!`,
                    {
                        parse_mode: 'Markdown',
                        reply_markup: {
                            inline_keyboard: [
                                [
                                    { text: '⛏️ Mulai Nambang', callback_data: 'mining' },
                                    { text: '🗺️ Peta Area', callback_data: 'areas' }
                                ]
                            ]
                        }
                    }
                );
            });
        });
    });

    // ==============================================================
    // AREA LEADERBOARD
    // ==============================================================
    bot.action('leaderboard', async (ctx) => {
        await ctx.editMessageText(
`🏆 **PAPAN PERINGKAT MINEVERSE** 🏆

Pilih jenis leaderboard yang ingin Anda lihat:`,
            {
                parse_mode: 'Markdown',
                reply_markup: {
                    inline_keyboard: [
                        [{ text: '💰 Top Coins', callback_data: 'leaderboard_coins' }],
                        [{ text: '⭐ Top Level', callback_data: 'leaderboard_level' }],
                        [{ text: '⛏️ Top Total Mining', callback_data: 'leaderboard_mining' }],
                        [{ text: '👹 Top Dungeon Wins', callback_data: 'leaderboard_dungeon' }],
                        [{ text: '📈 Top Rich (Weekly)', callback_data: 'leaderboard_weekly' }],
                        [{ text: '🔙 Kembali ke Menu', callback_data: 'menu' }]
                    ]
                }
            }
        );
    });

    bot.action(/^leaderboard_(.+)$/, async (ctx) => {
        const type = ctx.match[1];
        let q = '';
        let params = [];
        let title = '';

        if (type === 'coins') {
            q = 'SELECT first_name, coins FROM users ORDER BY coins DESC LIMIT 10';
            title = '💰 Top 10 Pemain Terkaya (Total Coins)';
        } else if (type === 'level') {
            q = 'SELECT first_name, level FROM users ORDER BY level DESC, xp DESC LIMIT 10';
            title = '⭐ Top 10 Pemain Tertinggi (Level)';
        } else if (type === 'mining') {
            q = 'SELECT u.first_name, s.total_mining FROM stats s JOIN users u ON u.user_id = s.user_id ORDER BY s.total_mining DESC LIMIT 10';
            title = '⛏️ Top 10 Total Mining';
        } else if (type === 'dungeon') {
            q = 'SELECT u.first_name, s.total_dungeon_wins FROM stats s JOIN users u ON u.user_id = s.user_id ORDER BY s.total_dungeon_wins DESC LIMIT 10';
            title = '👹 Top 10 Dungeon Wins';
        } else if (type === 'weekly') {
            const since = Date.now() - (7 * 24 * 60 * 60 * 1000);
            q = 'SELECT u.first_name, SUM(cl.amount) as gained FROM coin_ledger cl JOIN users u ON u.user_id = cl.user_id WHERE cl.ts >= ? GROUP BY cl.user_id ORDER BY gained DESC LIMIT 10';
            params = [since];
            title = '📈 Top 10 Rich (Mingguan) - Pendapatan Koin 7 hari terakhir';
        } else {
            return ctx.answerCbQuery('Jenis leaderboard tidak valid.');
        }

        db.all(q, params, async (err, rows) => {
            if (err) {
                console.error('Leaderboard Query Error:', err);
                return ctx.answerCbQuery('❌ Gagal memuat leaderboard.');
            }

            let msg = `🏆 **${title}** \n\n`;

            if (!rows || rows.length === 0) {
                msg += '_Belum ada data untuk leaderboard ini._';
            } else {
                rows.forEach((row, index) => {
                    let medal = '▪️';
                    if (index === 0) medal = '🥇';
                    if (index === 1) medal = '🥈';
                    if (index === 2) medal = '🥉';

                    const val = row.coins ?? row.level ?? row.total_mining ?? row.total_dungeon_wins ?? row.gained ?? 0;
                    msg += `${medal} *Peringkat ${index + 1}*\n└ 👤 ${row.first_name} : ${val.toLocaleString()}\n\n`;
                });
            }

            try {
                await ctx.editMessageText(msg, {
                    parse_mode: 'Markdown',
                    reply_markup: { inline_keyboard: [[{ text: '🔙 Kembali', callback_data: 'leaderboard' }], [{ text: '🔙 Menu Utama', callback_data: 'menu' }]] }
                });
            } catch (e) {
                console.error('Edit Message Leaderboard Error:', e);
            }
        });
    });

    // ==============================================================
    // AREA DAILY CLAIM
    // ==============================================================
    bot.action('daily_claim', async (ctx) => {
        const userId = ctx.from.id;
        const now = Date.now();
        const twentyFourHours = 24 * 60 * 60 * 1000;

        db.get('SELECT last_daily, max_energy FROM users WHERE user_id = ?', [userId], async (err, row) => {
            if (err || !row) return ctx.answerCbQuery('❌ Gagal memeriksa data harian Anda.');

            const lastDaily = row.last_daily || 0;
            const timePassed = now - lastDaily;

            if (timePassed < twentyFourHours) {
                const timeLeft = twentyFourHours - timePassed;
                const hoursLeft = Math.floor(timeLeft / (1000 * 60 * 60));
                const minutesLeft = Math.floor((timeLeft % (1000 * 60 * 60)) / (1000 * 60));

                return ctx.editMessageText(
`⏳ *ANDA SUDAH KLAIM HARI INI*\n\nSilakan kembali lagi nanti untuk mengambil hadiah harian Anda.\n\n⏱️ *Sisa Waktu Tunggu:* ${hoursLeft} jam ${minutesLeft} menit lagi.`,
                    {
                        parse_mode: 'Markdown',
                        reply_markup: {
                            inline_keyboard: [[{ text: '🔙 Kembali', callback_data: 'menu' }]]
                        }
                    }
                );
            }

            db.run(
                'UPDATE users SET coins = coins + 1000, energy = COALESCE(max_energy, 100), last_daily = ? WHERE user_id = ?',
                [now, userId],
                (updateErr) => {
                    if (updateErr) {
                        console.error('Daily Claim Update Error:', updateErr);
                        return ctx.answerCbQuery('❌ Terjadi kesalahan saat memproses hadiah.');
                    }

                    db.run('UPDATE stats SET total_coin_earned = total_coin_earned + 1000 WHERE user_id = ?', [userId]);
                    // Log daily coin gain
                    logCoinChange(userId, 1000);

                    ctx.editMessageText(
`📆 *DAILY CLAIM BERHASIL!*\n\nSelamat! Anda telah melakukan absensi harian dan mendapatkan pasokan energi baru:\n💰 *+1,000 Coin*\n⚡ *Energi dipulihkan menjadi ${getMaxEnergy(row)}/${getMaxEnergy(row)}*\n\nSampai jumpa besok hari, Salam Penambang!`,
                        {
                            parse_mode: 'Markdown',
                            reply_markup: {
                                inline_keyboard: [[{ text: '🔙 Kembali', callback_data: 'menu' }]]
                            }
                        }
                    );
                }
            );
        });
    });

    // ==============================================================
    // AREA DAILY QUEST & ACHIEVEMENT
    // ==============================================================
    bot.action('quests', async (ctx) => {
        const userId = ctx.from.id;
        const today = getTodayKey();

        db.get('SELECT * FROM users WHERE user_id = ?', [userId], (userErr, user) => {
            if (userErr || !user) return ctx.answerCbQuery('User tidak ditemukan.');

            db.get('SELECT * FROM stats WHERE user_id = ?', [userId], (statsErr, stats) => {
                if (statsErr) {
                    console.error('Quest Stats Error:', statsErr);
                    return ctx.answerCbQuery('❌ Gagal memuat statistik quest.');
                }

                syncDerivedAchievements(userId, user, stats, (syncErr) => {
                    if (syncErr) {
                        console.error('Quest Sync Error:', syncErr);
                        return ctx.answerCbQuery('❌ Gagal menyinkronkan achievement.');
                    }

                    db.all(
                        'SELECT * FROM daily_quests WHERE user_id = ? AND quest_date = ?',
                        [userId, today],
                        (dailyErr, dailyRows) => {
                            if (dailyErr) {
                                console.error('Daily Quest Load Error:', dailyErr);
                                return ctx.answerCbQuery('❌ Gagal memuat daily quest.');
                            }

                            db.all(
                                'SELECT * FROM achievements WHERE user_id = ?',
                                [userId],
                                async (achievementErr, achievementRows) => {
                                    if (achievementErr) {
                                        console.error('Achievement Load Error:', achievementErr);
                                        return ctx.answerCbQuery('❌ Gagal memuat achievement.');
                                    }

                                    const dailyByKey = Object.fromEntries((dailyRows || []).map((row) => [row.quest_key, row]));
                                    const achievementByKey = Object.fromEntries((achievementRows || []).map((row) => [row.achievement_key, row]));
                                    const keyboard = [];

                                    let msg = `📜 *QUEST BOARD MINEVERSE*\n\n`;
                                    msg += `📆 *Daily Quest* (${today})\n`;
                                    msg += `_Reset otomatis mengikuti tanggal server UTC._\n\n`;

                                    DAILY_QUESTS.forEach((quest) => {
                                        const row = dailyByKey[quest.key] || {};
                                        const progress = Math.min(row.progress || 0, quest.target);
                                        const claimed = row.claimed || 0;
                                        const icon = getProgressIcon(progress, quest.target, claimed);

                                        msg += `${icon} *${quest.title}*\n`;
                                        msg += `${quest.description}\n`;
                                        msg += `Progress: ${progress}/${quest.target}\n`;
                                        msg += `Reward: ${formatReward(quest.reward)}\n\n`;

                                        if (progress >= quest.target && !claimed) {
                                            keyboard.push([{ text: `🎁 Claim Daily: ${quest.title}`, callback_data: `claim_daily_${quest.key}` }]);
                                        }
                                    });

                                    msg += `🏅 *Achievement*\n\n`;

                                    ACHIEVEMENTS.forEach((achievement) => {
                                        const row = achievementByKey[achievement.key] || {};
                                        const progress = Math.min(row.progress || 0, achievement.target);
                                        const claimed = row.claimed || 0;
                                        const icon = getProgressIcon(progress, achievement.target, claimed);

                                        msg += `${icon} *${achievement.title}*\n`;
                                        msg += `${achievement.description}\n`;
                                        msg += `Progress: ${progress}/${achievement.target}\n`;
                                        msg += `Reward: ${formatReward(achievement.reward)}\n\n`;

                                        if (progress >= achievement.target && !claimed) {
                                            keyboard.push([{ text: `🎁 Claim Achievement: ${achievement.title}`, callback_data: `claim_achievement_${achievement.key}` }]);
                                        }
                                    });

                                    keyboard.push([{ text: '🔙 Kembali ke Menu', callback_data: 'menu' }]);

                                    await ctx.editMessageText(msg, {
                                        parse_mode: 'Markdown',
                                        reply_markup: { inline_keyboard: keyboard }
                                    });
                                }
                            );
                        }
                    );
                });
            });
        });
    });

    bot.action(/^claim_daily_(.+)$/, async (ctx) => {
        const questKey = ctx.match[1];
        const quest = DAILY_QUEST_MAP[questKey];
        const userId = ctx.from.id;
        const today = getTodayKey();

        if (!quest) return ctx.answerCbQuery('❌ Daily quest tidak valid.', { show_alert: true });

        db.run(
            `UPDATE daily_quests
             SET claimed = 1
             WHERE user_id = ? AND quest_key = ? AND quest_date = ? AND claimed = 0 AND progress >= ?`,
            [userId, questKey, today, quest.target],
            function (updateErr) {
                if (updateErr) {
                    console.error('Daily Quest Claim Error:', updateErr);
                    return ctx.answerCbQuery('❌ Gagal claim daily quest.');
                }

                if (this.changes === 0) {
                    return ctx.answerCbQuery('❌ Quest belum selesai atau reward sudah diambil.', { show_alert: true });
                }

                grantReward(userId, quest.reward, async (rewardErr) => {
                    if (rewardErr) {
                        console.error('Daily Quest Reward Error:', rewardErr);
                        return ctx.answerCbQuery('❌ Reward gagal diberikan. Cek log server.', { show_alert: true });
                    }

                    await ctx.answerCbQuery('🎁 Reward daily quest berhasil diambil!');
                    await ctx.editMessageText(
`🎁 *DAILY QUEST CLAIMED!*

Quest: *${quest.title}*
Reward:
${formatReward(quest.reward)}`,
                        {
                            parse_mode: 'Markdown',
                            reply_markup: {
                                inline_keyboard: [
                                    [{ text: '📜 Lihat Quest Lagi', callback_data: 'quests' }],
                                    [{ text: '🔙 Menu Utama', callback_data: 'menu' }]
                                ]
                            }
                        }
                    );
                });
            }
        );
    });

    bot.action(/^claim_achievement_(.+)$/, async (ctx) => {
        const achievementKey = ctx.match[1];
        const achievement = ACHIEVEMENT_MAP[achievementKey];
        const userId = ctx.from.id;

        if (!achievement) return ctx.answerCbQuery('❌ Achievement tidak valid.', { show_alert: true });

        db.run(
            `UPDATE achievements
             SET claimed = 1
             WHERE user_id = ? AND achievement_key = ? AND claimed = 0 AND progress >= ?`,
            [userId, achievementKey, achievement.target],
            function (updateErr) {
                if (updateErr) {
                    console.error('Achievement Claim Error:', updateErr);
                    return ctx.answerCbQuery('❌ Gagal claim achievement.');
                }

                if (this.changes === 0) {
                    return ctx.answerCbQuery('❌ Achievement belum selesai atau reward sudah diambil.', { show_alert: true });
                }

                grantReward(userId, achievement.reward, async (rewardErr) => {
                    if (rewardErr) {
                        console.error('Achievement Reward Error:', rewardErr);
                        return ctx.answerCbQuery('❌ Reward gagal diberikan. Cek log server.', { show_alert: true });
                    }

                    await ctx.answerCbQuery('🏅 Reward achievement berhasil diambil!');
                    await ctx.editMessageText(
`🏅 *ACHIEVEMENT CLAIMED!*

Achievement: *${achievement.title}*
Reward:
${formatReward(achievement.reward)}`,
                        {
                            parse_mode: 'Markdown',
                            reply_markup: {
                                inline_keyboard: [
                                    [{ text: '📜 Lihat Quest Lagi', callback_data: 'quests' }],
                                    [{ text: '🔙 Menu Utama', callback_data: 'menu' }]
                                ]
                            }
                        }
                    );
                });
            }
        );
    });

    // ==============================================================
    // AREA COMMAND DEVELOPER / TESTING
    // ==============================================================
    bot.command('addcoin', (ctx) => {
        const userId = ctx.from.id;
        db.run('UPDATE users SET coins = coins + 10000 WHERE user_id = ?', [userId], () => {
            ctx.reply('💰 Cheat Aktif: Berhasil menyuntikkan +10,000 Coins!');
        });
    });

    bot.command('addxp', (ctx) => {
        const userId = ctx.from.id;
        db.run('UPDATE users SET xp = xp + 50 WHERE user_id = ?', [userId], () => {
            ctx.reply('✨ Cheat Aktif: Berhasil menyuntikkan +50 XP!');
        });
    });

    bot.command('addlevel', (ctx) => {
        const userId = ctx.from.id;
        db.run('UPDATE users SET level = level + 1 WHERE user_id = ?', [userId], () => {
            ctx.reply('⭐ Cheat Aktif: Berhasil menaikkan +1 Level Pemain!');
        });
    });

    bot.command('energy', (ctx) => {
        const userId = ctx.from.id;
        db.run('UPDATE users SET energy = COALESCE(max_energy, 100) WHERE user_id = ?', [userId], (err) => {
            if (err) return ctx.reply('❌ Gagal filling energi.');
            ctx.reply('⚡ Energy berhasil diisi sampai batas maksimal!');
        });
    });

    bot.command('additems', (ctx) => {
        const userId = ctx.from.id;

        db.get('SELECT user_id FROM users WHERE user_id = ?', [userId], (userErr, user) => {
            if (userErr) {
                console.error('Add Items User Check Error:', userErr);
                return ctx.reply('❌ Gagal memeriksa akun developer.');
            }
            if (!user) {
                return ctx.reply('❌ Akun belum terdaftar. Jalankan /start dulu sebelum memakai /additems.');
            }

            let pending = DEV_TEST_ITEMS.length;
            let failed = false;

            const finish = (err) => {
                if (err) {
                    failed = true;
                    console.error('Add Items Inventory Error:', err);
                }

                pending -= 1;
                if (pending > 0) return;

                if (failed) {
                    return ctx.reply('❌ Sebagian item gagal ditambahkan. Cek log server untuk detail.');
                }

                const itemLines = DEV_TEST_ITEMS
                    .map((item) => `• ${item.itemName} x${item.quantity}`)
                    .join('\n');

                return ctx.reply(
`🧪 Developer Test Items berhasil ditambahkan ke tas!

${itemLines}

Buka 🎒 Inventory untuk mengetes item.`
                );
            };

            DEV_TEST_ITEMS.forEach((item) => {
                db.get(
                    'SELECT * FROM inventory WHERE user_id = ? AND item_name = ?',
                    [userId, item.itemName],
                    (invErr, invRow) => {
                        if (invErr) return finish(invErr);

                        if (!invRow) {
                            return db.run(
                                'INSERT INTO inventory (user_id, item_name, quantity) VALUES (?, ?, ?)',
                                [userId, item.itemName, item.quantity],
                                finish
                            );
                        }

                        return db.run(
                            'UPDATE inventory SET quantity = quantity + ? WHERE id = ?',
                            [item.quantity, invRow.id],
                            finish
                        );
                    }
                );
            });
        });
    });

    // ==============================================================
    // AREA HANDLER TAMBAHAN
    // ==============================================================
    bot.action('open_crate', handleOpenCrate);
}

// ==================================================================
// AREA EXPORT MODULE
// ==================================================================
module.exports = {
    registerHandlers,
    handleOpenCrate
};
