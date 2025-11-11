import './App.css';
import { useState , useEffect } from 'react';

function App() {
  const [name,setname] = useState(' “Welcome, Guest!”')
  const handleclick =()=>{
    setname('Welcome, Alice!')
  }
  useEffect(()=>{
    console.log('User changed to Alice')
  },[name])
  return(
    <div class="container">
      <h2>{name}</h2>
      <button type='button' class="btn btn-primary" onClick={handleclick} >Login as Alice</button>
    </div>
  )
  

}

export default App;
