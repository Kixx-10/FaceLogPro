import { createContext, useEffect, useReducer } from "react"
const UserContext=createContext();
const AuthenticationRuducer=(state,action)=>{
switch(action.type){
    case 'LOGIN':
    localStorage.setItem("user",JSON.stringify(action.payload))
    return {user:action.payload};
    case 'LOGOUT':
    localStorage.removeItem("user")    
    return{user:null};
    default:return state
}
}
const UserContextProvider=({children})=>{
let [state,dispatch]=useReducer(AuthenticationRuducer,{
user:null
})
//IF WE REFRESH ,PAGE NO NEED TO RERENDER
useEffect(() => {
    try {
        const storedUser = localStorage.getItem("user");

        if (storedUser) {
            const user = JSON.parse(storedUser);
            dispatch({ type: 'LOGIN', payload: user });
        } else {
            dispatch({ type: 'LOGOUT' });
        }
    } catch (error) {
        console.log({error:error.message})
        localStorage.removeItem("user");
        dispatch({ type: 'LOGOUT' });
    }
}, []);
return(
    <UserContext.Provider value={{...state,dispatch}}>
        {children}
    </UserContext.Provider>
)
}

export{UserContext,UserContextProvider}