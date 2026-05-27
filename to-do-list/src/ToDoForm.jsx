function ToDoForm({setTask, taskName, setTaskName, isDeadline, setIsDeadline, taskDeadline, setTaskDeadline}){

   function handleAddTask(){

        const newTask = {tname: taskName, deadline: taskDeadline}

            setTask(t=>[...t,newTask]);
            setTaskName("")
            setTaskDeadline("No Deadline")
            setIsDeadline(true)


    }

    function handleTaskChange(e){
        setTaskName(e.target.value)
        
    }



    function handleIsDeadlineChange(e){
        setIsDeadline(e.target.checked)

    }

    function handleDeadlineChange(e){
        setTaskDeadline(e.target.value)
        
    }


    return(
          <div className="to-do-form">   
            <input type="text" placeholder="type your task here" value={taskName} onChange={handleTaskChange}/>
                <div><input className="deadline-checkbox" type="checkbox" disabled={taskName==""} checked={isDeadline} onChange={handleIsDeadlineChange}/>click here to set a deadline</div>
                <input type="date" disabled={isDeadline===false} value ={taskDeadline}onChange={handleDeadlineChange}/>
                <button onClick={handleAddTask} disabled={taskName==""} >Add Task</button>
        </div>

    )
}


export default ToDoForm 