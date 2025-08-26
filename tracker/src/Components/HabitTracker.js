import React from 'react'
import { useState, useEffect } from 'react'
import HabitItem from './HabitItem';
import './HabitTracker.css';

function HabitTracker(){
const [habits, setHabits] = useState(()=>{
const saved = localStorage.getItem("habits");
return saved ? JSON.parse(saved) : [];
});

const [input , setinput] = useState("");

useEffect(()=>{
    localStorage.setItem("habits", JSON.stringify(habits));
},[habits]);

const addHabit = ()=>{
    if(input.trim() ==="") return;
    setHabits([...habits , {name:input, done: false}]);
    setinput("");
};

const toggleHabit = (index) =>{
    const updated = [...habits];
    updated[index].done = ! updated[index].done;
    setHabits(updated);
}

 const deleteHabit = (index) => {
    const updated = habits.filter((_, i) => i !== index);
    setHabits(updated);
  };



  return (
    <div className="habit-tracker-container"> 
      <h2 className="habit-tracker-title">Habit Tarcker</h2>
       <div className="input-section">
      <input
      value={input}
      onChange={(e)=>
    setinput(e.target.value)}
    Placeholder="Add Habit"  
      />
    <button onClick={addHabit} className="add-button">Add</button>
    </div>
     <div className="habit-list">
    {habits.map((habit , index)=>(
        <HabitItem 
        key={index}
        habit={habit}
        onToggle = {()=>
            toggleHabit(index)}
            onDelete={() => deleteHabit(index)}
        />
    ))}
  </div>
    </div>
  )
}

export default HabitTracker
