import './TodoItem.css';

function TodoItem(props) {
  return (
    <div className="todo-item">
      <input
        type="checkbox"
        checked={props.completed}
        onChange={() => props.onToggle(props.id)}
      />
      <span className={props.completed ? 'completed' : ''}>
        {props.text}
      </span>
      <button 
        className="delete-btn"
        onClick={() => props.onDelete(props.id)}
      >
        Supprimer
      </button>
    </div>
  );
}

export default TodoItem;