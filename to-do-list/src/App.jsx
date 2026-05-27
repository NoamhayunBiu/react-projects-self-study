import ToDoList from "./ToDoList";
import ToDoForm from "./ToDoForm";
import Title from "./Title";
import SortButton from "./SortButton";
import { useState } from "react"

function App() {
  
    const [task, setTask] = useState([]);
    const [taskName, setTaskName] = useState("");
    const [isDeadline, setIsDeadline] = useState(true)
    const [taskDeadline, setTaskDeadline] = useState("No Deadline"); 
    

  return (
   <div className="main-container"> 
    <Title/>
    <SortButton task={task}
                setTask={setTask}/>
                
    <ToDoList task={task}
              setTask={setTask}
              />
    <ToDoForm setTask={setTask}
              taskName={taskName}
              setTaskName={setTaskName}
              isDeadline={isDeadline}
              setIsDeadline={setIsDeadline}
              taskDeadline={taskDeadline}
              setTaskDeadline={setTaskDeadline}/>
    
    </div> 
  )
}

export default App
