import { useState } from 'react'
import './App.css'

function App(){
  const [plan,setPlan]=useState(' ');
  const [price,setPrice]=useState(' ');
  const [status,setStatus]=useState();
  const handleUpgrade=()=>{
    if(plan==' '){
      setPlan('Basic');
      setPrice(199);
      setStatus('Active');
    }
    else if(plan=='Basic'){
      setPlan('Standard');
      setPrice(499);
    }
    else if(plan=='Standard'){
      setPlan('Premium');
      setPrice(699);
    }
  };
  const handleDowngrade=()=>{
    if(plan=='Premium'){
      setPlan('Standard');
      setPrice(499);
    }else if(plan=='Standard'){
      setPlan('Basic');
      setPrice(199);
    }else if(plan=='Basic'){
      setPlan(' ');
      setPrice(' ');
    }
  };
  const handlePause=()=>{
    setStatus('Paused');
  }
  const handleResume=()=>{
    setStatus('Active');
  };
  return(
    <div className='dashboard-wrapper'>
      <div className='dashboard'>
        <h1>Netflix Subscription Dashboard</h1>
        <h2>currentplan:{plan}</h2>
        <h2>price:{price}</h2>
        <h2>status:{status}</h2>
      </div>
      <div className='messages'>
      {status=='Active' && <h3>Enjoy the subscription</h3>}
      {status=='Paused' && <h3>Your subscription is paused</h3>}
      {plan==='Premium' && <h3>premium quality video</h3>}
      </div>
      <div className='buttons'>
        <button onClick={handleUpgrade} disabled={plan==='Premium'}>upgrade</button>
        <button onClick={handleDowngrade} disabled={plan===' '}>downgrade</button>
        <button onClick={handlePause}>Pause subscription</button>
        <button onClick={handleResume}>Resume subscription</button>
      </div>
    </div>
  );
}
export default App