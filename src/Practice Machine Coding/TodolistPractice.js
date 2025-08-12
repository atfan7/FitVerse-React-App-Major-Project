import React, { useState } from 'react'

const TodolistPractice = () => {

    const [inputValue,setInputValue] =useState('');
    const [todos,setTodos] =useState([])

    const changeHandler =(e)=>{
        setInputValue(e.target.value)
    }

    const submitHandler =(e)=>{
        e.preventDefault()

        if(inputValue.trim()==='') return;

        setTodos([...todos,inputValue])
        setInputValue('');



    }

    const deleteHandler =  (deleteIndex)=>{

        const newtodoList = todos.filter((todos,currentIndex)=>{

            return currentIndex !== deleteIndex
        })

        setTodos(newtodoList)


    }


    


  return (
    <div className='container p-5' style={{textAlign:'center'}}>

        <h1>Todo List Practice</h1>

        <form onSubmit={submitHandler}>

        <input style={{marginBottom :'20px', marginInlineEnd:'20px'}}name ='input' value={inputValue} placeholder='Enter the item' onChange={changeHandler} />
        <button className='btn btn-primary' type='submit'>Submit</button>

        </form>

        {

        
            todos.map((t,index)=>(
                

            <li key={index} >
                
                 {t}


                <button style={{marginLeft :'20px',backgroundColor:'red',color:'white', marginBottom:'20px'} } onClick={()=>deleteHandler(index)}>Delete</button>

            </li>
                
             ))

        }
        

    </div>
  )
}

export default TodolistPractice