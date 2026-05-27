import ListItem from "./ListItem";

function ToDoList({task,setTask}){
   
  
return(
            <ListItem task={task}
                      setTask={setTask}  
                        />
)



}
export default ToDoList