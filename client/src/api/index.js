import axios from "axios";

const url = "http://localhost:5000";

// ✅ Create an axios instance
const API = axios.create({
  baseURL: url,
});


API.interceptors.request.use((req) => {
  const user = JSON.parse(localStorage.getItem("profile"));
  if (user?.token) {
    req.headers.Authorization = `Bearer ${user.token}`;
  }
  return req;
});



// Posts
export const fetchPosts = () => API.get("/posts");
export const createPost = (newPost) => API.post("/posts/create", newPost);
export const fetchPostsBySearch = (searchQuery) =>
  API.get(`/posts/search?searchQuery=${searchQuery.search || "none"}&tags=${searchQuery.tags}`);
export const updatePostAPI = (id, updatePost) =>
  API.put(`/posts/update/${id}`, updatePost);
export const Likepost = (id) => API.put(`/posts/likes/${id}`);
export const getPostById = (id) => API.get(`/posts/getPostById/${id}`);
export const deletePost = (id) => API.delete(`/posts/delete/${id}`);

// Auth
export const SignUP = (data) => API.post("/user/signup", data);
export const SignIN = (data) => API.post("/user/signin", data);
