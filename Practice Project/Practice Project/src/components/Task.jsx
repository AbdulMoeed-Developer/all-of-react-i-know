import NewTask from './NewTask'

export default function Task({tasks, onAdd, onDelete}){
    return(
        <div>
            <NewTask onAdd={onAdd}/>
            {tasks.length === 0 && (
               <p className=''>This project has no tasks.</p>
             )}
             {tasks.length > 0 && 
               <ul className='p-4 mt-8 rounded-md bg-stone-100'>
                {tasks.map((tasks)=><li className='flex justify-between my-4' key={tasks.id}>
                    <span  key={tasks.id}>{tasks.text}</span>
                    <button onClick={()=>onDelete(tasks.id)} className='text-stone-700 hover:text-red-500'>Clear</button>
                    </li>)}
                </ul>}
         <ul>
            
         </ul>
        </div>
    )
}