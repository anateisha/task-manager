import { useEffect, useState } from 'react';
import './App.css';

const API_URL = 'http://localhost:3000/tasks';

function App() {
    const [tasks, setTasks] = useState([]);
    const [title, setTitle] = useState('');
    const [description, setDescription] = useState('');
    const [error, setError] = useState('');

    async function fetchTasks() {
        try {
            const response = await fetch(API_URL);

            if (!response.ok) {
                throw new Error('Не удалось получить задачи');
            }

            const data = await response.json();
            setTasks(data);
        } catch (error) {
            setError('Не удалось подключиться к серверу');
        }
    }

    useEffect(() => {
        fetchTasks();
    }, []);
    async function addTask(event) {
        event.preventDefault();

        if (!title.trim()) {
            setError('Введите название задачи');
            return;
        }

        try {
            const response = await fetch(API_URL, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({
                    title,
                    description
                })
            });

            if (!response.ok) {
                throw new Error('Ошибка создания задачи');
            }

            setTitle('');
            setDescription('');
            setError('');
            fetchTasks();
        } catch (error) {
            setError(error.message);
        }
    }

    async function changeStatus(id, status) {
        try {
            const response = await fetch(`${API_URL}/${id}`, {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({ status })
            });

            if (!response.ok) {
                throw new Error('Ошибка изменения статуса');
            }

            fetchTasks();
        } catch (error) {
            setError(error.message);
        }
    }
    async function deleteTask(id) {
        try {
            const response = await fetch(`${API_URL}/${id}`, {
                method: 'DELETE'
            });

            if (!response.ok) {
                throw new Error('Ошибка удаления задачи');
            }

            fetchTasks();
        } catch (error) {
            setError(error.message);
        }
    }

    return (
        <div className="app">
            <header>
                <h1>Task Manager</h1>
                <p>Твои задачи — под контролем</p>
            </header>

            <main>
                <section className="task-form">
                    <h2>Новая задача</h2>

                    <form onSubmit={addTask}>
                        <input
                            type="text"
                            placeholder="Название задачи"
                            value={title}
                            onChange={(event) => setTitle(event.target.value)}
                        />

                        <textarea
                            placeholder="Описание задачи"
                            value={description}
                            onChange={(event) => setDescription(event.target.value)}
                        />

                        <button type="submit">
                            Добавить задачу
                        </button>
                    </form>
                </section>
                <section className="task-list">
                    <h2>Мои задачи</h2>

                    {error && <p className="error">{error}</p>}

                    {tasks.length === 0 ? (
                        <p>Пока задач нет. Добавь первую!</p>
                    ) : (
                        tasks.map((task) => (
                            <div className="task" key={task.id}>
                                <div>
                                    <h3>{task.title}</h3>
                                    <p>{task.description}</p>
                                </div>

                                <select
                                    value={task.status}
                                    onChange={(event) =>
                                        changeStatus(task.id, event.target.value)
                                    }
                                >
                                    <option value="new">Новая</option>
                                    <option value="in_progress">В процессе</option>
                                    <option value="done">Выполнена</option>
                                </select>

                                <button
                                    className="delete-button"
                                    onClick={() => deleteTask(task.id)}
                                >
                                    Удалить
                                </button>
                            </div>
                        ))
                    )}
                </section>
            </main>
        </div>
    );
}

export default App;