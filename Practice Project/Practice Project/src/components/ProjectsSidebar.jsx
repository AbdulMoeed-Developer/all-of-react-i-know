export default function ProjectsSidebar({btnClick, projects, onSelectProject}){
    return (
        <aside className="h-screen w-1/3 px-3 py-16 bg-stone-900 text-stone-50 md:w-72 rounded-r-xl">
        <h1 className="mb-8 font-bold uppercase md:text-xl text-stone-200">Projects</h1>
        <button className="btn btn-secondary btn-lg" onClick={btnClick}>+ Add Project</button>
        <ul className="mt-8 space-y-4">
        {/* Dynamically display all the projects */}
        {projects.length > 0 ? (
          projects.map((project) => (
            <li
              onClick={()=> onSelectProject(project.id)}
              key={project.id}
              className="p-4 rounded-lg bg-stone-800 hover:bg-stone-700 transition"
            >
              <h2 className="font-semibold">{project.title}</h2>
              {/* <p className="text-sm text-stone-400">{project.description}</p> */}
              <p className="text-xs text-stone-500">
                Due: {new Date(project.dueDate).toLocaleDateString()}
              </p>
            </li>
          ))
        ) : (
          <li className="text-stone-400">No projects found.</li>
        )}
      </ul>
        </aside>
    )
}