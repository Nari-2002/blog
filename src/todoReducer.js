export const initialstate={
    todos:[]
}

export function todoReducer(state,action){
    if(action.type=="add"){
        return {todos:[...state.todos,action.payload]}
    }
}