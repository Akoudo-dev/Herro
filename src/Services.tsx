import  { useState } from 'react';
import Header from './components/Header';
import TabContent from './components/TabContent';


const Services = () => {
  
   const [activeTab, setActiveTab] = useState('ai-companion');

  return (
    <div className=" bg-white flex flex-col ">
      <Header activeTab={activeTab} setActiveTab={setActiveTab} />
      <TabContent activeTab={activeTab} />
      
    </div>
  );
  
}

export default Services
