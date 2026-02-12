import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router';
import { motion } from 'motion/react';
import { User, Edit2, Bookmark, LogOut, MapPin, Briefcase, Calendar, Heart } from 'lucide-react';
import { UserProfile } from '../types';
import { mockPolicies } from '../data/mockData';

export function Profile() {
  const navigate = useNavigate();
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [savedPolicies, setSavedPolicies] = useState<string[]>([]);
  const [isEditing, setIsEditing] = useState(false);

  useEffect(() => {
    const storedProfile = localStorage.getItem('policyLensProfile');
    if (storedProfile) {
      setProfile(JSON.parse(storedProfile));
    }

    const saved = localStorage.getItem('savedPolicies');
    if (saved) {
      setSavedPolicies(JSON.parse(saved));
    }
  }, []);

  const handleLogout = () => {
    if (confirm('Are you sure you want to logout?')) {
      localStorage.removeItem('policyLensProfile');
      localStorage.removeItem('savedPolicies');
      navigate('/');
    }
  };

  const savedPolicyDetails = mockPolicies.filter(p => savedPolicies.includes(p.id));

  if (!profile) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-6">
        <p className="text-[#64748B]">Loading profile...</p>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto px-4 py-6 pb-24">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-6"
      >
        <h1 className="text-[#0F172A]">Profile</h1>
      </motion.div>

      {/* Profile Card */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-gradient-to-r from-[#1E3A8A] to-[#2563EB] rounded-xl p-6 mb-6 text-white shadow-lg"
      >
        <div className="flex items-start justify-between mb-4">
          <div className="flex items-center gap-4">
            <div className="size-16 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center">
              <User className="size-8" />
            </div>
            <div>
              <h2 className="text-white mb-1">{profile.name}</h2>
              <p className="text-white/80 caption">{profile.occupation}</p>
            </div>
          </div>
          <button
            onClick={() => setIsEditing(!isEditing)}
            className="bg-white/20 backdrop-blur-sm p-2 rounded-lg hover:bg-white/30 transition-colors"
          >
            <Edit2 className="size-5" />
          </button>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="flex items-center gap-2">
            <Calendar className="size-4 text-white/80" />
            <span className="caption text-white/90">{profile.age} years old</span>
          </div>
          <div className="flex items-center gap-2">
            <MapPin className="size-4 text-white/80" />
            <span className="caption text-white/90">{profile.state}</span>
          </div>
        </div>
      </motion.div>

      {/* Interests */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="bg-white rounded-xl p-5 shadow-sm border border-[#E2E8F0] mb-6"
      >
        <div className="flex items-center gap-2 mb-4">
          <Heart className="size-5 text-[#2563EB]" />
          <h3 className="text-[#0F172A]" style={{ fontSize: '16px', fontWeight: 600 }}>
            Your Interests
          </h3>
        </div>
        <div className="flex flex-wrap gap-2">
          {profile.interests.map(interest => (
            <span
              key={interest}
              className="px-3 py-2 bg-[#EFF6FF] text-[#2563EB] rounded-full caption"
              style={{ fontWeight: 500 }}
            >
              {interest}
            </span>
          ))}
        </div>
      </motion.div>

      {/* Saved Policies */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="bg-white rounded-xl p-5 shadow-sm border border-[#E2E8F0] mb-6"
      >
        <div className="flex items-center gap-2 mb-4">
          <Bookmark className="size-5 text-[#2563EB]" />
          <h3 className="text-[#0F172A]" style={{ fontSize: '16px', fontWeight: 600 }}>
            Saved Policies ({savedPolicyDetails.length})
          </h3>
        </div>

        {savedPolicyDetails.length > 0 ? (
          <div className="space-y-3">
            {savedPolicyDetails.map(policy => (
              <div
                key={policy.id}
                onClick={() => navigate(`/app/policy/${policy.id}`)}
                className="flex items-center justify-between p-3 bg-[#F8FAFC] rounded-lg hover:bg-[#F1F5F9] transition-colors cursor-pointer group"
              >
                <div className="flex-1">
                  <p className="text-[#0F172A] group-hover:text-[#2563EB] transition-colors" style={{ fontWeight: 500 }}>
                    {policy.title}
                  </p>
                  <div className="flex gap-2 mt-1">
                    {policy.tags.slice(0, 2).map(tag => (
                      <span key={tag} className="caption text-[#64748B]">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
                <div className="text-[#64748B] group-hover:text-[#2563EB] transition-colors">
                  →
                </div>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-[#64748B] caption text-center py-4">
            No saved policies yet. Start exploring and bookmark policies that interest you!
          </p>
        )}
      </motion.div>

      {/* Action Buttons */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="space-y-3"
      >
        <button
          onClick={() => navigate('/onboarding')}
          className="w-full bg-white border-2 border-[#2563EB] text-[#2563EB] py-4 rounded-xl hover:bg-[#EFF6FF] transition-colors flex items-center justify-center gap-2"
          style={{ fontWeight: 600 }}
        >
          <Edit2 className="size-5" />
          Edit Profile
        </button>

        <button
          onClick={handleLogout}
          className="w-full bg-white border-2 border-[#E2E8F0] text-[#DC2626] py-4 rounded-xl hover:border-[#DC2626] hover:bg-[#FEF2F2] transition-colors flex items-center justify-center gap-2"
          style={{ fontWeight: 600 }}
        >
          <LogOut className="size-5" />
          Logout
        </button>
      </motion.div>

      {/* App Info */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.4 }}
        className="mt-8 text-center"
      >
        <p className="caption text-[#94A3B8] mb-1">PolicyLens v1.0</p>
        <p className="caption text-[#CBD5E1]">Powered by AI Retrieval System</p>
      </motion.div>
    </div>
  );
}
