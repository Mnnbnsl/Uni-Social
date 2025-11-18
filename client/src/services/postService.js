import api from './api.js';

const postService = {
  // Create a new post
  createPost: async (content, mediaUrl = null, mediaType = null, scopeType = 'Global') => {
    try {
      const response = await api.post('/posts', {
        content,
        mediaUrl,
        mediaType,
        scopeType,
      });
      return response.data;
    } catch (error) {
      throw error.response?.data || error.message;
    }
  },

  // Get all posts for feed
  getAllPosts: async () => {
    try {
      const response = await api.get('/posts');
      return response.data;
    } catch (error) {
      throw error.response?.data || error.message;
    }
  },

  // Get posts by a specific user
  getPostsByUser: async (userId) => {
    try {
      const response = await api.get(`/posts/user/${userId}`);
      return response.data;
    } catch (error) {
      throw error.response?.data || error.message;
    }
  },

  // Delete a post
  deletePost: async (postId) => {
    try {
      const response = await api.delete(`/posts/${postId}`);
      return response.data;
    } catch (error) {
      throw error.response?.data || error.message;
    }
  },

  // Like a post
  likePost: async (postId) => {
    try {
      const response = await api.put(`/posts/${postId}/like`);
      return response.data;
    } catch (error) {
      throw error.response?.data || error.message;
    }
  },

  // Unlike a post (same endpoint, toggles like status)
  unlikePost: async (postId) => {
    return postService.likePost(postId);
  },
};

export default postService;
