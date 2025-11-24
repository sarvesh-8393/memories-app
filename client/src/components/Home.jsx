import React, { useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import { useLocation, useNavigate } from "react-router-dom";
import { getPosts, getPostBySearch } from "../actions/posts";
import { HandThumbUpIcon } from "@heroicons/react/24/outline"; import { Link } from "react-router-dom"; 
import {BookX, DeleteIcon} from "lucide-react";

function useQuery() {
  return new URLSearchParams(useLocation().search);
}

const Home = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const posts = useSelector((state) => state.posts);

  const [searchQuery, setSearchQuery] = React.useState("");
  const [tagInput, setTagInput] = React.useState("");

  const query = useQuery();
  const querySearch = query.get("searchQuery");
  const queryTags = query.get("tags");

  useEffect(() => {
    if (querySearch && querySearch !== "none") {
      dispatch(getPostBySearch({ search: querySearch, tags: queryTags }));
    } else {
      dispatch(getPosts());
    }
  }, [querySearch, queryTags, dispatch]);

  const handleSearch = (currentSearch, currentTag) => {
  if (currentSearch.trim() || currentTag.trim()) {
    dispatch(getPostBySearch({ search: currentSearch, tags: currentTag }));
    navigate(
      `/?searchQuery=${currentSearch || "none"}&tags=${currentTag || ""}`
    );
  } else {
    navigate("/"); // load all posts
  }
};




 


  return (
    <div className="min-h-screen bg-gradient-to-b from-pink-50 via-purple-50 to-blue-50 py-10">
      {/* Search & Tag Input */}
      <div className="flex justify-center items-center gap-3 mb-10 px-4">
        <input
          type="text"
          placeholder="Search posts..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          onKeyDown={(e) => {
    if (e.key === "Enter") handleSearch(e.target.value, tagInput);
  }}
          className="w-full max-w-md p-3 rounded-lg border border-gray-300 shadow-sm focus:outline-none focus:ring-2 focus:ring-purple-400"
        />
        <input
          type="text"
          placeholder="Enter tag (e.g., USA, New York)"
          value={tagInput}
          onChange={(e) => setTagInput(e.target.value)}
           onKeyDown={(e) => {
    if (e.key === "Enter") handleSearch(searchQuery, e.target.value);
  }}
          className="w-full max-w-xs p-3 rounded-lg border border-gray-300 shadow-sm focus:outline-none focus:ring-2 focus:ring-purple-400"
        />
        <button
          onClick={() => handleSearch(searchQuery, tagInput)} 
          className="px-5 py-3 bg-purple-500 text-white rounded-lg hover:bg-purple-600 shadow transition"
        >
          Search
        </button>
      </div>

      {/* Posts Grid */}
      <div className="grid md:grid-cols-3 sm:grid-cols-2 gap-6 px-4">
        {posts && posts.length > 0 ? (
          posts.map((post) => (
            <div
              key={post._id}
              className="bg-white rounded-xl shadow-lg hover:shadow-2xl transform hover:scale-105 transition-all cursor-pointer overflow-hidden relative"
              onClick={() => navigate(`/details/${post._id}`)}
            >
              {post.photo && (
                <div
                  className="h-56 bg-cover bg-center"
                  style={{ backgroundImage: `url(${post.photo})` }}
                />
              )}

              <div className="p-5 flex flex-col gap-2">
                <div className="flex justify-between items-center">
                  <p className="font-semibold">{post.author}</p>
                  <p className="text-xs text-gray-500">
                    {post.timeAgo || "15 min ago"}
                  </p>
                </div>

                <h2 className="text-lg font-bold mt-2">{post.title}</h2>
                <p className="text-gray-700 text-sm truncate-2">
                  {post.caption || post.description}
                </p>

                <p className="text-xs text-gray-700 mt-2">
                  {post.tags
                    ?.join(", ") // join array elements with comma
                    .split(",") // split again into individual tags
                    .map((tag) => `#${tag.trim()}`) // add # to each tag
                    .join(" ")}{" "}
                  
                </p>

                <div className="flex items-center gap-2 mt-3 text-gray-600 justify-between">
                  <div className="flex items-center gap-2 text-blue-600">
                  <HandThumbUpIcon className="w-5 h-5" />
                  <span className="text-sm">
                    {post.likes?.length === 1
                      ? "1 like"
                      : `${post.likes?.length || 0} likes`}
                  </span>
                  </div>

                  <div className="flex items-center gap-2 text-red-600">

                  <BookX className="w-5 h-5" />
                  <span className="text-sm">
                   delete
                  </span>
                  </div>

                </div>

                <Link
                  to={`/create/${post._id}`}
                  className="absolute top-3 right-3 text-gray-500 hover:text-gray-800"
                  onClick={(e) => e.stopPropagation()}
                >
                  •••
                </Link>
              </div>
            </div>
          ))
        ) : (
          <p className="col-span-full text-center text-gray-500 text-lg mt-20">
            Loading or No Posts Found...
          </p>
        )}
      </div>
    </div>
  );
};

export default Home;
