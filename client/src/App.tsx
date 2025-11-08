
import { useEffect, useState } from 'react';
import './App.css'



 function App() {


  const [Data,setData]=useState()
  useEffect(()=>{
    fetch("http://localhost:4000/api/message").then((res)=>res.json()).then((data)=>setData(data.message))
  },[])
  return (
    <div>
        <h1>Hope it makes sense</h1>


        <h3>Data:{Data}</h3>


    </div>
  )
}

export default App
