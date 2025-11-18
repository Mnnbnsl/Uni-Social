import Post from "../models/post.model.js";

// @desc    Create a new post
// @route   POST /api/posts
// @access  Private
const createPost = async (req, res) => {
  try {
    const { content, mediaUrl, mediaType, scopeType } = req.body;

    if (!content || !scopeType) {
      return res.status(400).json({
        message: "Post content and scope type are required.",
      });
    }

    const newPost = new Post({
      content,
      mediaUrl: mediaUrl || null,
      mediaType: mediaType || null,
      author: req.user.id,
      scope: { type: scopeType },
    });

    const savedPost = await newPost.save();

    const populatedPost = await Post.findById(savedPost._id)
      .populate({
        path: "author",
        select: "name profile.profilePictureUrl",
      });

    res.status(201).json(populatedPost.toJSON()); // FIXED: .toJSON()
  } catch (err) {
    if (err.name === "ValidationError") {
      return res.status(400).json({ message: err.message });
    }
    console.error("Create post error:", err);
    res.status(500).json({ message: "Server error" });
  }
};

// @desc    Get all posts (for feed)
// @route   GET /api/posts
// @access  Private
const getAllPosts = async (req, res) => {
  try {
    const posts = await Post.find()
      .populate({
        path: "author",
        select: "name profile.profilePictureUrl",
      })
      .sort({ createdAt: -1 });

    // Convert each post to clean JSON
    const cleanPosts = posts.map((post) => post.toJSON());

    res.json(cleanPosts); // FIXED: toJSON applied
  } catch (err) {
    console.error("Get all posts error:", err);
    res.status(500).json({ message: "Server error" });
  }
};

// @desc    Get all posts by a specific user (for their profile)
// @route   GET /api/posts/user/:userId
// @access  Private
const getPostsByUser = async (req, res) => {
  try {
    const posts = await Post.find({ author: req.params.userId })
      .populate({
        path: "author",
        select: "name profile.profilePictureUrl",
      })
      .sort({ createdAt: -1 });

    const cleanPosts = posts.map((post) => post.toJSON());

    res.json(cleanPosts); // FIXED
  } catch (err) {
    console.error("Get user posts error:", err);
    res.status(500).json({ message: "Server error" });
  }
};

// @desc    Delete a post
// @route   DELETE /api/posts/:postId
// @access  Private
const deletePost = async (req, res) => {
  try {
    const post = await Post.findById(req.params.postId);

    if (!post) {
      return res.status(404).json({ message: "Post not found" });
    }

    if (post.author.toString() !== req.user.id) {
      return res.status(401).json({ message: "Not authorized" });
    }

    await post.deleteOne();
    res.json({ message: "Post removed" });
  } catch (err) {
    console.error("Delete post error:", err);
    res.status(500).json({ message: "Server error" });
  }
};

// @desc    Like or unlike a post
// @route   PUT /api/posts/:postId/like
// @access  Private
const likeOrUnlikePost = async (req, res) => {
  try {
    const post = await Post.findById(req.params.postId);
    if (!post) {
      return res.status(404).json({ message: "Post not found" });
    }

    const userIdStr = req.user.id;

    if (post.likes.includes(userIdStr)) {
      post.likes = post.likes.filter((id) => id.toString() !== userIdStr);
    } else {
      post.likes.push(userIdStr);
    }

    await post.save();

    // Return full post with updated likes + virtuals
    const updatedPost = await Post.findById(post._id)
      .populate({
        path: "author",
        select: "name profile.profilePictureUrl",
      });

    res.json(updatedPost.toJSON()); // FIXED: Return full clean post
  } catch (err) {
    console.error("Like post error:", err);
    res.status(500).json({ message: "Server error" });
  }
};

export { createPost, getAllPosts, getPostsByUser, deletePost, likeOrUnlikePost };