import React from 'react'
import { useState } from 'react'
import axios from 'axios'


const SendEnquiry = () => {
  const [enquiry,setEnquiry] =useState({name : '',mobile : '',email : '',message : ''})

  const changeData = (e)=>{
    setEnquiry({...enquiry ,[e.target.name] : e.target.value})

  }

  const submitHandler =(e)=>{
    e.preventDefault()
    console.log(enquiry)

    axios.post(`http://localhost:3000/enquiries`,enquiry)
    .then(()=>{
      alert(`alert sent`)
      setEnquiry({name : '',mobile : '',email : '',message : ''})

    })
    .catch((e)=>{
      console.log(e)

    })


  }

  const {name,email,mobile,message} =enquiry








  return (
        <form onSubmit={submitHandler}>

        <input type='text' name='name' value={name} onChange={changeData} placeholder='Enter Name' className='form-control mb-3'/>
        <p id='nameError'></p>

        <input type='text' name='mobile' value={mobile} onChange={changeData} placeholder='Mobile Number' className='form-control mb-3'/>
        <p id='mobileError'></p>

        <input type='email' name='email' value={email} onChange={changeData}  placeholder='Email Address' className='form-control mb-3'/>
        <p id='emailError'></p>
        <textarea name='message' value={message} onChange={changeData}  className='form-control mb-3' placeholder='Message'></textarea>

        <input type='submit' className='btn btn-success'/>
    </form>  
  )
}

export default SendEnquiry