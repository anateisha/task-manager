import psycopg2
import csv
from pathlib import Path
from dotenv import load_dotenv
import os
# Загружаем настройки из backend/.env
project_path = Path(__file__).parent.parent
env_path = project_path / 'backend' / '.env'

load_dotenv(env_path)

# Подключаемся к PostgreSQL
connection = psycopg2.connect(
    host=os.getenv('DB_HOST'),
    port=os.getenv('DB_PORT'),
    database=os.getenv('DB_NAME'),
    user=os.getenv('DB_USER'),
    password=os.getenv('DB_PASSWORD')
) 
# Получаем задачи из базы данных
cursor = connection.cursor()

cursor.execute(
    'SELECT id, title, description, status, created_at FROM tasks ORDER BY created_at DESC'
)

tasks = cursor.fetchall()
# Сохраняем задачи в CSV
csv_path = project_path / 'tasks_export.csv'

with open(csv_path, 'w', newline='', encoding='utf-8-sig') as file:
    writer = csv.writer(file)

    writer.writerow([
        'ID',
        'Название',
        'Описание',
        'Статус',
        'Дата создания'
    ])

    writer.writerows(tasks)

print(f'Экспорт завершён! Файл сохранён: {csv_path}')
# Закрываем соединение с базой данных
cursor.close()
connection.close()

print('Соединение с PostgreSQL закрыто.')