import { useState } from "react";
import  './Content.css'
const Content=({mthd})=>{

const [inp,setInp]=useState();

const search=()=>{
    mthd(inp);
}
    return(

        <>
        <div id="maindiv">
            <header>
                    <h1>Welcome to Copilot</h1>
                <input type="text"  placeholder="search here" onChange={(e)=>setInp(e.target.value)}/>
            
            <button onClick={search}>search</button></header>
            {/* <h3>{inp}</h3> */}
        </div>
        
        </>
    )
}
export default Content;