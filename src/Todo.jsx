import React, { useReducer } from 'react'
import { todoReducer } from './todoReducer'
import { useState } from 'react'
import { initialstate } from './todoReducer'

function Todo() {
    const [inp,setinp]=useState('')
    const [state,dispatch]=useReducer(todoReducer,initialstate)
  return (
    <div>
        <input type='text' onChange={(e)=>setinp(e.target.value)}></input>
        <button onClick={()=>dispatch({type:"add",payload:inp})}>add</button>
        {
            state.todos.map((i)=>(
                <li>{i}</li>
            ))
        }
    </div>
  )
}

export default Todo