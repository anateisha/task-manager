const express = require('express');
const router = express.Router();
const pool = require('../db');

// 1. Получить все задачи
router.get('/', async (req, res) => {
    console.log('ЗАПРОС GET /tasks ПОЛУЧЕН');
    
    try {
        const result = await pool.query(
            'SELECT * FROM tasks ORDER BY created_at DESC'
        );

        res.json(result.rows);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Ошибка получения задач' });
    }
});

// 2. Создать новую задачу
router.post('/', async (req, res) => {
    try {
        const { title, description } = req.body;

        if (!title || !title.trim()) {
            return res.status(400).json({
                message: 'Название задачи обязательно'
            });
        }

        const result = await pool.query(
            'INSERT INTO tasks (title, description) VALUES ($1, $2) RETURNING *',
            [title.trim(), description || '']
        );

        res.status(201).json(result.rows[0]);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Ошибка создания задачи' });
    }
});

// 3. Изменить статус задачи
router.put('/:id', async (req, res) => {
    try {
        const { id } = req.params;
        const { status } = req.body;

        const allowedStatuses = ['new', 'in_progress', 'done'];

        if (!allowedStatuses.includes(status)) {
            return res.status(400).json({
                message: 'Недопустимый статус'
            });
        }

        const result = await pool.query(
            'UPDATE tasks SET status = $1 WHERE id = $2 RETURNING *',
            [status, id]
        );

        if (result.rows.length === 0) {
            return res.status(404).json({
                message: 'Задача не найдена'
            });
        }

        res.json(result.rows[0]);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Ошибка изменения задачи' });
    }
});

// 4. Удалить задачу
router.delete('/:id', async (req, res) => {
    try {
        const { id } = req.params;

        const result = await pool.query(
            'DELETE FROM tasks WHERE id = $1 RETURNING *',
            [id]
        );

        if (result.rows.length === 0) {
            return res.status(404).json({
                message: 'Задача не найдена'
            });
        }

        res.json({ message: 'Задача удалена' });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Ошибка удаления задачи' });
    }
});

module.exports = router;