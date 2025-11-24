import React, { useState } from "react";
import { GoogleLogin } from "@react-oauth/google";
import jwt_decode from "jwt-decode";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { addUser, logUser } from "../actions/user";

const Auth = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [signUp, setSignUp] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");



const handleSubmit = async () => {
  if (signUp) {
    if (!name || !email || !password || !confirmPassword) {
      alert("Please fill all fields");
      return;
    }
    if (password !== confirmPassword) {
      alert("Passwords do not match!");
      return;
    }

    try {
      const res = await dispatch(
        addUser({ name, email, password })
      );

      if (res) {
        navigate("/"); // ✅ only if success
      }
    } catch (error) {
      alert("Signup failed!",error);
    }
  } else {
    if (!email || !password) {
      alert("Please enter both email and password");
      return;
    }

    try {
      const res = await dispatch(
        logUser({ email, password })
      );

      if (res) {
        navigate("/"); // ✅ only if success
      }
    } catch (error) {
      alert("Signin failed!",error);
    }
  }
};




const handleLogin = (credentialResponse) => {
  if (credentialResponse.credential) {
    try {
      const decoded = jwt_decode(credentialResponse.credential);

      // normalize for Redux + localStorage
      const profile = {
        result: {
          _id: decoded.sub, // Google user ID
          name: decoded.name,
          email: decoded.email,
          imageUrl: decoded.picture, // for profile image
        },
        token: credentialResponse.credential, // raw JWT
      };

      dispatch({ type: "AUTH", data: profile });
      localStorage.setItem("profile", JSON.stringify(profile));

      navigate("/");
    } catch (error) {
      console.log(error);
    }
  } else {
    console.log("Login failed or no credential received");
  }
};


  return (
    <div className="w-screen min-h-screen flex justify-center items-center bg-gradient-to-br from-pink-200 via-purple-200 to-blue-200">
      <div className="w-[90%] md:w-[40%] bg-white rounded-3xl shadow-2xl flex flex-col p-8 gap-6 m-8">
        <p className="font-extrabold text-3xl text-purple-900 text-center">
          {signUp ? "Create Account" : "Welcome Back"}
        </p>

        <div className="flex flex-col gap-5">
          {signUp && (
            <div>
              <p className="text-lg font-medium text-gray-700">Name</p>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full p-3 rounded-2xl shadow-md mt-2 outline-none focus:ring-2 focus:ring-purple-400"
                placeholder="Enter your name"
              />
            </div>
          )}

          <div>
            <p className="text-lg font-medium text-gray-700">E-mail</p>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full p-3 rounded-2xl shadow-md mt-2 outline-none focus:ring-2 focus:ring-purple-400"
              placeholder="Enter your email"
            />
          </div>

          <div>
            <p className="text-lg font-medium text-gray-700">Password</p>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full p-3 rounded-2xl shadow-md mt-2 outline-none focus:ring-2 focus:ring-purple-400"
              placeholder="Enter your password"
            />
          </div>

          {signUp && (
            <div>
              <p className="text-lg font-medium text-gray-700">
                Confirm Password
              </p>
              <input
                type="password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                className="w-full p-3 rounded-2xl shadow-md mt-2 outline-none focus:ring-2 focus:ring-purple-400"
                placeholder="Re-enter your password"
              />
            </div>
          )}
        </div>

        <button
          className="bg-gradient-to-r from-purple-500 to-blue-500 p-3 w-full rounded-2xl shadow-lg text-white font-semibold text-lg hover:scale-105 transition-transform duration-300"
          onClick={handleSubmit}
        >
          {signUp ? "Sign Up" : "Sign In"}
        </button>

        <div className="flex items-center justify-center gap-2 text-gray-700">
          <p>{signUp ? "Already a user?" : "New user?"}</p>
          <button
            className="text-purple-600 font-semibold"
            onClick={() => setSignUp(!signUp)}
          >
            {signUp ? "Sign In" : "Sign Up"}
          </button>
        </div>

        <div className="flex items-center justify-center">
          <GoogleLogin
            onSuccess={handleLogin}
            onError={() => console.log("Login Failed")}
            useOneTap
          />
        </div>
      </div>
    </div>
  );
};

export default Auth;
