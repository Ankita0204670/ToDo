export default function TodoItem(props) {
  return (
    <div className="todo-row">
      <div className="task">{props.task}</div>
      <div className="date">{props.date}</div>

      <div className="action">
        <button
          type="button"
          className="delete-btn"
          onClick={() => props.onDelete(props.id)}
        >
          Delete
        </button>
      </div>
    </div>
  );
}