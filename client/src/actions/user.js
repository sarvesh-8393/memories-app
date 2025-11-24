import * as api from '../api';

export const addUser=(data)=>async(dispatch)=>{
    try{
        console.log(data);

       const { data: recivedData }=await api.SignUP(data);
         const action={type:'AUTH',payload:recivedData}
        dispatch(action);
        return recivedData;

        
}catch(error){
    console.log(error);
}
}

export const logUser=(data)=>async(dispatch)=>{
    try{
        console.log(data);

         const { data: recivedData }=await api.SignIN(data);
         const action={type:'AUTH',payload:recivedData}
        dispatch(action);
        return recivedData;

        
}catch(error){
    console.log(error);
}
}