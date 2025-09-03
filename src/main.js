// Импорт фреймворка из локальной папки (временно для тестирования)
import { JSFramework } from 'https://cdn.jsdelivr.net/gh/KopytovDmitrii/configuract@stable/dist/js-framework.es.js';

// Импорт компонентов
import TodoApp from './components/TodoApp.js';
import TodoForm from './components/TodoForm.js';
import TodoFilters from './components/TodoFilters.js';
import TodoList from './components/TodoList.js';
import TodoItem from './components/TodoItem.js';

// Инициализация фреймворка
const framework = new JSFramework();

// Регистрация всех компонентов
framework.registerComponent(TodoApp);
framework.registerComponent(TodoForm);
framework.registerComponent(TodoFilters);
framework.registerComponent(TodoList);
framework.registerComponent(TodoItem);

// Функция инициализации приложения
function initApp() {
  const container = document.getElementById('app');
  if (!container) {
    console.error('Контейнер #app не найден');
    return;
  }

  const appConfig = { component: 'TodoApp' };
  framework.render(appConfig, container);
}



// Запуск приложения
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initApp);
} else {
  initApp();
}