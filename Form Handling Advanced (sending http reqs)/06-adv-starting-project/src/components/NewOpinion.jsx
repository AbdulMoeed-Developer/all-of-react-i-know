import { useActionState, use} from "react";
import { OpinionsContext } from "../store/opinions-context";
import Submit from "./Submit";

export function NewOpinion() {
  const {addOpinion} = use(OpinionsContext)


  async function handleSubmit(prevState, formData){
    const title = formData.get('title')
    const userName = formData.get('userName')
    const body = formData.get('body')
    const error = [];

    if(title.trim().length < 5){
       error.push('Please enter a title of atleast 5 charachters!')
    }
    if(!userName.trim()){
      error.push("Please enter your name!")
    }
    if(body.trim().length < 10 || body.trim().length > 300){
      error.push("Opinion must be between 10 and 300 charachters long!")
    }

    if(error.length > 0){
      return {
        error,
        enteredValues : {
          title,
          userName,
          body
        }
      }
    }
    await addOpinion({title , body, userName})
    return {error : null}
  }

const [formState, formAction] = useActionState(handleSubmit, {error : null})

  return (
    <div id="new-opinion">
      <h2>Share your opinion!</h2>
      <form action={formAction}>
        <div className="control-row">
          <p className="control">
            <label htmlFor="userName">Your Name</label>
            <input defaultValue={formState.enteredValues?.userName} type="text" id="userName" name="userName" />
          </p>

          <p className="control">
            <label htmlFor="title">Title</label>
            <input defaultValue={formState.enteredValues?.title} type="text" id="title" name="title" />
          </p>
        </div>
        <p className="control">
          <label htmlFor="body">Your Opinion</label>
          <textarea defaultValue={formState.enteredValues?.body} id="body" name="body" rows={5}></textarea>
        </p>
      <ul>
        {formState.error && 
        formState.error.map((err , index)=>
          <li key={index}>{err}</li>
        )}
      </ul>
      <Submit />
      </form>
    </div>
  );
}
