import { useState } from 'react';
import TabButton from './TabButton';
import data from '../data.js';

export default function TabContent(){
    const [activeTab, setActiveTab] = useState('state');
  function handleClick(tab) {
    setActiveTab(tab);
  }

  // let tabContent;
  const tabContent = (
    <div className="card m-4 text-right">
      <div className="card-body">
        <h5 className="card-title display-5">{data[activeTab].title}</h5>
        <p className="card-text h5 fw-light">{data[activeTab].description}</p>
        <h6 className="card-subtitle mt-2 text-muted">Code:</h6>
        <pre><code>{data[activeTab].code}</code></pre>
      </div>
    </div>
  );
  return (
    <>
      <h1 className='text-center fw-bold display-3'>Important Concepts</h1>
      <div className="row">
      <div className="col-3">
        <div className="m-4">
        <TabButton onSelect={()=>handleClick("state")} isActive={activeTab === 'state'} text={"State"}/>
        <TabButton onSelect={()=>handleClick("props")} isActive={activeTab === 'props'} text={"Props"}/>
        <TabButton onSelect={()=>handleClick("useEffect")} isActive={activeTab === 'useEffect'} text={"UseEffect"}/>
        <TabButton onSelect={()=>handleClick("ref")} isActive={activeTab === 'ref'} text={"Ref"}/>
        </div>
      </div>
      <div className="col-9">
            {tabContent}
      </div>
      </div>
    </>
)
}