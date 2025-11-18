import { useState } from 'react';
import postService from '../services/postService.js';
import { useAuth } from '../hooks/useAuth.js';

export default function MinimizedPostForm({ onPostCreated }) {
  const { user } = useAuth();
  const [isExpanded, setIsExpanded] = useState(false);
  const [content, setContent] = useState('');
  const [scopeType, setScopeType] = useState('Global');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);
    setSuccess(false);

    if (!content.trim()) {
      setError('Post content cannot be empty');
      return;
    }

    setLoading(true);
    try {
      const newPost = await postService.createPost(content, null, null, scopeType);
      setSuccess(true);
      setContent('');
      setScopeType('Global');
      setIsExpanded(false);
      onPostCreated?.(newPost);
      setTimeout(() => setSuccess(false), 3000);
    } catch (err) {
      setError(err.message || 'Failed to create post');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleCancel = () => {
    setContent('');
    setScopeType('Global');
    setError(null);
    setIsExpanded(false);
  };

  return (
    <div className="bg-white rounded-lg border border-gray-200 shadow-sm p-4 mb-4">
      {error && (
        <div className="mb-3 bg-red-50 border border-red-200 rounded p-3 text-red-700 text-sm">
          {error}
        </div>
      )}

      {success && (
        <div className="mb-3 bg-green-50 border border-green-200 rounded p-3 text-green-700 text-sm">
          Post created successfully!
        </div>
      )}

      {!isExpanded ? (
        // Minimized View
        <button
          onClick={() => setIsExpanded(true)}
          className="w-full flex items-center gap-3 px-4 py-3 bg-gray-50 rounded-full hover:bg-gray-100 transition text-left"
        >
          <div className="w-10 h-10 rounded-full bg-indigo-100 flex items-center justify-center flex-shrink-0 overflow-hidden">
            {user?.profile?.profilePictureUrl ? (
              <img
                src={user.profile.profilePictureUrl}
                alt={user.name}
                className="w-full h-full object-cover"
              />
            ) : (
              <svg className="w-5 h-5 text-indigo-600" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2" />
                <circle cx="12" cy="7" r="4" />
              </svg>
            )}
          </div>
          <span className="text-gray-500">What's on your mind?</span>
        </button>
      ) : (
        // Expanded View
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label htmlFor="content" className="text-sm font-medium text-gray-700 block mb-2">
              What's on your mind?
            </label>
            <textarea
              id="content"
              value={content}
              onChange={(e) => setContent(e.target.value)}
              placeholder="Share something interesting..."
              rows="4"
              disabled={loading}
              autoFocus
              className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-300 bg-gray-50 hover:bg-white transition resize-none disabled:opacity-50"
            />
          </div>

          <div className="flex items-center justify-between pt-3 border-t border-gray-100">
            <div>
              <label htmlFor="scope" className="text-sm font-medium text-gray-700 block mb-2">
                Scope:
              </label>
              <select
                id="scope"
                value={scopeType}
                onChange={(e) => setScopeType(e.target.value)}
                disabled={loading}
                className="px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-300 bg-white disabled:opacity-50 text-sm"
              >
                <option value="Global">Global</option>
                <option value="Course">Course</option>
                <option value="Club">Club</option>
              </select>
            </div>

            <div className="flex gap-2">
              <button
                type="button"
                onClick={handleCancel}
                disabled={loading}
                className="px-4 py-2 text-gray-600 hover:bg-gray-100 rounded-lg transition font-medium disabled:opacity-50"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={loading || !content.trim()}
                className="bg-indigo-600 hover:bg-indigo-700 text-white font-medium py-2 px-6 rounded-lg transition transform active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {loading ? 'Posting...' : 'Post'}
              </button>
            </div>
          </div>
        </form>
      )}
    </div>
  );
}
