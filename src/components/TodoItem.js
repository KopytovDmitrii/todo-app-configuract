// Компонент одной задачи
export default {
  name: 'TodoItem',

  render(props) {
    const { todo, onToggle, onDelete } = props;
    
    return {
      tag: 'div',
      props: { 
        class: `todo-item ${todo.completed ? 'completed' : ''}`,
        key: todo.id
      },
      children: [
        {
          tag: 'input',
          props: {
            type: 'checkbox',
            checked: todo.completed
          },
          events: {
            change: () => onToggle(todo.id)
          }
        },
        {
          tag: 'span',
          props: { class: 'todo-text' },
          children: [todo.text]
        },
        {
          tag: 'button',
          props: { class: 'delete-btn' },
          children: ['✕'],
          events: {
            click: () => onDelete(todo.id)
          }
        }
      ]
    };
  }
};