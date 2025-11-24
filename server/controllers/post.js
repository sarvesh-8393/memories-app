import post from "../../client/src/reducers/post.js";
import postMessage from "../models/postmodel.js";
import mongoose from 'mongoose';

export const getPosts=async(req,res)=>{
    try{
        const postMessages=await postMessage.find();
      console.log(postMessages);
        res.status(200).json(postMessages);
    }catch(error){
        res.status(404).json({message:error.message});
    }
}
export const getPostsBySearch=async(req,res)=>{
  try{
    const {searchQuery,tags}=req.query;
    const title=new RegExp(searchQuery,'i');// 'i' for case insensitive
    const post=await postMessage.find({$or:[{title},{tags:{$in:tags.split(',')}}]});
    res.status(200).json(post);
  }catch(error){
    res.status(500).json({ message: error.message });
  }
}

export const createPost = async (req, res) => {
  try {
    const postData = req.body;

    // Add creator from auth middleware
    const newPost = new postMessage({
      ...postData,
      creator: req.userId,
      photo: postData.photo || ""  // accept photo URL if provided
    });

    await newPost.save();
    res.status(201).json(newPost);
  } catch (error) {
    res.status(409).json({ message: error.message });
  }
};


export const updatePost = async (req, res) => {
  try {
    const { id } = req.params;
    const post = await postMessage.findById(id);

    if (!post) return res.status(404).json({ message: "Post not found" });

    // Only allow the creator to update
    if (post.creator !== req.userId) {
      return res.status(403).json({ message: "Not authorized" });
    }

    const updatedPost = await postMessage.findByIdAndUpdate(id, req.body, {
      new: true,
      runValidators: true,
    });

    res.status(200).json({ message: "Post updated", post: updatedPost });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};


export const getPostById=async(req,res)=>{
  try{

    const {id}=req.params;

    const post=await postMessage.findById(id);
    res.status(200).json(post);
  }catch(error){
   res.status(500).json({ message: error.message });

  }
}




export const likePost = async (req, res) => {
  const { id } = req.params;

        console.log("inside like")
  if (!req.userId) return res.status(401).json({ message: 'Unauthenticated' });


  if (!mongoose.Types.ObjectId.isValid(id))
    return res.status(404).send(`No post with id: ${id}`);

  try {
    const post = await postMessage.findById(id);

    if (!post) return res.status(404).send(`No post with id: ${id}`);


    const index = post.likes.findIndex((userId) => userId === String(req.userId));

    if (index === -1) {
      post.likes.push(req.userId);
    } else {
      post.likes = post.likes.filter((userId) => userId !== String(req.userId));
    }

    const updatedPost = await postMessage.findByIdAndUpdate(id, post, { new: true });

    res.status(200).json(updatedPost);
  } catch (error) {
    res.status(500).json({ message: 'Something went wrong', error: error.message });
  }
};

export const deletePost = async (req, res) => {
  const { id } = req.params;

  if (!req.userId) return res.status(401).json({ message: 'Unauthenticated' });

  if (!mongoose.Types.ObjectId.isValid(id))
    return res.status(404).send(`No post with id: ${id}`);

  try {
    const post = await postMessage.findById(id);

    if (!post) return res.status(404).send(`No post with id: ${id}`);

    // Only allow the creator to delete
    if (post.creator !== req.userId) {
      return res.status(403).json({ message: "Not authorized" });
    }

    await postMessage.findByIdAndDelete(id);

    res.status(200).json({ message: "Post deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: 'Something went wrong', error: error.message });
  }
};
