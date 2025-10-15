import { useState } from "react";
import NewProject from "./components/NewProject";
import NoProjectSelected from "./components/NoProjectSelected";
import ProjectsSidebar from "./components/ProjectsSidebar";
import ProjectDetail from "./components/ProjectDetails";


function App() {
  const [isNewProjectVisible, setIsNewProjectVisible] = useState(false); // Tracks visibility of NewProject
  const [projectsState, setProjectsState] = useState({
    projectId: undefined,
    projects: [],
    tasks: []
  });

  function handleAddTask(text){
    setProjectsState((prevState) => {
      const taskId = Math.random(); // Generate unique project ID
      const newTask = {
        text: text,
        projectId:prevState.projectId,
        id: taskId,
      };
      return {
        ...prevState,
        tasks:[newTask, ...prevState.tasks]
      };
    });
  }
  function handleDeleteTask(id){ 
    setProjectsState((prevState) => ({
    ...prevState,
    tasks: prevState.tasks.filter((task) => task.id !== id),
  }));}

  const [selectedProject, setSelectedProject] = useState(null); // Tracks the selected project

  // Handle project selection from sidebar
  function handleProjectSelect(projectId) {
    const project = projectsState.projects.find((p) => p.id === projectId);
    setSelectedProject(project); // Set the selected project
    setIsNewProjectVisible(false); // Hide the NewProject form
  }

  // Handle adding a new project
  function handleAddProject(projectData) {
    setProjectsState((prevState) => {
      const projectId = Math.random(); // Generate unique project ID
      const newProject = {
        ...projectData,
        id: projectId,
      };
      return {
        ...prevState,
        projects: [...prevState.projects, newProject],
      };
    });
    setIsNewProjectVisible(false); // Close the NewProject form after adding
  }

  // Handle delete project
  function handleDeleteProject(projectId) {
    setProjectsState((prevState) => ({
      ...prevState,
      projects: prevState.projects.filter((project) => project.id !== projectId),
    }));
    setSelectedProject(null)
  }

  // Handle "Add Project" button click
  function clickHandler() {
    setIsNewProjectVisible(true); // Show the NewProject form
    setSelectedProject(null); // Clear selected project
  }

  return (
    <main className="h-screen my-8 flex gap-8">
      {/* Sidebar for project list */}
      <ProjectsSidebar
        onSelectProject={handleProjectSelect}
        projects={projectsState.projects}
        btnClick={clickHandler}
        selectedProject={projectsState.selectedProject}
      />

      {/* Conditionally render the main section based on state */}
      {isNewProjectVisible ? (
        <NewProject onSave={handleAddProject} onCancel={() => setIsNewProjectVisible(false)} />
      ) : selectedProject ? (
        <ProjectDetail project={selectedProject} onDelete={handleDeleteProject} onAddTask={handleAddTask} onDeleteTask={handleDeleteTask} tasks={projectsState.tasks}/>
      ) : (
        <NoProjectSelected btnClick={clickHandler} />
      )}
    </main>
  );
}

export default App;

// function App() {
//    const [isVisible , setIsVisible] = useState(false);
//    const [projectsState , setProjectsState] = useState({
//     projectId : undefined,
//     projects: []
//    });
//    const [selectedProject, setSelectedProject] = useState('');
//    function handleProjectSelect(projectId) {
//     const project = projectsState.projects.find((p) => p.id === projectId);
//     setSelectedProject(project);
//     setIsVisible(false)
//   }
  

//    function handleAddProject(projectData) {
//     setProjectsState((prevState) => {
//       const projectId = Math.random();
//       const newProject = {
//         ...projectData,
//         id: projectId,
//       };
//       return {
//         ...prevState,
//         projects: [...prevState.projects, newProject],
//       };
//     });
//   }
  

//    function clickHandler(){
//     setIsVisible(true)
//    }

//   return (
//     <main className="h-screen my-8 flex gap-8">
//       {/* <h1 className="my-8 text-center text-5xl font-bold">Hello World</h1> */}
//       <ProjectsSidebar onSelectProject={handleProjectSelect} projects={projectsState.projects} btnClick={clickHandler}/>
//       {isVisible? <NewProject onSave={handleAddProject}/> : <NoProjectSelected btnClick={clickHandler}/>}
//       {selectedProject === ''? '' : <ProjectDetail project={selectedProject} /> }
//     </main>
//   );
// }

