import React, { useState } from 'react';
import { useAuth } from '../hooks/useAuth';
import { Mail, CheckCircle, XCircle, Users, BookOpen, Award, Edit, Camera } from 'lucide-react';
import MinimizedPostForm from '../components/MinimizedPostForm.jsx';
import UserPostList from '../components/UserPostList.jsx';

export default function ProfilePage() {
  const { user, logout } = useAuth();
  const [postRefreshKey, setPostRefreshKey] = useState(0);

  if (!user) {
    return null; // Or a loading spinner
  }

  const handlePostCreated = () => {
    // Refresh posts by changing the key
    setPostRefreshKey((prev) => prev + 1);
  };

  // Calculate profile strength (example)
  let strength = 20;
  if (user.isVerified) strength += 20;
  if (user.courses?.length > 0) strength += 20;
  if (user.clubs?.length > 0) strength += 20;
  if (user.friends?.length > 0) strength += 20;

  const strengthLevel =
    strength < 40 ? 'Beginner' : strength < 80 ? 'Intermediate' : 'All-Star';

  return (
    <div className="min-h-screen bg-gray-100">
      {/* Header/Cover Section - Simplified */}
      <div className="h-40 bg-gradient-to-r from-blue-600 to-indigo-700"></div>

      {/* Main Content */}
      {/* Pulls content up to overlap the header */}
      <div className="max-w-5xl mx-auto px-4 pb-12 -mt-20">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column - Main Profile */}
          <div className="lg:col-span-2 space-y-8">
            
            {/* Profile Info Card (MOVED TO TOP) */}
            <div className="bg-white rounded-xl shadow-lg relative p-6">
              
              {/* Avatar "popping" out of the card */}
              <div className="flex justify-center md:justify-start -mt-24 md:-mt-28">
                <div className="relative">
                  <div className="w-32 h-32 rounded-full bg-white p-1.5 shadow-lg">
                    <div className="w-full h-full rounded-full bg-blue-600 flex items-center justify-center text-white text-5xl font-bold">
                      {user.name?.charAt(0).toUpperCase() || 'U'}
                    </div>
                  </div>
                  <button className="absolute -bottom-2 -right-1 bg-white p-2.5 rounded-full shadow-md hover:bg-gray-100 transition-transform hover:scale-110 border border-gray-200">
                    <Camera className="w-5 h-5 text-gray-600" />
                  </button>
                </div>
              </div>

              {/* Edit Button (Top Right) */}
              <button className="absolute top-4 right-4 flex items-center gap-2 px-3 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition font-medium text-sm">
                <Edit className="w-4 h-4" />
                <span>Edit</span>
              </button>

              {/* Profile Details */}
              <div className="pt-4 text-center md:text-left">
                <h1 className="text-3xl font-extrabold text-gray-900 mt-2">{user.name}</h1>
                <div className="flex items-center justify-center md:justify-start gap-2 mt-3 text-gray-500">
                  <Mail className="w-4 h-4" />
                  <span className="text-sm">{user.email}</span>
                </div>
                <div className="flex items-center justify-center md:justify-start gap-2 mt-3">
                  {user.isVerified ? (
                    <div className="flex items-center gap-1.5 text-green-700 bg-green-100 px-3 py-1 rounded-full">
                      <CheckCircle className="w-4 h-4" />
                      <span className="text-sm font-medium">Verified</span>
                    </div>
                  ) : (
                    <div className="flex items-center gap-1.5 text-amber-700 bg-amber-100 px-3 py-1 rounded-full">
                      <XCircle className="w-4 h-4" />
                      <span className="text-sm font-medium">Not Verified</span>
                    </div>
                  )}
                </div>

                {/* Stats */}
                <div className="flex justify-center md:justify-start gap-8 mt-6 pt-6 border-t border-gray-200">
                  <div>
                    <div className="text-2xl font-bold text-gray-900">{user.friends?.length || 0}</div>
                    <div className="text-sm text-gray-500 mt-1">Connections</div>
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-gray-900">{user.courses?.length || 0}</div>
                    <div className="text-sm text-gray-500 mt-1">Courses</div>
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-gray-900">{user.clubs?.length || 0}</div>
                    <div className="text-sm text-gray-500 mt-1">Clubs</div>
                  </div>
                </div>
              </div>
            </div>
            
            {/* Minimized Post Form */}
            <MinimizedPostForm onPostCreated={handlePostCreated} />

            {/* User Posts Section */}
            <div className="bg-white rounded-xl shadow-md p-6">
              <UserPostList key={postRefreshKey} userId={user._id || user.id} />
            </div>

            {/* About Section */}
            <div className="bg-white rounded-xl shadow-md p-6">
              <h2 className="text-sm font-semibold tracking-wide text-gray-500 uppercase mb-4">About</h2>
              <p className="text-gray-600 text-sm leading-relaxed">
                Add information about yourself to help others learn more about you and highlight your unique skills and experiences.
              </p>
              <button className="mt-4 text-blue-600 font-medium hover:underline text-sm">
                + Add about section
              </button>
            </div>

            {/* Courses Section */}
            <div className="bg-white rounded-xl shadow-md p-6">
              <div className="flex items-center justify-between mb-5">
                <div className="flex items-center gap-2">
                  <h2 className="text-sm font-semibold tracking-wide text-gray-500 uppercase">Courses</h2>
                </div>
                <button className="text-blue-600 font-medium hover:underline text-sm">
                  + Add
                </button>
              </div>
              {user.courses?.length > 0 ? (
                <div className="space-y-3">
                  {user.courses.map((course, index) => (
                    <div key={index} className="p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition cursor-pointer">
                      <p className="font-medium text-gray-900">{course}</p>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-8 bg-gray-50 rounded-lg border border-gray-200 border-dashed">
                  <BookOpen className="w-12 h-12 text-gray-300 mx-auto mb-3" />
                  <p className="text-gray-500 text-sm">No courses enrolled yet</p>
                  <button className="mt-3 text-blue-600 font-medium hover:underline text-sm">
                    Browse courses
                  </button>
                </div>
              )}
            </div>

            {/* Clubs Section */}
            <div className="bg-white rounded-xl shadow-md p-6">
              <div className="flex items-center justify-between mb-5">
                <div className="flex items-center gap-2">
                  <h2 className="text-sm font-semibold tracking-wide text-gray-500 uppercase">Clubs & Organizations</h2>
                </div>
                <button className="text-blue-600 font-medium hover:underline text-sm">
                  + Add
                </button>
              </div>
              {user.clubs?.length > 0 ? (
                <div className="space-y-3">
                  {user.clubs.map((club, index) => (
                    <div key={index} className="p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition cursor-pointer">
                      <p className="font-medium text-gray-900">{club}</p>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-8 bg-gray-50 rounded-lg border border-gray-200 border-dashed">
                  <Award className="w-12 h-12 text-gray-300 mx-auto mb-3" />
                  <p className="text-gray-500 text-sm">Not a member of any clubs yet</p>
                  <button className="mt-3 text-blue-600 font-medium hover:underline text-sm">
                    Discover clubs
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* Right Column - Sidebar */}
          <div className="space-y-6">
            {/* Account Actions */}
            <div className="bg-white rounded-xl shadow-sm p-6">
              <h3 className="text-base font-semibold text-gray-800 mb-4">Quick Actions</h3>
              <div className="space-y-2">
                {!user.isVerified && (
                  <button className="w-full px-4 py-2.5 bg-green-50 text-green-700 rounded-lg hover:bg-green-100 transition font-medium">
                    Verify Email
                  </button>
                )}
                <button className="w-full px-4 py-2.5 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition font-medium">
                  Settings
                </button>
                <button
                  onClick={logout}
                  className="w-full px-4 py-2.5 bg-red-50 text-red-600 rounded-lg hover:bg-red-100 transition font-medium"
                >
                  Logout
                </button>
              </div>
            </div>

            {/* Profile Strength */}
            <div className="bg-white rounded-xl shadow-sm p-6">
              <h3 className="text-base font-semibold text-gray-800 mb-4">Profile Strength</h3>
              <div className="mb-4">
                <div className="flex justify-between text-sm mb-2">
                  <span className="text-gray-600 font-medium">Profile Level: {strengthLevel}</span>
                  <span className="font-bold text-blue-600">{strength}%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2.5">
                  <div className="bg-blue-600 h-2.5 rounded-full transition-all duration-500" style={{ width: `${strength}%` }}></div>
                </div>
              </div>
              <ul className="space-y-3 text-sm">
                <li className="flex items-center gap-3 text-gray-700">
                  <CheckCircle className="w-5 h-5 flex-shrink-0 text-green-600" />
                  <span>Basic information added</span>
                </li>
                <li className={`flex items-center gap-3 ${user.isVerified ? 'text-gray-700' : 'text-gray-400'}`}>
                  {user.isVerified ? <CheckCircle className="w-5 h-5 flex-shrink-0 text-green-600" /> : <div className="w-5 h-5 flex-shrink-0 rounded-full border-2 border-gray-300" />}
                  <span>Verify email</span>
                </li>
                <li className={`flex items-center gap-3 ${user.courses?.length > 0 ? 'text-gray-700' : 'text-gray-400'}`}>
                  {user.courses?.length > 0 ? <CheckCircle className="w-5 h-5 flex-shrink-0 text-green-600" /> : <div className="w-5 h-5 flex-shrink-0 rounded-full border-2 border-gray-300" />}
                  <span>Add courses</span>
                </li>
                <li className={`flex items-center gap-3 ${user.clubs?.length > 0 ? 'text-gray-700' : 'text-gray-400'}`}>
                  {user.clubs?.length > 0 ? <CheckCircle className="w-5 h-5 flex-shrink-0 text-green-600" /> : <div className="w-5 h-5 flex-shrink-0 rounded-full border-2 border-gray-300" />}
                  <span>Add clubs or orgs</span>
                </li>
              </ul>
              <button className="w-full text-center text-blue-600 text-sm font-medium hover:bg-blue-50 py-2 rounded-lg transition mt-5 border-t border-gray-100 pt-3">
                Improve Your Profile
              </button>
            </div>

            {/* Connections Preview */}
            <div className="bg-white rounded-xl shadow-sm p-6">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2">
                  <Users className="w-5 h-5 text-gray-700" />
                  <h3 className="text-base font-semibold text-gray-800">Connections</h3>
                </div>
                <span className="text-sm font-semibold text-blue-600">{user.friends?.length || 0}</span>
              </div>
              {user.friends?.length > 0 ? (
                <div>
                  <div className="space-y-3 mb-3">
                    {user.friends.slice(0, 3).map((friend, index) => (
                      <div key={index} className="flex items-center gap-3 hover:bg-gray-50 p-2 -m-2 rounded-lg transition cursor-pointer">
                        <div className="w-10 h-10 rounded-full bg-blue-600 flex items-center justify-center text-white text-sm font-bold flex-shrink-0">
                          {friend.charAt(0).toUpperCase()}
                        </div>
                        <span className="text-sm font-medium text-gray-900">{friend}</span>
                      </div>
                    ))}
                  </div>
                  <button className="w-full text-center text-blue-600 text-sm font-medium hover:bg-blue-50 py-2 rounded-lg transition border-t border-gray-100 pt-3">
                    View all connections
                  </button>
                </div>
              ) : (
                <div className="text-center py-4">
                  <Users className="w-12 h-12 text-gray-300 mx-auto mb-3" />
                  <p className="text-gray-500 text-sm mb-3">Start building your network</p>
                  <button className="w-full px-4 py-2.5 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition font-medium shadow-sm">
                    Find Connections
                  </button>
                </div>
              )}
            </div>
            
          </div>
        </div>
      </div>
    </div>
  );
}