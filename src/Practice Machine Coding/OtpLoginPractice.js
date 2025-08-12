import React, { useRef, useState } from 'react'

const OtpLoginPractice = () => {

    const [otp,setOtp] =useState(["","","",""])

    const inputs =useRef([]);


    const changeHandler =(e,index)=>{
        const value =e.target.value


         if (!/^\d?$/.test(value)) return;

        const newOtp=[...otp]
        newOtp[index] =value

        setOtp(newOtp);

        

       

        if(value && index <otp.length -1) {
            inputs.current[index+1].focus();
        }


    }

    const handleKeyDown =(e,index)=>{

        if(e.key==="Backspace" && !otp[index] &&index >0) {
            inputs.current[index-1].focus();
        }


    }

    const handleSubmit =()=>{

        alert(`You entered: ${otp.join("")}`)
        setOtp(["","","",""])
        inputs.current[0].focus();
    }



  return (
    <div >

        <h2 style={{textAlign:'center'}}>Enter OTP</h2>

        <div style={{display:'flex',gap:'10px',justifyContent:'center',alignItems:'center',marginTop:'50px'}} >

        {

            otp.map((value,index)=>(
                <input
                 key={index}
                 value={value}
                 ref={(el)=>(inputs.current[index]=el)}
                 onChange={(e)=>changeHandler(e,index)}
                 onKeyDown={(e)=> handleKeyDown(e,index)}
                 maxLength={1}
                 style={{width:'50px',height:'40px', textAlign:'center',fontSize:'30px'}}
                 
                 
                />


            ))
        }
    
        
        <button onClick={handleSubmit} className='btn btn-primary' >Submit</button>
        </div>
    </div>
  )
}

export default OtpLoginPractice