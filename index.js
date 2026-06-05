// ==================================================================
// AREA KONFIGURASI ENV
// ==================================================================
require('dotenv').config();

// ==================================================================
// AREA IMPORT BOT & HANDLER
// ==================================================================
const { Telegraf } = require('telegraf');
const crateHandler = require('./crateHandler');

// ==================================================================
// AREA INISIALISASI BOT
// ==================================================================
const bot = new Telegraf(process.env.BOT_TOKEN || '');

crateHandler.registerHandlers(bot);

// ==================================================================
// AREA MENJALANKAN BOT
// ==================================================================
bot.launch().then(() => {
    console.log('🤖 MineVerse Bot: Berhasil aktif 100% tanpa fitur WebApp!');
});

// ==================================================================
// AREA SHUTDOWN HANDLER
// ==================================================================
process.once('SIGINT', () => bot.stop('SIGINT'));
process.once('SIGTERM', () => bot.stop('SIGTERM'));
