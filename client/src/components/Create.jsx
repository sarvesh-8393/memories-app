import { useParams,useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { createPost, updatePost } from "../actions/posts"; 
import { useEffect, useState } from "react";
import { toast } from "react-toastify";
import supabase from "../api/supabaseClient";

const Create = () => {
  const { id } = useParams(); // if id exists → edit mode
  const dispatch = useDispatch();
  const navigate=useNavigate();
  const [loading, setLoading] = useState(false);


  // Grab post from Redux if editing
  const existingPost = useSelector((state) =>
    id ? state.posts.find((p) => p._id === id) : null
  );

  const user = JSON.parse(localStorage.getItem('profile'));

  console.log("user",user);

  const [post, setPost] = useState({
    title: "",
    caption: "",
    message: "",
    tags: "",
    photo: "",   
    date: "",
    mood: "",
    author: user?.result?.name || "",
     creatorId : user?.result?.googleId || user?.result?._id
  });

 
  useEffect(() => {
    if (existingPost) {
      setPost(existingPost);
    }
  }, [existingPost]);

  const handleChange = (e) => {
    setPost({ ...post, [e.target.name]: e.target.value });
  };

  
  const handleFileUpload = async (e) => {
  const file = e.target.files[0];
  if (!file) return;

  try {
    const fileName = `${Date.now()}_${file.name}`;

    const { error } = await supabase.storage
      .from("startup-images")
      .upload(fileName, file);

    if (error) {
      toast.error("Failed to upload photo");
      console.error("Supabase upload error:", error.message);
      return;
    }

    const { data, error: urlError } = supabase.storage
      .from("startup-images")
      .getPublicUrl(fileName);

    if (urlError) {
      toast.error("Failed to get photo URL");
      console.error("Supabase getPublicUrl error:", urlError.message);
      return;
    }

    setPost({ ...post, photo: data.publicUrl });
  } catch (error) {
    toast.error("Unexpected error during photo upload");
    console.error("Unexpected upload error:", error);
  }
};


const handleSubmit = async (e) => {
  e.preventDefault();   // prevent reload first

  const newPost = {
    ...post,
    tags: post.tags
      ? post.tags.split(",").map(tag => tag.trim().toLowerCase())
      : []
  };

  setLoading(true);

  console.log("submitting", newPost);

  try {
    if (id) {
      
      await dispatch(updatePost(id, newPost));
      toast.success("Post updated successfully!");
    } else {
      
      await dispatch(createPost(newPost));
      toast.success("Post created successfully!");
    }
    navigate(id ? `/details/${id}` : "/");
  } catch (err) {
    toast.error(err.message || "Something went wrong");
    console.error("Error:", err);
  } finally {
    setLoading(false);
  }
};


  return (
    <div className="max-w-lg mx-auto mt-8 p-6 bg-white rounded-xl shadow-md">
      <h2 className="text-2xl font-bold mb-4">
        {id ? "Edit Post" : "Create Post"}
      </h2>

      <form onSubmit={handleSubmit} className="space-y-4">
        <input
          type="text"
          name="title"
          value={post.title}
          onChange={handleChange}
          placeholder="Title"
          className="w-full p-2 border rounded"
        />

        <input
          type="text"
          name="caption"
          value={post.caption}
          onChange={handleChange}
          placeholder="Caption"
          className="w-full p-2 border rounded"
        />

        <textarea
          name="message"
          value={post.message}
          onChange={handleChange}
          placeholder="Message"
          className="w-full p-2 border rounded"
          rows="4"
        />

        <input
          type="text"
          name="tags"
          value={post.tags}
          onChange={handleChange}
          placeholder="Tags (comma separated)"
          className="w-full p-2 border rounded"
        />

        {/* ✅ Option 1: Paste Image URL */}
        <input
          type="text"
          name="photo"
          value={post.photo.startsWith("data:") ? "" : post.photo}
          onChange={handleChange}
          placeholder="Photo URL"
          className="w-full p-2 border rounded"
        />

        {/* ✅ Option 2: Upload Photo */}
        <input
          type="file"
          accept="image/*"
          onChange={handleFileUpload}
          className="w-full p-2 border rounded"
        />

        {/* Preview */}
        {post.photo && (
          <div className="mt-2">
            <p className="text-sm text-gray-500">Preview:</p>
            <img
              src={post.photo}
              alt="Preview"
              className="w-32 h-32 object-cover mt-1 rounded border"
            />
          </div>
        )}

        <input
          type="date"
          name="date"
          value={post.date}
          onChange={handleChange}
          className="w-full p-2 border rounded"
        />

        <select
          name="mood"
          value={post.mood}
          onChange={handleChange}
          className="w-full p-2 border rounded"
        >
          <option value="">Select Mood</option>
          <option value="happy">😊 Happy</option>
          <option value="sad">😢 Sad</option>
          <option value="excited">🤩 Excited</option>
          <option value="angry">😡 Angry</option>
        </select>

       <button
  type="submit"
  className="w-full bg-blue-500 text-white p-2 rounded hover:bg-blue-600 transition flex items-center justify-center"
  disabled={loading} // prevent multiple clicks
>
  {loading ? (
    <svg
      className="animate-spin h-5 w-5 text-white"
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
      viewBox="0 0 24 24"
    >
      <circle
        className="opacity-25"
        cx="12"
        cy="12"
        r="10"
        stroke="currentColor"
        strokeWidth="4"
      ></circle>
      <path
        className="opacity-75"
        fill="currentColor"
        d="M4 12a8 8 0 018-8v8H4z"
      ></path>
    </svg>
  ) : (
    id ? "Update Post" : "Create Post"
  )}
</button>

      </form>
    </div>
  );
};

export default Create;
