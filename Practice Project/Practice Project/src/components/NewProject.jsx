import { useRef } from "react"
import Input from "./Input"
import Modal from "./Modal";
export default function NewProject({onSave, onCancel}){
    const modal = useRef();

    const title = useRef();
    const description = useRef();
    const dueDate = useRef();

    const handleSave = () => {
      const enteredTitle = title.current.value;
      const enteredDescription = description.current.value;
      const enteredDueDate = dueDate.current.value;

      if(
        enteredTitle.trim() === ''||
        enteredDescription.trim() === ''||
        enteredDueDate.trim() ===''
      ){
        modal.current.open();
        return;
      }

      onSave({
        title: enteredTitle,
        description: enteredDescription,
        dueDate: enteredDueDate
      })

      // const projectData = {
      //   title: title.current.value ,
      //   description: description.current.value ,
      //   dueDate: dueDate.current.value ,
      // };
      // onSave(projectData);
    }

    return(
      <>
      <Modal ref={modal}>
        <h2>Invalid Input</h2>
        <p>Oops ... looks like you forgot to enter a value.</p>
        <p>Please make sure you provide a valid value for every input field.</p>
      </Modal>
        <div className="w-[35rem] mt-16">
          <menu className="flex items-center justify-end gap-4 my-4">
            <button onClick={handleSave} className="btn btn-outline-success mr-2">Save</button>
            <button className="btn btn-outline-warning" onClick={onCancel}>Cancel</button>
          </menu>
          <div>
            <Input label="Title" ref={title} />
            <Input label="Description" ref={description} isTextArea />
            <Input type="date" label="Due Date" ref={dueDate} />
          </div>
        </div>
        </>
    )
}