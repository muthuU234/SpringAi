import axios from "axios";
import { useState } from "react";
import './App.css'
import ai from './assets/ai.png'

const App=()=>{

  const[show,setIsshow]=useState(false);
  const[message,setPrompt]=useState('');
  const [res,setRes]=useState('');

  const submit=async()=>{
    try{
      const api=await axios.post(`http://localhost:8080/ollama/api/${message}`);
      const response=await api.data;
      setRes(response);
      console.log(response);
      setIsshow(true);
    }catch(err){
      console.log(err);
    }
  }

  return(
    <>
<div id="imageBox">
  <img src={ai} alt="AI Visual" />
</div>
    <div id="maindiv">
<center><h2><b>Clone Ai</b></h2></center>

    <div id="txtarea">
      <h3>What do you want??</h3>
      <textarea type="text" placeholder="type here..." onChange={(e)=>setPrompt(e.target.value)} /> 
      <span><button onClick={submit}>send</button></span>


    </div>

   { show&& <div id="response">
      <h5>
      {res}
      </h5>
    </div>
}    
</div>
    </>
  );
}
export default App;