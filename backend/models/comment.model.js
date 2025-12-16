import mongoose from 'mongoose';

const commentSchema = new mongoose.Schema({
  // Reference to the post this comment belongs to
  post: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Post',
    required: true,
    index: true
  },
  
  // Author of the comment
  author: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
    index: true
  },
  
  // Comment text content
  text: {
    type: String,
    required: true,
    trim: true,
    maxlength: 2200 // Instagram's comment character limit
  },
  
});

export const Comment = mongoose.model('Comment', commentSchema);