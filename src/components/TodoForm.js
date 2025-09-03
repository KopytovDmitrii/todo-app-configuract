// Компонент формы добавления задач
export default {
  name: 'TodoForm',
  
  created() {
    this.inputRef = null; // Ссылка на input элемент
    
    this.handleSubmit = () => {
      if (this.props.onAdd && this.inputRef) {
        const value = this.inputRef.value.trim();
        if (value) {
          this.props.onAdd(value);
          this.inputRef.value = ''; // Очищаем поле
        }
      }
    };

    this.setInputRef = (element) => {
      this.inputRef = element;
    };
  },

  render(props, state) {
    return {
      tag: 'div',
      props: { class: 'add-todo' },
      children: [
        {
          tag: 'input',
          props: {
            type: 'text',
            placeholder: 'Добавить задачу...'
            // Убрали value - теперь это неконтролируемый input
          },
          events: {
            mounted: this.setInputRef, // Сохраняем ссылку
            keypress: (e) => {
              if (e.key === 'Enter') {
                this.handleSubmit();
              }
            }
          }
        },
        {
          tag: 'button',
          children: ['Добавить'],
          events: {
            click: () => this.handleSubmit()
          }
        }
      ]
    };
  }
};