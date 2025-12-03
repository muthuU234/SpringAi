import { useEffect, useState } from 'react';
import './Response.css'
const Response=({unique, output="Default",quiz="not defined"})=>{
    const [fade, setFade] = useState(false);

  useEffect(() => {
    if (output) {
      setFade(true);
      const timer = setTimeout(() => setFade(false), 1000);
      return () => clearTimeout(timer);
    }
  }, [output]);
    return (
        <>
        
        <div key={unique} className={`response-container ${fade ? 'fade-in' : ''}`}>
              <center>
                <h6>{quiz}</h6>
            <h1>{output}</h1>
        </center>
        </div>
      
        </>
    );
}
export default Response;