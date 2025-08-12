import React, { useContext } from "react";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { loginData } from "../../App";


const AdminLogin =()=>{

    const [details,setDetails] =useState({email : '',password: ''})

    const [login,setLogin] =useContext(loginData)

    const navigate =useNavigate()

    const changeData =(e)=>{

        setDetails({...details,[e.target.name] :e.target.value})
        console.log(details)
        
    }

    const submitHandler =(e)=>{
        e.preventDefault();
        console.log(details)

        const {email,password} = details 

        if(email ==='admin@fz.com' && password ==='admin') {
            setLogin(true)
            
            navigate('/dashboard')
        }

        else 
        {
            alert(`Invalid Credentials`)
        }

        

    }




    return (


        <div className="container p-5" style={{height:'80vh'}}>
            <div className ='col-lg-6 shadow p-5 mx-auto '>
                <h1 className="text-center mb-4 " style={{color:'green'}}>Admin Login</h1>

                <form onSubmit={submitHandler}>

                    <input type='email' onChange={changeData} name='email' className="form-control mb-3" placeholder="Email Address" />
                     <input type='password' name='password' onChange={changeData} className="form-control mb-3" placeholder="Password" />
                     <input type="submit" className=" form-control btn btn-primary"/>
                </form>




            </div>
            
        </div>


    )
}


export default AdminLogin ;