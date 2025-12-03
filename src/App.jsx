import { useState } from "react";
import Content from "./Content";
import Response from "./Reponse";
import axios from "axios";
import ai from './assets/ai.png';
import './App.css'; // Import the CSS

const App = () => {
  const [show, setShow] = useState(false);
  const [id, setId] = useState(0);
  const [resource, setsrc] = useState([{
    quiz: '',
    response: ''
  }]);

  const apicall = async (message) => {
    const api = await axios.post(`http://localhost:8080/ollama/api/${message}`);
    const res = api.data;
    setShow(true);
    setsrc(prev => [...prev, { quiz: message, response: res }]);
    setId(prev => prev + 1);
    console.log(res);
    console.log("ID  =>>>", id);
  }

  let mapping = resource.map((e, index) => (
    <Response key={index} unique={index} output={e.response} quiz={e.quiz} />
  ));

  return (
    <div className="app-wrapper">
      {/* Blurry Background Image */}
      <div className="background-blur" style={{ backgroundImage: `url(${ai})` }}></div>
      
      <div className="app-container">
        <Content mthd={apicall} />
        <div className="content-area">
          {!show && (
            <div id="default" className="default-message">
              What can I help you with?
            </div>
          )}
          {show && (
            <div className="responses-container">
              {mapping}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default App;
