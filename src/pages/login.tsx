import { useState } from "react";
import "../App.css";
import { usernameValidation, passwordValidation } from "../services/loginValidation";
//import LoginValidation from "../services/loginValidation";


const Login = () => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = () => {
    if(usernameValidation() && passwordValidation()){
      
    }
  }
  
  // console.log("ponkidots",usernameValidation());
  // console.log("du30",passwordValidation());

  return(
    <> 
      <div className="loginParent">
        <h1>Login</h1>

        <div className="loginSubParent">
          <input 
            type="email"
            placeholder="Enter email"
            value={username} onChange={(e) => setUsername(e.target.value)}
          />
          
          <input
            type="password"
            placeholder="Enter password"
            value={password} onChange={(e) => setPassword(e.target.value)}
          />

          <button
            onClick={() => {handleLogin()}}>
              Login
          </button>

        </div>
      </div>
    </>
  );
  
}
export default Login;
