import React, { useState } from "react";
import axios from 'axios'
import { useNavigate } from "react-router-dom";
const Login = () => {
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });
  const navigate=useNavigate()
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const  handleSubmit = async(e) => {
    e.preventDefault();
    console.log("Form Data:", formData);
    try {
      await axios.post("http://localhost:3000/login",formData)
      alert("Login Successfully") 
      navigate("/show")
    } catch (error) {
      console.log(error);
      alert("Error saving Data") 
    }

  };

  return (
    <div>
      <h2>Login Here</h2>
      <form onSubmit={handleSubmit}>
        <input
          type="email"
          name="email"
          placeholder="Enter your email"
          value={formData.email}
          onChange={handleChange}
        />
        <input
          type="password"
          name="password"
          placeholder="Enter your password"
          value={formData.password}
          onChange={handleChange}
        />
        <button type="submit">
          Submit
        </button>
      </form>
    </div>
  );
};


export default Login;
