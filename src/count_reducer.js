export const initialstate={count:0}
export function countReducer(state,action){
    if(action.type=="inc"){
        console.log(action.payload)
        return {count:state.count+1}

    }
    if(action.type=="dec"){
        return {count:state.count-1}
    }
    if(action.type=="res"){
        return {count:0}
    }
}
