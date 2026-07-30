const express = require("express");
const router = express.Router();

const protect = require("../middleware/authMiddleware");

const {
  createPost,
  getPosts,
  likePost,
  addComment,
  deletePost,
} = require("../controllers/postController");

// Create Post
router.post("/", protect, createPost);

// Get All Posts
router.get("/", protect, getPosts);

// Like / Unlike
router.put("/:id/like", protect, likePost);

// Add Comment
router.post("/:id/comment", protect, addComment);

// Delete Post
router.delete("/:id", protect, deletePost);

module.exports = router;