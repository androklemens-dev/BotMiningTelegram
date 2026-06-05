const { Markup } = require('telegraf');

// ==================================================================
// AREA KEYBOARD MENU UTAMA
// ==================================================================
function mainMenu() {
    return Markup.inlineKeyboard([
        // AREA MINING
        [
            Markup.button.callback('⛏️ Mining', 'mining')
        ],

        // AREA DUNGEON & FISHING
        [
            Markup.button.callback('⚔️ Dungeon', 'dungeon_menu'),
            Markup.button.callback('🌊 Fishing', 'fishing_menu')
        ],

        // AREA PROFILE & INVENTORY
        [
            Markup.button.callback('👤 Profile', 'profile'),
            Markup.button.callback('🎒 Inventory', 'inventory')
        ],

        // AREA SHOP & PETA
        [
            Markup.button.callback('🏪 Shop', 'shop'),
            Markup.button.callback('🗺️ Area', 'areas')
        ],

        // AREA RANKING & REST
        [
            Markup.button.callback('🏆 Leaderboard', 'leaderboard'),
            Markup.button.callback('😴 Rest', 'rest')
        ],

        // AREA DAILY CLAIM
        [
            Markup.button.callback('📆 Daily Claim', 'daily_claim'),
            Markup.button.callback('📜 Quest', 'quests')
        ]
    ]);
}

// ==================================================================
// AREA EXPORT KEYBOARD
// ==================================================================
module.exports = mainMenu;
