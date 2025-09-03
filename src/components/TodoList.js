// Компонент списка задач
export default {
  name: 'TodoList',

  render(props) {
    const { todos, onToggle, onDelete } = props;
    
    // Отладочная информация
    console.log('TodoList render, todos:', todos);
    
    return {
      tag: 'div',
      props: { class: 'todos' },
      children: [
        // Сообщение о пустом списке
        {
          if: 'todos.length === 0',
          tag: 'p',
          props: { class: 'empty' },
          children: ['Нет задач']
        },
        // Список задач через v-for (без конфликтующего v-if)
        {
          for: 'todo in todos',
          template: {
            component: 'TodoItem',
            props: {
              todo: '{{todo}}',
              onToggle: onToggle,
              onDelete: onDelete
            }
          },
          key: '{{todo.id}}'
        }
      ]
    };
  }
};