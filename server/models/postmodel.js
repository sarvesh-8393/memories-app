import mongoose from 'mongoose';

const postSchema = mongoose.Schema({
  title: String,
  caption: String,
  message: String,
  tags: [String],
  photo: String,
  date: String,
  mood: String,
  likes: { type: [String], default: [] },
  creator: { type: String, required: true }, // store userId from JWT
  author: { type: String, required: true }, // display name
  createdAt: {
    type: Date,
    default: new Date(),
  },
});

const postMessage = mongoose.model('PostMessage', postSchema);
export default postMessage;
