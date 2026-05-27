import { useState } from "react";
import { differenceInDays } from 'date-fns';


function ListItem({task, setTask}){

    function handleRemoveTask(index){

        setTask(tl=> tl.filter((_,i)=> i!==index))

    }

    function handleMoveUp(index){
        const updatedTaskList = [...task]
        if (index>0){
            [updatedTaskList[index-1],updatedTaskList[index]] = [updatedTaskList[index],updatedTaskList[index-1]];
            setTask(updatedTaskList)
        }

    }

    function handleMoveDown(index){
            const updatedTaskList = [...task]
            if (index< updatedTaskList.length-1){
                [updatedTaskList[index],updatedTaskList[index+1]] = [updatedTaskList[index+1],updatedTaskList[index]];
                setTask(updatedTaskList)
            }

        }

    function getSuitableColor(currentTaskDeadine){
        const datesDiff = differenceInDays(new Date(currentTaskDeadine), new Date())
        console.log(datesDiff)
        if(datesDiff<5){
            if(datesDiff>1){
                return("orange")
            }
            else{
               return("red") 
            }
        }else{
            return ("green")
        }

    }
    return(

            <ol>
                <div >
                {task.map((task,index)=>
                                                <li key={index}>
                                                    <div className="single-task-container">
                                                    <span className="task-name">{task.tname}</span>
                                                    <span className="task-deadline" style={{color: getSuitableColor(task.deadline)}}>
                                                          {task.deadline}     
                                                    </span>
                                                    <span className="button-container">
                                                        <button className="remove" onClick={()=>handleRemoveTask(index)}>Remove Task</button>
                                                        <button className="up" onClick={()=>handleMoveUp(index)}>Move Up</button>
                                                        <button className="down" onClick={()=>handleMoveDown(index)}>Move Down</button>
                                                    </span>
                                                    </div>
                                                </li>
                                                )}
                 </div>

            </ol>

    )
}

export default ListItem