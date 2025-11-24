import * as api from '../api';

export  const getPosts=()=>async(dispatch)=>{
    try{
        const {data}=await api.fetchPosts();

    const action={type:'FETCH_ALL',payload:data}
        dispatch(action);
    }catch(error){
        console.log(error.message);
    }

} 
export const getPostBySearch=(searchQuery)=>async(dispatch)=>{
    try{
        const {data}=await api.fetchPostsBySearch(searchQuery);
        console.log("inside fetchsearch",data);
        const action={type:'FETCH_ALL',payload:data}
         dispatch(action);
   }catch(error){
       console.log(error);
   }
}
export const getPostById=(id)=>async(dispatch)=>{
    try{
        const {data}=await api.getPostById(id);
        console.log("inside fetchid")

        const action={type:'FETCH_ONE',payload:data}
        dispatch(action);
        return data;
    }catch(error){
        console.log(error);
    }
}
export const createPost=(post)=>async(dispatch)=>{
    try{
        const {data}=await api.createPost(post);

        dispatch({type:'CREATE',payload:data})
    }catch(error){
        console.log(error.message);
    }
}
export const updatePost=(id,post)=>async(dispatch)=>{
    try{
        const {data}=await api.updatePostAPI(id,post);
         dispatch({type:'UPDATE',payload:data})
         return data.message;
    }catch(error){
        console.log(error.message);
    }
}

export const LikePost=(id)=>async(dispatch)=>{
    try{
        console.log("caling like")
        const {data}=await api.Likepost(id);
         dispatch({type:'LIKE',payload:data})
         return data.message;
    }catch(error){
        console.log(error.message);
    }
}

export const deletePost=(id)=>async(dispatch)=>{
    try{
        const res= await api.deletePost(id);
        console.log(res);
        dispatch({type:'DELETE',payload:id})
    }catch(error){
        console.log(error.message);
    }
}
