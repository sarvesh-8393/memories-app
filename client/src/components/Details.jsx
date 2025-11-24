import React, {useEffect, useState} from 'react'
import {useDispatch, useSelector} from 'react-redux'
import {useParams, useNavigate} from 'react-router-dom'
import { ThumbsUp, MoreVertical, Edit, Trash2 } from "lucide-react";
import {getPostById, LikePost, deletePost} from '../actions/posts';

const Details = () => {

   const { id } = useParams();
const dispatch = useDispatch();
const navigate = useNavigate();

const post = useSelector((state) =>
  id ? state.posts.find((p) => p._id === id) : null
);
const user = useSelector((state) => {
  console.log(state);
  return state.authReducer.authData;
});
const userId = user?.result?.googleId || user?.result?._id;
const isCreator = userId === post?.creator;

useEffect(() => {
  if (!post) {
    dispatch(getPostById(id));
  }
}, [dispatch, id, post]); 

const [likes, setLikes] = useState([]);

useEffect(() => {
  if (post) {
    setLikes(post.likes || []);
  }
}, [post]);

const handleLike = async () => {
  try {
    const updatedPost = await dispatch(LikePost(id));

    if (updatedPost && updatedPost.likes) {
      setLikes(updatedPost.likes);// update UI safely
    }
  } catch (error) {
    console.error("Like failed:", error);
  }
};

const handleDelete = () => {
  if (window.confirm('Are you sure you want to delete this post?')) {
    dispatch(deletePost(id));
    navigate('/');
  }
};


  if (!post) {
    return (
      <div className="flex justify-center items-center h-[400px]">
        <p className="text-gray-600 text-lg">Loading...</p>
      </div>
    );
  }
  return (
  <div className="flex justify-center">
  <div className="w-full min-h-[600px] bg-gradient-to-r from-pink-100 via-purple-100 to-blue-100 p-6">
    {/* Top Content */}
    <div className="flex justify-between gap-6">
      {/* Left Side */}
      <div className="w-1/2 flex gap-4 flex-col justify-center">
        <p className="text-7xl text-purple-800 font-extrabold drop-shadow-lg">
          {post.title}
        </p>

        <div className="w-full pl-4 border-l-4 border-pink-500 bg-pink-50 rounded-md mt-3">
          <p className="text-2xl text-gray-800">{post.caption || post.description}</p>
        </div>

        {/* Tags */}
        <div className="flex gap-2 flex-wrap mt-2">
          {post.tags?.map((tag, i) => (
            <span
              key={i}
              className="px-3 py-1 rounded-full bg-gradient-to-r text-black text-sm shadow-md"
            >
              #{tag}
            </span>
          ))}
        </div>

        {/* Date + Author */}
        <div className="bg-gradient-to-r purple-200 rounded-lg p-3 w-fit shadow">
          <p className="font-bold text-indigo-900">{post.date}</p>
          <p className="text-gray-700 italic">
            by {post.author}
          </p>
        </div>
      </div>

      {/* Right Side (Image) */}
      <div className="w-1/2 h-[400px] rounded-2xl overflow-hidden shadow-2xl border-8 border-white bg-gray-100">
        <img
          src={post.photo}
          alt="post visual"
          className="object-cover w-full h-full transform hover:scale-105 transition duration-500"
        />
      </div>
    </div>

    {/* Message */}
    <div className="w-full mt-6 p-4 bg-gradient-to-r from-yellow-100 via-orange-100 to-pink-100 rounded-xl shadow">
      <p className="text-lg text-gray-800 leading-relaxed">{post.message}</p>
    </div>

    {/* Like Button */}
    <button
      onClick={handleLike}
      className="flex items-center gap-2 bg-gradient-to-r from-green-400 to-teal-500 text-white px-4 py-2 rounded-lg shadow hover:from-green-500 hover:to-teal-600 transition mt-6"
    >
      <ThumbsUp className="w-5 h-5" />
      <span>{likes.length }</span>
    </button>

{isCreator && (
  <button
    className="flex items-center gap-2 px-4 py-2 mt-6 bg-red-500 text-white rounded-lg hover:bg-red-600 transition"
    onClick={handleDelete}
  >
    <Trash2 className="w-4 h-4" />
    Delete
  </button>
)}

  </div>
</div>

  )
}

export default Details
