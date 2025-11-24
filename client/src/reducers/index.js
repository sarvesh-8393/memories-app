import { combineReducers } from "@reduxjs/toolkit";

import posts from './post'
import authReducer from "./auth";

export default combineReducers({
    posts,authReducer
})