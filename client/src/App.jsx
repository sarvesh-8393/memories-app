import './App.css'
import Create from './components/Create';
import Home from './components/Home';
import Navbar from './components/Navbar';
import About from './components/About';  
import { useDispatch } from 'react-redux';
import { Routes, Route } from "react-router-dom";
import {useEffect} from 'react';
import {getPosts} from './actions/posts.js'
import Details from './components/Details.jsx';
import Auth from './components/Auth.jsx';

function App() {
  const dispatch=useDispatch();

  useEffect(()=>{
    dispatch(getPosts());
  },[dispatch])
  return (
    <>

      <Navbar />


      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/auth" element={<Auth />} />
        <Route path="/about" element={<About />} />
        <Route path="/create" element={<Create />} />
        <Route path="/create/:id" element={<Create />} />
          <Route path="/details/:id" element={<Details />} />
      </Routes>
    </>
  );
}

export default App;
