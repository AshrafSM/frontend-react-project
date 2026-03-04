import axios from 'axios'
import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'

export default function AdminLogin() 
{

   const navigate = useNavigate()

    const [formdata,setFormdata] = useState({
      username:"",
      password:""
    })

    function handleChange(e)
    {
       //console.log(e.target.value)
       const {name,value} =  e.target
       setFormdata({...formdata,[name]:value})                
    }

    const handleSubmit = async (e) => 
   {
      e.preventDefault()
      try
      {
         const response = await axios.post("http://localhost:1235/adminapi/login",formdata)
          if(response.status==200)
          {
             //alert("Login Valid")
             sessionStorage.setItem("isAdmin", true)
             navigate("/admin/home")
          }
          else{
            alert("Login Fail")
          }
      }
      catch(err)
      {
         alert(err.response.data)
      }
    }
    


  return (
    <div>
        <h2>Admin Login</h2>
        <form onSubmit={handleSubmit}>
            <label>UserName</label>
            <input type="text" name='username' onChange={handleChange} required/>
            <br/>
            <label>Password</label>
            <input type="password" name='password' onChange={handleChange} required/>
            <br/>
            <input type="submit" value="Login"/>


        </form>


    </div>
  )
}