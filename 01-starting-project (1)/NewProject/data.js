const reactConcepts = {
    state: {
      title: "State",
      description: "State is a built-in object used to store component-specific data that may change over time.",
      code: `
  import { useState } from 'react';
  
  function Counter() {
    const [count, setCount] = useState(0);
    return <button onClick={() => setCount(count + 1)}>Clicked {count} times</button>;
  }`
    },
    props: {
      title: "Props",
      description: "Props (short for properties) are used to pass data from parent to child components.",
      code: `
  function Welcome(props) {
    return <h1>Hello, {props.name}!</h1>;
  }
  
  <Welcome name="Alice" />`
    },
    useEffect: {
      title: "useEffect",
      description: "useEffect allows you to perform side effects like fetching data or manipulating the DOM.",
      code: `
  import { useEffect } from 'react';
  
  useEffect(() => {
    console.log("Component mounted");
  }, []);`
    },
    ref: {
      title: "useRef",
      description: "useRef provides a way to reference DOM elements or persist values across renders.",
      code: `
  import { useRef } from 'react';
  
  function InputFocus() {
    const inputRef = useRef();
  
    const focusInput = () => {
      inputRef.current.focus();
    };
  
    return (
      <>
        <input ref={inputRef} />
        <button onClick={focusInput}>Focus Input</button>
      </>
    );
  }`
    },
    context: {
      title: "Context API",
      description: "Context provides a way to pass data through the component tree without props drilling.",
      code: `
  const ThemeContext = React.createContext("light");
  
  function App() {
    return (
      <ThemeContext.Provider value="dark">
        <Toolbar />
      </ThemeContext.Provider>
    );
  }`
    }
  };
  
  export default reactConcepts;