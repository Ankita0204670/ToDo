import { useRef, useState } from "react";

export default function InputSection({ onAdd }) {
  const [task, setTask] = useState("");
  const [date, setDate] = useState("");
  const dateRef = useRef(null);

  const openCalendar = () => {
    dateRef.current?.showPicker();
  };

  const handleAdd = () => {
    if (!task.trim() || !date) return;
    onAdd(task, date);
    setTask("");
    setDate("");
  };

  return (
    <div className="input-section todo-row">
      <input
        type="text"
        placeholder="Add ToDo here"
        className="task"
        value={task}
        onChange={(e) => setTask(e.target.value)}
      />

      <div className="date-input-wrapper">
        <input
          ref={dateRef}
          type="date"
          className="date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
        />

        <span className="calendar-icon" onClick={openCalendar}></span>
      </div>

      <div className="action">
        <button type="button" className="add-btn" onClick={handleAdd}>
          Add
        </button>
      </div>
    </div>
  );
}