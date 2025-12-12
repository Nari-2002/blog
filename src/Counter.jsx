import React, { useReducer } from 'react'
import { countReducer, initialstate } from './count_reducer'

function Counter() {
    const [state,dispatch]=useReducer(countReducer,initialstate)
  return (
    <div>
        <h1>{state.count}</h1>
        <button onClick={()=>dispatch({type:"inc",payload:1})}>+</button>
    </div>
  )
}

export default Counter