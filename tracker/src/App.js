import './App.css';
import Darkmode from './Components/Darkmode';
import HabitTracker from './Components/HabitTracker';
import Todoitem from './Components/Todoitem';
function App() {
  return (
    <div className="App">
      <h1>Habit Tracker && To-do app</h1>
       <Darkmode/>
      <HabitTracker/>
     <Todoitem/>
    </div>
  );
}

export default App;
