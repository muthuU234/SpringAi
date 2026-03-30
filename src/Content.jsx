import { useState } from "react";
import  './Content.css'
const Content=({mthd,setLoading,setshow})=>{

const [inp,setInp]=useState();

const search=()=>{
    // var value=document.getElementById("inp").value;
    // document.getElementById("inp").textContent="";
    // console.log("This is DOM VALUE -> ",value);
    
    
    if(inp!=""&&inp!=" "){
            setInp("");
            mthd(inp);
            setshow(true)
            setLoading(false);
    }else{
        alert("Enter Prompt to Search ")
    }
}
    return(

        <>
        <div id="topdiv">
  
    <center>    
           <h1>OWN AI🚀</h1>
</center>
  
        <div id="maindiv">
            <header>
                
                <input type="text" value={inp} placeholder="search here" onChange={(e)=>setInp(e.target.value)}/>
            
            <button onClick={search}>search</button></header>
            {/* <h3>{inp}</h3> */}
        </div>
        </div>
        </>
    )
}
export default Content;