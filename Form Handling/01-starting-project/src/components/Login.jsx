import React, { useState, useRef } from 'react';

export default function Login() {
 const [emailIsInvalid, setEmailIsInvalid] = useState(false)

  const email = useRef('');
  const password = useRef('');


  function handleSubmit(event) {
    event.preventDefault();
    console.log('Form submitted');
    console.log('Email:', email.current.value);
    console.log('Password:', password.current.value);

    const enteredEmail = email.current.value;
    const isInvalid = enteredEmail.includes('@')
    if (!isInvalid){
      setEmailIsInvalid(true);
      return;
    }
    console.log("Sending an HTTP request.......")
    setEmailIsInvalid(false);

    // email.current.value = ''; this way of updating is not recomended cz it updates the DOM
    event.target.reset(); // this is better way of doing reset
  }

  return  (
    <form onSubmit={handleSubmit}>
      <h2>Login</h2>

      <div className="control-row">
        <div className="control no-margin">
          <label htmlFor="email">Email</label>
          <input 
            id="email" 
            name="email" 
            ref={email}
          />  
          <div className="control-error">
            {emailIsInvalid && <p>Please enter a valid Email!</p>}
          </div>
        </div>

        <div className="control no-margin">
          <label htmlFor="password">Password</label>
          <input 
            id="password" 
            type="password" 
            name="password" 
            ref={password}
          />
        </div>
      </div>

      <p className="form-actions">
        <button className="button button-flat">Reset</button>
        <button className="button">Login</button>
      </p>
    </form>
  );
}
