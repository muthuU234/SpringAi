import { useState } from "react";
import Content from "./Content";
import Response from "./Reponse";
import axios from "axios";
import ai from './assets/ai.png';
import './App.css'; // Import the CSS

const App = () => {
  const [show, setShow] = useState(false);
  const [id, setId] = useState(0);
  const [resource, setsrc] = useState([]);
  const[load,setLoad]=useState(false);

  const apicall = async (message) => {
    
    const api = await axios.post(`http://localhost:8080/ollama/api/${message}`);
    const res = api.data;
    setLoad(true);
    setsrc(prev => [...prev, {  message,  res }]);
    setId(prev => prev + 1);
    console.log(res);
    console.log("ID  =>>>", id);
  }

  let mapping = resource.map((e, index) => (
    <Response key={index} unique={index} output={e.res} quiz={e.message} />
  ));

  return (
    <div className="app-wrapper">
      {/* Blurry Background Image */}
      <div className="background-blur" style={{ backgroundImage: `url(${ai})` }}></div>
      
      <div className="app-container">
        <Content mthd={apicall} load={load} setLoading={setLoad} setshow={setShow}/>
        <div className="content-area">
      {!show ? (
        <div id="default" className="default-message">
          What can I help you with? 🤔💡
        </div>
      ) : load ? (
        <div className="responses-container">
          {mapping}
        </div>
      ) : (

              <div className="loading-container">
      <div className="loading-circle"></div>
      <div className="loading-text">Loading AI thoughts...</div>
    </div>    
          )
        }
          </div>
      </div>
    </div>
  )
}

export default App;
