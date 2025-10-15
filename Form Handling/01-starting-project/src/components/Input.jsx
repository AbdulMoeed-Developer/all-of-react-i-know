export default function Input({label, id, error, ...props}){
    return (
        <div className="control no-margin">
          <label htmlFor={id}>{label}</label>
          <input 
            id={id}  
            {...props}
          />  
          {/* //onChange gives us an event object that in case of this is recieved by anonymous function and it finally passes it to handleInputChange function */}
          <div className="control-error">
            {error && <p>{error}</p>}
          </div>
        </div>
    )
}