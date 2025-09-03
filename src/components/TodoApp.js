export default {
  name: 'TodoApp',
  
  state() {
    return {
      todos: [],
      filter: 'all'
    };
  },

  created() {
    // Методы для работы с задачами
    this.addTodo = (text) => {
      this.state.todos.push({
        id: Date.now(),
        text: text,
        completed: false
      });
    };

    this.toggleTodo = (id) => {
      const todo = this.state.todos.find(t => t.id === id);
      if (todo) {
        todo.completed = !todo.completed;
      }
    };

    this.deleteTodo = (id) => {
      this.state.todos = this.state.todos.filter(t => t.id !== id);
    };

    this.setFilter = (filter) => {
      this.state.filter = filter;
    };
  },

  computed: {
    filteredTodos() {
      if (this.state.filter === 'active') {
        return this.state.todos.filter(t => !t.completed);
      }
      if (this.state.filter === 'completed') {
        return this.state.todos.filter(t => t.completed);
      }
      return this.state.todos;
    },

    stats() {
      const total = this.state.todos.length;
      const completed = this.state.todos.filter(t => t.completed).length;
      const active = total - completed;
      return { total, completed, active };
    }
  },

  render(props, state, computed) {
    return {
      tag: 'div',
      props: { class: 'todo-app' },
      children: [
        // Заголовок
        {
          tag: 'h1',
          children: ['📝 TODO List']
        },

        // Форма добавления
        {
          component: 'TodoForm',
          props: {
            onAdd: this.addTodo
          }
        },

        // Фильтры
        {
          component: 'TodoFilters',
          props: {
            filter: state.filter,
            stats: computed.stats,
            onFilterChange: this.setFilter
          }
        },

        // Список задач
        {
          component: 'TodoList',
          props: {
            todos: computed.filteredTodos,
            onToggle: this.toggleTodo,
            onDelete: this.deleteTodo
          }
        }
      ]
    };
  }
};