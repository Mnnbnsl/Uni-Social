import { useState } from 'react';
import postService from '../services/postService.js';

export default function CreatePostForm({ onPostCreated }) {
  const [content, setContent] = useState('');
  const [scopeType, setScopeType] = useState('public');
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
      setScopeType('public');
      onPostCreated?.(newPost);
      setTimeout(() => setSuccess(false), 3000);
    } catch (err) {
      setError(err.message || 'Failed to create post');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-white rounded-lg border border-gray-200 shadow-sm p-4 mb-6">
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
            className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-300 bg-gray-50 hover:bg-white transition resize-none disabled:opacity-50"
          />
        </div>

        <div className="flex items-center justify-between">
          <div>
            <label htmlFor="scope" className="text-sm font-medium text-gray-700 block mb-2">
              Who can see this?
            </label>
            <select
              id="scope"
              value={scopeType}
              onChange={(e) => setScopeType(e.target.value)}
              disabled={loading}
              className="px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-300 bg-white disabled:opacity-50"
            >
              <option value="Global">Global</option>
              <option value="Course">Course</option>
              <option value="Club">Club</option>
            </select>
          </div>

          <button
            type="submit"
            disabled={loading || !content.trim()}
            className="bg-indigo-600 hover:bg-indigo-700 text-white font-medium py-2 px-6 rounded-lg transition transform active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed h-fit"
          >
            {loading ? 'Posting...' : 'Post'}
          </button>
        </div>
      </form>
    </div>
  );
}
