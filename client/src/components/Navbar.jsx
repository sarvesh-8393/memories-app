import React, { useEffect, useState } from 'react'
import memories from '../assets/memories.png'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { useDispatch } from 'react-redux'

const Navbar = () => {
  const dispatch = useDispatch();
  const location=useLocation();
  const navigate = useNavigate();
  const [user, setUser] = useState(JSON.parse(localStorage.getItem('profile')))
  const [openMenu, setOpenMenu] = useState(false);

  // Logout handler
  const logout = () => {
    dispatch({ type: "LOGOUT" });
    setUser(null);
    navigate('/auth'); // redirect to auth page
  };
useEffect(() => {
  const storedProfile = JSON.parse(localStorage.getItem('profile'));
  if (storedProfile) {
    setUser(storedProfile);  // update state
    console.log("Token:", storedProfile.token);  // ✅ token will be correct
  }
}, [location]);


  return (
    <div className='min-w-full h-16 flex px-4 items-center justify-between bg-blue-600 relative'>
      {/* Left: Create link */}
      <Link to='/create' className='text-white font-semibold cursor-pointer hover:underline'>
        Create
      </Link>

      {/* Center: Logo */}
      <Link to='/'>
        <div className='flex items-center gap-3'>
          <div className='h-12 w-12 object-contain'>
            <img src={memories} alt="memories logo" />
          </div>
          <p className='text-4xl font-bold drop-shadow-lg text-purple-400'>MEMORIES</p>
        </div>
      </Link>

      {/* Right: Profile / Auth */}
      <div className='relative'>
        {user ? (
          <>
            {/* Profile Image */}
            <img
              src={user?.picture} 
              alt="profile"
              className="h-10 w-10 rounded-full cursor-pointer border-2 border-white"
              onClick={() => setOpenMenu(!openMenu)}
            />

            {/* Dropdown */}
            {openMenu && (
              <div className="absolute right-0 mt-2 w-64 bg-white rounded-lg shadow-lg p-6 z-10">
                <div className="flex flex-col items-center">
                  {/* Larger profile pic */}
                  <img
                    src={user?.picture || user?.result?.imageUrl}
                    alt="profile large"
                    className="h-20 w-20 rounded-full border-2 border-blue-500 shadow-md"
                  />
                  {/* Name + email */}
                  <p className="mt-3 text-lg font-semibold text-gray-800">
                    {user?.name || user?.result?.name}
                  </p>
                  <p className="text-sm text-gray-600">
                    {user?.email || user?.result?.email}
                  </p>

                  {/* Logout button */}
                  <button
                    onClick={logout}
                    className="mt-4 w-full bg-red-500 text-white py-2 px-4 rounded-lg hover:bg-red-600"
                  >
                    Logout
                  </button>
                </div>
              </div>
            )}
          </>
        ) : (
          <Link
            to='/auth'
            className='text-white font-semibold cursor-pointer hover:underline'
          >
            Sign In
          </Link>
        )}
      </div>
    </div>
  );
};

export default Navbar;
