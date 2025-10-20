const express = require('express');
const path = require('path');

const app = express();
const PORT = 3000;

// Налаштування для статичних файлів (CSS)
app.use('/', express.static(path.join(__dirname, '')));

// Головна сторінка (Grid Layout)
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'index.html'));
});

// Запуск сервера
app.listen(PORT, () => {
    console.log(`✅ Сервер запущено на http://localhost:${PORT}`);
    console.log('\n📄 Доступні версії:');
    console.log(`   Grid Layout: http://localhost:${PORT}/`);
});