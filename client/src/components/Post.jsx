import { useState } from 'react';
import postService from '../services/postService.js';
import { useAuth } from '../hooks/useAuth.js';

export default function Post({ post, onPostDeleted, onPostUpdated }) {
  const { user } = useAuth();
  const [liked, setLiked] = useState(post.likes?.includes(user?.id));
  const [likeCount, setLikeCount] = useState(post.likes?.length || 0);
  const [loading, setLoading] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [error, setError] = useState(null);

  const handleLike = async () => {
    setLoading(true);
    setError(null);
    try {
      const updatedPost = await postService.likePost(post._id);
      setLiked(updatedPost.likes?.includes(user?.id));
      setLikeCount(updatedPost.likes?.length || 0);
      onPostUpdated?.(updatedPost);
    } catch (err) {
      setError('Failed to update like');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async () => {
    if (!window.confirm('Are you sure you want to delete this post?')) return;

    setDeleting(true);
    setError(null);
    try {
      await postService.deletePost(post._id);
      onPostDeleted?.(post._id);
    } catch (err) {
      setError('Failed to delete post');
      console.error(err);
    } finally {
      setDeleting(false);
    }
  };

  const isOwnPost = user?.id === post.author?._id;
  const createdAt = new Date(post.createdAt).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });

  return (
    <div className="bg-white rounded-lg border border-gray-200 shadow-sm p-4 mb-4 hover:shadow-md transition">
      {/* Post Header */}
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-indigo-100 flex items-center justify-center overflow-hidden">
            {post.author?.profile?.profilePictureUrl ? (
              <img
                src={post.author.profile.profilePictureUrl}
                alt={post.author.name}
                className="w-full h-full object-cover"
              />
            ) : (
              <svg className="w-5 h-5 text-indigo-600" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M12 12a4 4 0 100-8 4 4 0 000 8z" strokeLinecap="round" strokeLinejoin="round" />
                <path d="M4 20a8 8 0 0116 0" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            )}
          </div>
          <div>
            <h3 className="font-semibold text-gray-900">{post.author?.name}</h3>
            <p className="text-xs text-gray-500">{createdAt}</p>
          </div>
        </div>

        {isOwnPost && (
          <button
            onClick={handleDelete}
            disabled={deleting || loading}
            className="text-gray-400 hover:text-red-600 transition disabled:opacity-50"
            title="Delete post"
          >
            <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <polyline points="3 6 5 6 21 6" />
              <path d="M19 6v14a2 2 0 01-2 2H7a2 2 0 01-2-2V6m3 0V4a2 2 0 012-2h4a2 2 0 012 2v2" />
            </svg>
          </button>
        )}
      </div>

      {error && (
        <div className="mb-3 text-sm text-red-600 bg-red-50 p-2 rounded">
          {error}
        </div>
      )}

      {/* Post Content */}
      <div className="mb-4">
        <p className="text-gray-800 leading-relaxed">{post.content}</p>
      </div>

      {/* Post Media */}
      {post.mediaUrl && (
        <div className="mb-4 rounded-lg overflow-hidden">
          {post.mediaType === 'image' ? (
            <img src={post.mediaUrl} alt="Post media" className="w-full max-h-96 object-cover" />
          ) : post.mediaType === 'video' ? (
            <video src={post.mediaUrl} controls className="w-full max-h-96" />
          ) : null}
        </div>
      )}

      {/* Post Actions */}
      <div className="flex items-center gap-4 pt-3 border-t border-gray-100">
        <button
          onClick={handleLike}
          disabled={loading || deleting}
          className={`flex items-center gap-2 transition ${
            liked
              ? 'text-red-600'
              : 'text-gray-500 hover:text-red-600'
          } disabled:opacity-50`}
        >
          <svg
            className="w-5 h-5"
            viewBox="0 0 24 24"
            fill={liked ? 'currentColor' : 'none'}
            stroke="currentColor"
            strokeWidth="2"
          >
            <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
          </svg>
          <span className="text-sm">{likeCount}</span>
        </button>

        <div className="text-xs text-gray-400">
          {post.scope?.type && `${post.scope.type}`}
        </div>
      </div>
    </div>
  );
}
