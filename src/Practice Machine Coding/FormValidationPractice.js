import axios from "axios";
import React, { useState } from "react";


const FormValidationPractice =()=>{

    const [data,setData] = useState({name:'',number :'', email : '', message :''})
    const [errors,setErrors] =useState({name:'',number :'', email : '', message :''})




    const HandleChange= (e)=>{
        setData({...data, [e.target.name] : e.target.value})

        


    }

    const submitHandler =(e)=>{
        e.preventDefault();

        let isValid =true;

        let validationErrors ={name:'',number :'', email : '', message :''}

        if(!data.name) {
            validationErrors.name ='Name is required'
            isValid =false 

        }

        if(!data.number || ! /^\d+$/.test(data.number)) {
            validationErrors.number ='Enter a valid number'
            isValid =false 

        }

        if(!data.email || ! /\S+@\S+\.\S+/.test(data.email)) {
            validationErrors.email ="Enter a valid email";
            isValid =false 
        }

        setErrors(validationErrors);

        
    

       if(isValid) {

       

        axios.post(`http://localhost:3000/enquiries`,data)
        .then(()=>{

            alert(`Success`)

            setData({name:'',number :'', email : '', message :''})


        })

        .catch((err)=>{

            console.log(err)
        })


    }


    



    }




    

    


    return(

        <div className="container p-5">

            <h1 className="mb-5">User Input Form</h1>

            <form onSubmit={submitHandler} >
                <input type ='text' name ='name' value={data.name} placeholder="Enter Name" onChange={HandleChange} className="form-control mb-4" />
                 {errors.name && <p className="text-danger">{errors.name}</p>}
                <input type ='text' name ='number' value={data.number} placeholder="Enter Number" onChange={HandleChange} className="form-control mb-4" />
                {errors.number && <p className="text-danger">{errors.number}</p>}
                <input type ='email' name ='email' value={data.email} placeholder="Enter Email ID" onChange={HandleChange} className="form-control mb-4" />
                {errors.email && <p className="text-danger">{errors.email}</p>}
                
                <textarea placeholder="Message" name ='message' value={data.message} onChange={HandleChange} className="form-control mb-2 ">
               

                </textarea>
                <button type="submit" className="btn btn-primary mb-3">Submit </button>




            </form>




        </div>


    )
}


export default FormValidationPractice;