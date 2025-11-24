import express from 'express';
import {createPost, getPostById, getPosts, likePost, updatePost, deletePost,getPostsBySearch} from '../controllers/post.js';
import auth from '../middleware/auth.middleware.js';


const postRouter=express.Router();

postRouter.get('/',getPosts);
postRouter.post('/create', auth, createPost)
postRouter.put('/update/:id',updatePost)
postRouter.get('/getPostById/:id',getPostById);
postRouter.put('/likes/:id',auth ,likePost);
postRouter.delete('/delete/:id', auth, deletePost);
postRouter.get('/search', auth, getPostsBySearch);
export default postRouter;
