import express from 'express';
import postRouter from './routes/post.js';
const app=express();
import './db.js'
import cors from "cors";
import userRouter from './routes/user.js';


const PORT = 5000;


app.use(cors()); 
app.use(express.json({ limit: '10mb' })); // 10 MB max
app.use(express.urlencoded({ limit: '10mb', extended: true }));
app.use("/posts", postRouter);
app.use("/user",userRouter);

app.listen(PORT, () => console.log(`Server running on port ${PORT}`));