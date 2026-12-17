const express = require('express');
const cors = require('cors');
require('dotenv').config();

const pool = require('./db');
const tasksRouter = require('./routes/tasks');
console.log('Наш роутер:', tasksRouter.stack.map(route => ({
    path: route.route?.path,
    methods: route.route?.methods
})));


const app = express();

app.use(cors());
app.use(express.json());
app.use('/tasks', tasksRouter);

// Проверяем подключение к PostgreSQL
app.get('/test-db', async (req, res) => {
    try {
        const result = await pool.query('SELECT NOW()');
        res.json({
            message: 'Подключение к PostgreSQL успешно!',
            time: result.rows[0].now
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({
            message: 'Ошибка подключения к базе данных'
        });
    }
});

// Главная страница
app.get('/', (req, res) => {
    res.send('Task Manager API работает!');
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`Сервер запущен на порту ${PORT}`);
});