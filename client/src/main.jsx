import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import { Provider } from 'react-redux';
import {thunk} from'redux-thunk';

import { GoogleOAuthProvider } from '@react-oauth/google';


import './index.css'
import App from './App.jsx'
import {configureStore  } from '@reduxjs/toolkit';
import reducers from './reducers'

const store = configureStore({
  reducer: reducers,
});

createRoot(document.getElementById('root')).render(
  <Provider store={store}>
  <StrictMode>
     <BrowserRouter>
   <GoogleOAuthProvider clientId="496166785986-anklhniub7msnnrtckh945v67co75bpb.apps.googleusercontent.com">
    <App />
  </GoogleOAuthProvider>
    </BrowserRouter>
  </StrictMode>
  </Provider>,
)
