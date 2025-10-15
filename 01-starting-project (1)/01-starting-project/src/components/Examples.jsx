import { useState } from "react";
import TabButton from "./TabButton"
import { EXAMPLES } from "../data";
import Section from "./Section";
import Tabs from "./Tabs";

export default function Examples(){
    const [selectedTopic , setSelectedTopic] = useState('')

  function handleSelect(selectedButton){
    setSelectedTopic(selectedButton)
  }

let tabContent = <h3>Please Select a Topic</h3>
if (selectedTopic){
  tabContent = (
    <div id='tab-content'>
    <h3>{EXAMPLES[selectedTopic].title}</h3>
    <p>{EXAMPLES[selectedTopic].description}</p>
    <pre>
      <code>
        {EXAMPLES[selectedTopic].code}
      </code>
    </pre>
  </div>
  )
}



    return(
        <Section id='examples' title="Examples">
          <Tabs
          buttonsContainer="menu"
          // for built in components you use "menu" however for custom components we use {something} bcs if we write built in component in {} it will look for a value for this variable (it will be treated as a variable)
          buttons={<>
            <TabButton isSelected={selectedTopic === 'components'} onClick={()=> handleSelect('components') }>Components</TabButton>
            <TabButton isSelected={selectedTopic === 'jsx'} onClick={()=> handleSelect('jsx') }>JSX</TabButton>
            <TabButton isSelected={selectedTopic === 'props'} onClick={()=> handleSelect('props') }>Props</TabButton>
            <TabButton isSelected={selectedTopic === 'state'} onClick={()=> handleSelect('state') }>State</TabButton>
            </>}>
            {tabContent}
          </Tabs>
        <menu>
          
        </menu>
      </Section>
    )
}