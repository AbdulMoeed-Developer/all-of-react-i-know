import { forwardRef } from "react"

const Input = forwardRef(function Input({isTextArea , label, ...props}, ref){
   return(
    <p>
        <label>{label}:</label>
        {isTextArea? <textarea ref={ref} className="form-control" {...props}></textarea> : <input ref={ref} className="form-control" {...props}/>}
    </p>
   )
});

export default Input