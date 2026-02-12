import { useState } from 'react';
import { useNavigate } from 'react-router';
import { motion } from 'motion/react';
import { ChevronLeft, Sparkles } from 'lucide-react';
import { interests, occupations, states } from '../data/mockData';
import { UserProfile } from '../types';

export function Onboarding() {
  const navigate = useNavigate();
  const [profile, setProfile] = useState<UserProfile>({
    name: '',
    age: 25,
    occupation: '',
    state: '',
    interests: []
  });

  const handleInterestToggle = (interest: string) => {
    setProfile(prev => ({
      ...prev,
      interests: prev.interests.includes(interest)
        ? prev.interests.filter(i => i !== interest)
        : [...prev.interests, interest]
    }));
  };

  const handleSubmit = () => {
    if (profile.name && profile.occupation && profile.state && profile.interests.length > 0) {
      localStorage.setItem('policyLensProfile', JSON.stringify(profile));
      navigate('/app');
    }
  };

  const isValid = profile.name && profile.occupation && profile.state && profile.interests.length > 0;

  return (
    <div className="min-h-screen bg-[#F8FAFC] pb-8">
      <div className="max-w-2xl mx-auto px-4 py-6">
        <button
          onClick={() => navigate('/')}
          className="flex items-center gap-2 text-[#64748B] mb-6 hover:text-[#0F172A] transition-colors"
        >
          <ChevronLeft className="size-5" />
          <span>Back</span>
        </button>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-xl p-8 shadow-sm"
        >
          <div className="flex items-center gap-3 mb-8">
            <div className="bg-gradient-to-r from-[#1E3A8A] to-[#2563EB] p-3 rounded-xl">
              <Sparkles className="size-6 text-white" />
            </div>
            <div>
              <h2 className="text-[#0F172A]">Tell us about yourself</h2>
              <p className="text-[#64748B] caption mt-1">
                Help us personalize your policy recommendations
              </p>
            </div>
          </div>

          <div className="space-y-6">
            {/* Name */}
            <div>
              <label className="block text-[#0F172A] mb-2" style={{ fontWeight: 500 }}>
                Name
              </label>
              <input
                type="text"
                value={profile.name}
                onChange={(e) => setProfile({ ...profile, name: e.target.value })}
                placeholder="Enter your name"
                className="w-full px-4 py-3 border border-[#E2E8F0] rounded-xl focus:outline-none focus:ring-2 focus:ring-[#2563EB] focus:border-transparent"
              />
            </div>

            {/* Age */}
            <div>
              <label className="block text-[#0F172A] mb-2" style={{ fontWeight: 500 }}>
                Age
              </label>
              <input
                type="number"
                value={profile.age}
                onChange={(e) => setProfile({ ...profile, age: parseInt(e.target.value) || 0 })}
                className="w-full px-4 py-3 border border-[#E2E8F0] rounded-xl focus:outline-none focus:ring-2 focus:ring-[#2563EB] focus:border-transparent"
              />
            </div>

            {/* Occupation */}
            <div>
              <label className="block text-[#0F172A] mb-2" style={{ fontWeight: 500 }}>
                Occupation
              </label>
              <select
                value={profile.occupation}
                onChange={(e) => setProfile({ ...profile, occupation: e.target.value })}
                className="w-full px-4 py-3 border border-[#E2E8F0] rounded-xl focus:outline-none focus:ring-2 focus:ring-[#2563EB] focus:border-transparent bg-white"
              >
                <option value="">Select your occupation</option>
                {occupations.map(occ => (
                  <option key={occ} value={occ}>{occ}</option>
                ))}
              </select>
            </div>

            {/* State */}
            <div>
              <label className="block text-[#0F172A] mb-2" style={{ fontWeight: 500 }}>
                State
              </label>
              <select
                value={profile.state}
                onChange={(e) => setProfile({ ...profile, state: e.target.value })}
                className="w-full px-4 py-3 border border-[#E2E8F0] rounded-xl focus:outline-none focus:ring-2 focus:ring-[#2563EB] focus:border-transparent bg-white"
              >
                <option value="">Select your state</option>
                {states.map(state => (
                  <option key={state} value={state}>{state}</option>
                ))}
              </select>
            </div>

            {/* Interests */}
            <div>
              <label className="block text-[#0F172A] mb-3" style={{ fontWeight: 500 }}>
                Interests (Select all that apply)
              </label>
              <div className="flex flex-wrap gap-2">
                {interests.map(interest => (
                  <motion.button
                    key={interest}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => handleInterestToggle(interest)}
                    className={`px-4 py-2 rounded-full border-2 transition-all ${
                      profile.interests.includes(interest)
                        ? 'bg-[#2563EB] border-[#2563EB] text-white'
                        : 'bg-white border-[#E2E8F0] text-[#64748B] hover:border-[#2563EB]'
                    }`}
                    style={{ fontSize: '14px' }}
                  >
                    {interest}
                  </motion.button>
                ))}
              </div>
            </div>
          </div>

          <motion.button
            whileHover={{ scale: isValid ? 1.02 : 1 }}
            whileTap={{ scale: isValid ? 0.98 : 1 }}
            onClick={handleSubmit}
            disabled={!isValid}
            className={`w-full mt-8 py-4 rounded-xl transition-all ${
              isValid
                ? 'bg-gradient-to-r from-[#1E3A8A] to-[#2563EB] text-white shadow-lg hover:shadow-xl'
                : 'bg-[#E2E8F0] text-[#94A3B8] cursor-not-allowed'
            }`}
            style={{ fontWeight: 600 }}
          >
            Generate My Policies
          </motion.button>
        </motion.div>
      </div>
    </div>
  );
}
