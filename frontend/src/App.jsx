import { useEffect, useState } from 'react';
import './App.css';

function App() {
    const [tasks, setTasks] = useState([]);
    const [title, setTitle] = useState('');
    const [description, setDescription] = useState('');

    const API_URL = 'http://localhost:3000/tasks';

    const loadTasks = async () => {
        try {
            const response = await fetch(API_URL);
            const data = await response.json();
            setTasks(data);
        } catch (error) {
            console.error('Ошибка загрузки задач:', error);
        }
    };

    useEffect(() => {
        loadTasks();
    }, []);
    const addTask = async (e) => {
        e.preventDefault();

        if (!title.trim()) {
            alert('Введите название задачи');
            return;
        }

        try {
            const response = await fetch(API_URL, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ title, description })
            });

            if (!response.ok) {
                throw new Error('Не удалось добавить задачу');
            }

            setTitle('');
            setDescription('');
            loadTasks();
        } catch (error) {
            alert(error.message);
        }
    };

    const changeStatus = async (id, status) => {
        try {
            const response = await fetch(`${API_URL}/${id}`, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ status })
            });

            if (!response.ok) {
                throw new Error('Не удалось изменить статус');
            }

            loadTasks();
        } catch (error) {
            alert(error.message);
        }
    };
    const deleteTask = async (id) => {
        if (!window.confirm('Удалить эту задачу?')) return;

        try {
            const response = await fetch(`${API_URL}/${id}`, {
                method: 'DELETE'
            });

            if (!response.ok) {
                throw new Error('Не удалось удалить задачу');
            }

            loadTasks();
        } catch (error) {
            alert(error.message);
        }
    };

    return (
        <div className="app">
            <h1>Task Manager</h1>
            <p>Управление задачами</p>

            <form onSubmit={addTask} className="task-form">
                <input
                    type="text"
                    placeholder="Название задачи"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                />

                <textarea
                    placeholder="Описание задачи"
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                />

                <button type="submit">Добавить задачу</button>
            </form>

            <h2>Список задач</h2>

            <div className="table-container">
                <table>
                    <thead>
                        <tr>
                            <th>ID</th>
                            <th>Название</th>
                            <th>Описание</th>
                            <th>Статус</th>
                            <th>Действия</th>
                        </tr>
                    </thead>
                    <tbody>
                        {tasks.length === 0 ? (
                            <tr>
                                <td colSpan="5">Задач пока нет</td>
                            </tr>
                        ) : (
                            tasks.map((task) => (
                                <tr key={task.id}>
                                    <td>{task.id}</td>
                                    <td>{task.title}</td>
                                    <td>{task.description}</td>
                                    <td>
                                        <select
                                            value={task.status}
                                            onChange={(e) =>
                                                changeStatus(task.id, e.target.value)
                                            }
                                        >
                                            <option value="new">Новая</option>
                                            <option value="in_progress">В процессе</option>
                                            <option value="done">Выполнена</option>
                                        </select>
                                    </td>
                                    <td>
                                        <button
                                            type="button"
                                            onClick={() => deleteTask(task.id)}
                                        >
                                            Удалить
                                        </button>
                                    </td>
                                </tr>
                            ))
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
}

export default App;