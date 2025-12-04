import { useState } from "react";
import  './Content.css'
const Content=({mthd})=>{

const [inp,setInp]=useState();

const search=()=>{
    mthd(inp);
}
    return(

        <>
        <div id="topdiv">
  
    <center>    
           <h1>OWN AI🚀</h1>
</center>
  
        <div id="maindiv">
            <header>
                
                <input type="text"  placeholder="search here" onChange={(e)=>setInp(e.target.value)}/>
            
            <button onClick={search}>search</button></header>
            {/* <h3>{inp}</h3> */}
        </div>
        </div>
        </>
    )
}
export default Content;