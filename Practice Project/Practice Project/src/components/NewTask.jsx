import { useState } from "react"

export default function NewProject({onAdd}){
    const [enteredTask, setEnteredTask] = useState('');
    function handleChange(event){
        setEnteredTask(event.target.value)
    }
    function handleClick(){
        if(enteredTask.trim() === ''){
            return;
        }
        onAdd(enteredTask);
        setEnteredTask('');
    }
    return(
        <div className="flex items-center gap-4">
            <input onChange={handleChange} value={enteredTask} type="text" name="" className="form-control" id="" />
            <button className="btn btn-outline-success" onClick={handleClick}>ADD</button>
        </div>
    )
}