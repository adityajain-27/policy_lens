import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router';
import { motion } from 'motion/react';
import { Search, Bookmark, ExternalLink, CheckCircle2 } from 'lucide-react';
import { mockPolicies } from '../data/mockData';
import { Policy, UserProfile } from '../types';

export function Home() {
  const navigate = useNavigate();
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedFilter, setSelectedFilter] = useState<string>('All');
  const [savedPolicies, setSavedPolicies] = useState<string[]>([]);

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

  const toggleSave = (policyId: string) => {
    const newSaved = savedPolicies.includes(policyId)
      ? savedPolicies.filter(id => id !== policyId)
      : [...savedPolicies, policyId];
    
    setSavedPolicies(newSaved);
    localStorage.setItem('savedPolicies', JSON.stringify(newSaved));
  };

  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return 'Good Morning';
    if (hour < 17) return 'Good Afternoon';
    return 'Good Evening';
  };

  const filters = ['All', ...(profile?.interests || []), 'Saved'];

  const filteredPolicies = mockPolicies.filter(policy => {
    const matchesSearch = policy.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         policy.summary.toLowerCase().includes(searchQuery.toLowerCase());
    
    if (selectedFilter === 'All') return matchesSearch;
    if (selectedFilter === 'Saved') return matchesSearch && savedPolicies.includes(policy.id);
    
    return matchesSearch && (
      policy.category === selectedFilter || 
      policy.tags.includes(selectedFilter)
    );
  });

  return (
    <div className="max-w-2xl mx-auto px-4 py-6">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-6"
      >
        <h1 className="text-[#0F172A] mb-1">
          {getGreeting()}, {profile?.name || 'User'}
        </h1>
        <p className="text-[#64748B]">
          Discover policies tailored for you
        </p>
      </motion.div>

      {/* Search Bar */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="mb-6"
      >
        <div className="relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 size-5 text-[#64748B]" />
          <input
            type="text"
            placeholder="Search policies..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-12 pr-4 py-4 bg-white border border-[#E2E8F0] rounded-xl focus:outline-none focus:ring-2 focus:ring-[#2563EB] focus:border-transparent shadow-sm"
          />
        </div>
      </motion.div>

      {/* Filter Chips */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="mb-6 flex gap-2 overflow-x-auto pb-2 scrollbar-hide"
        style={{ scrollbarWidth: 'none' }}
      >
        {filters.map(filter => (
          <button
            key={filter}
            onClick={() => setSelectedFilter(filter)}
            className={`px-4 py-2 rounded-full whitespace-nowrap transition-all ${
              selectedFilter === filter
                ? 'bg-[#2563EB] text-white'
                : 'bg-white text-[#64748B] border border-[#E2E8F0] hover:border-[#2563EB]'
            }`}
            style={{ fontSize: '14px' }}
          >
            {filter}
          </button>
        ))}
      </motion.div>

      {/* Policy Cards */}
      <div className="space-y-4">
        {filteredPolicies.map((policy, index) => (
          <motion.div
            key={policy.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 + index * 0.1 }}
            className="bg-white rounded-xl p-5 shadow-sm hover:shadow-md transition-shadow border border-[#E2E8F0]"
          >
            <div className="flex justify-between items-start mb-3">
              <div className="flex-1">
                <h3 className="text-[#0F172A] mb-2" style={{ fontSize: '18px', fontWeight: 600 }}>
                  {policy.title}
                </h3>
                <p className="text-[#64748B] mb-3 line-clamp-2">
                  {policy.summary}
                </p>
              </div>
              <button
                onClick={() => toggleSave(policy.id)}
                className="ml-3 text-[#64748B] hover:text-[#2563EB] transition-colors"
              >
                <Bookmark
                  className={`size-5 ${savedPolicies.includes(policy.id) ? 'fill-[#2563EB] text-[#2563EB]' : ''}`}
                />
              </button>
            </div>

            <div className="flex flex-wrap gap-2 mb-4">
              {policy.tags.map(tag => (
                <span
                  key={tag}
                  className="px-3 py-1 bg-[#EFF6FF] text-[#2563EB] rounded-full caption"
                >
                  {tag}
                </span>
              ))}
            </div>

            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="size-4 text-[#16A34A]" />
                <span className="caption text-[#64748B]">
                  Verified • {policy.source}
                </span>
              </div>
              <span className="caption text-[#64748B]">
                Updated: {policy.lastUpdated}
              </span>
            </div>

            <div className="flex gap-3">
              <button
                onClick={() => navigate(`/app/policy/${policy.id}`)}
                className="flex-1 bg-gradient-to-r from-[#1E3A8A] to-[#2563EB] text-white py-3 rounded-lg hover:shadow-md transition-shadow"
                style={{ fontWeight: 600, fontSize: '14px' }}
              >
                View Details
              </button>
              <button
                onClick={() => navigate(`/app/eligibility/${policy.id}`)}
                className="flex-1 bg-white border-2 border-[#2563EB] text-[#2563EB] py-3 rounded-lg hover:bg-[#EFF6FF] transition-colors"
                style={{ fontWeight: 600, fontSize: '14px' }}
              >
                Check Eligibility
              </button>
            </div>
          </motion.div>
        ))}

        {filteredPolicies.length === 0 && (
          <div className="text-center py-12">
            <p className="text-[#64748B]">No policies found matching your criteria.</p>
          </div>
        )}
      </div>
    </div>
  );
}
