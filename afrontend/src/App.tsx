import { useEffect, useState } from 'react';
import './App.css';
import DisplayDecider from "./components/DisplayDecider.tsx";
import {SubmitContent} from "./Services/api.ts";
import FormInput from "./inputParts/FormInput.tsx";

function App() {
    const [content, setContent] = useState("");
    const [message, setMessage] = useState('Connecting....');

    // const testMe = async () => {
    //     try {
    //         const result = await SubmitContent(content);
    //         setMessage(result);
    //     } catch (error) {
    //         console.error(error);
    //         setMessage('I am not working');
    //     }
    // };

    // return(
    //     <div>
    //         <FormInput
    //                 value={content}
    //                 onChange={setContent}
    //             />
    //             <button onClick={testMe}>
    //                 Click after filling in input
    //             </button>
    //             <h1>{message}</h1>
    //     </div>
    // );


  useEffect(() => {
    fetch('/api/theTest'
  ).then(response => response.text()).then(data => setMessage(data)).catch(() => setMessage('Backend connection failed.'))
  }, [])
  return (
      <div>
        <h1> Terminal Commands For Files </h1>
        <DisplayDecider></DisplayDecider>
      </div>
  )
}

export default App
