import React from 'react'

function HabitItem({habit , onToggle,  onDelete}){


  return (
    <div>
      <input  
      type= "checkbox"
      checked={habit.done}
      onChange={onToggle}
      />

      <span style={{ textDecoration: habit.done ? "line-through" : "none"}} >
      {habit.name}
      </span>
       <button onClick={onDelete} className="delete-button">✕</button>
    </div>
  );
}

export default HabitItem
