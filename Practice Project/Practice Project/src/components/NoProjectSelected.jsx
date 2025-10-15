import noProjectImg from '../assets/no-projects.png';
import NewProject from './NewProject';

export default function NoProjectSelected({btnClick}){
    return(
        <div className='mt-24 text-center w-2/3'>
            <img src={noProjectImg} className='w-16 h16 object-contain mx-auto' alt="" />
            <h2 className='text-xl font-bold text-stone-500 my-4'>No Project Selected</h2>
            <p className='text-stone-400 mb-4'>Select a project or get started with a new one</p>
            <p>
                <button className='btn btn-sm btn-secondary' onClick={btnClick}>Create new project</button>
            </p>
        </div>
    )
}