import React, { useState } from "react";
import axios from 'axios'
const Signup = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
  });
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const  handleSubmit = async(e) => {
    e.preventDefault();
    try {
      await axios.post("http://localhost:3000/save",formData)
      alert("Data Saved") 
    } catch (error) {
      console.log(error);
      alert("Error saving Data") 
    }

  };

  return (
    <div>
      <h2>Sign-Up</h2>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          name="name"
          placeholder="Enter your name"
          value={formData.name}
          onChange={handleChange}
        />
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


export default Signup;
