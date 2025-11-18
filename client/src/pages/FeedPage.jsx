import { useEffect, useState } from 'react';
import MinimizedPostForm from '../components/MinimizedPostForm.jsx';
import PostList from '../components/PostList.jsx';
import { useAuth } from '../hooks/useAuth.js';

export default function FeedPage() {
  const { user } = useAuth();
  const [friendIds, setFriendIds] = useState([]);
  const [feedKey, setFeedKey] = useState(0);

  useEffect(() => {
    if (user?.friends) {
      setFriendIds(user.friends.map((friend) => friend._id || friend));
    }
  }, [user]);

  const handlePostCreated = () => {
    // Refresh the feed by changing the key
    setFeedKey((prev) => prev + 1);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-2xl mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Your Feed</h1>
          <p className="text-gray-600 mt-2">Posts from you and your connected friends</p>
        </div>

        <MinimizedPostForm onPostCreated={handlePostCreated} />
        <PostList key={feedKey} filterUserIds={[user?._id || user?.id, ...friendIds]} />
      </div>
    </div>
  );
}
