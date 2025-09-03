// Компонент фильтров
export default {
  name: 'TodoFilters',

  render(props) {
    const { filter, stats, onFilterChange } = props;
    
    return {
      tag: 'div',
      props: { class: 'filters' },
      children: [
        {
          tag: 'button',
          props: { class: filter === 'all' ? 'active' : '' },
          children: [`Все (${stats.total})`],
          events: { 
            click: () => onFilterChange('all') 
          }
        },
        {
          tag: 'button',
          props: { class: filter === 'active' ? 'active' : '' },
          children: [`Активные (${stats.active})`],
          events: { 
            click: () => onFilterChange('active') 
          }
        },
        {
          tag: 'button',
          props: { class: filter === 'completed' ? 'active' : '' },
          children: [`Выполненные (${stats.completed})`],
          events: { 
            click: () => onFilterChange('completed') 
          }
        }
      ]
    };
  }
};