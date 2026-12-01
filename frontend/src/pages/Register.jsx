import {Link, useNavigate} from "react-router-dom";
import { useState } from "react";
import axios from "axios";

const Register = () => {
  const [inputs,setInputs]=useState({
    username:"",
    email:"",
    password:"",
    image:"https://commons.wikimedia.org/wiki/File:Sample_User_Icon.png"
  });
  const [error, setError]=useState(null);

  const navigate=useNavigate();

  const handleChange=(e)=>{
    setInputs(prev=>({...prev, [e.target.name]:e.target.value}))
  }

  const handleSubmit=async(e)=>{
    e.preventDefault();
    try {
      await axios.post("api/auth/register",inputs);
      navigate("/login");
    } catch (err) {
      setError(err.response.data);
    }
  }

  return (
    <div className='auth'>
      <h1>Register</h1>
      <form>
        <input required type='text' placeholder='Username' name="username" onChange={handleChange}/>
        <input required type='email' placeholder='Email' name="email" onChange={handleChange}/>
        <input required type='password' placeholder='Password' name="password" onChange={handleChange}/>
        <button onClick={handleSubmit}>Register</button>
        {error&&<p>{error}</p>}
        <span>Do have an account? <Link to="/login">Login</Link></span>
      </form>
    </div>
  )
}

export default Register