import { useState } from 'react'
import axios from 'axios'



function App() {
  const [username,setUsername]=useState("");
  const [password,setPassword]=useState("")

   const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      // Send POST request to backend
      const response = await axios.post("http://localhost:3000/api/login", {
        username,
        password,
      });

      console.log("Server response:", response.data);
    } catch (error) {
      console.error("Error sending data:", error);
    }
  };


  function handleUsernameChange(e)
  {
    setUsername(e.target.value);
    
    
  }
  function handlePasswordChange(e)
  {
    setPassword(e.target.value);
  }
  function showUsernamePassword()
  {
    console.log(username);
    console.log(password);
  }

  return (
    <>
     <input type='text' value={username} onChange = {handleUsernameChange}/>
     <input type = 'password' value ={password} onChange={handlePasswordChange}/>
     <button onClick={showUsernamePassword}>Show username</button>
     <button onClick ={handleSubmit}>Submit</button>
    </>
  )
}

export default App
