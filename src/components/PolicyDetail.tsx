import { useParams, useNavigate } from 'react-router';
import { motion } from 'motion/react';
import {
  ChevronLeft,
  CheckCircle2,
  ExternalLink,
  Share2,
  Bookmark,
  Calendar,
  FileText,
  Award,
  ClipboardList,
  MapPin
} from 'lucide-react';
import { mockPolicies } from '../data/mockData';
import { useState, useEffect } from 'react';

export function PolicyDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const policy = mockPolicies.find(p => p.id === id);
  const [savedPolicies, setSavedPolicies] = useState<string[]>([]);

  useEffect(() => {
    const saved = localStorage.getItem('savedPolicies');
    if (saved) {
      setSavedPolicies(JSON.parse(saved));
    }
  }, []);

  const toggleSave = () => {
    if (!policy) return;
    
    const newSaved = savedPolicies.includes(policy.id)
      ? savedPolicies.filter(pid => pid !== policy.id)
      : [...savedPolicies, policy.id];
    
    setSavedPolicies(newSaved);
    localStorage.setItem('savedPolicies', JSON.stringify(newSaved));
  };

  const handleShare = async () => {
    if (navigator.share && policy) {
      try {
        await navigator.share({
          title: policy.title,
          text: policy.summary,
          url: window.location.href
        });
      } catch (err) {
        console.log('Share cancelled');
      }
    }
  };

  if (!policy) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-6">
        <p className="text-[#64748B]">Policy not found</p>
      </div>
    );
  }

  const isSaved = savedPolicies.includes(policy.id);

  return (
    <div className="max-w-2xl mx-auto px-4 py-6 pb-24">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <button
          onClick={() => navigate('/app')}
          className="flex items-center gap-2 text-[#64748B] hover:text-[#0F172A] transition-colors"
        >
          <ChevronLeft className="size-5" />
          <span>Back</span>
        </button>

        <div className="flex gap-3">
          <button
            onClick={handleShare}
            className="p-2 hover:bg-[#F1F5F9] rounded-lg transition-colors"
          >
            <Share2 className="size-5 text-[#64748B]" />
          </button>
          <button
            onClick={toggleSave}
            className="p-2 hover:bg-[#F1F5F9] rounded-lg transition-colors"
          >
            <Bookmark
              className={`size-5 ${isSaved ? 'fill-[#2563EB] text-[#2563EB]' : 'text-[#64748B]'}`}
            />
          </button>
        </div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        {/* Title Section */}
        <div className="mb-6">
          <h1 className="text-[#0F172A] mb-3">{policy.title}</h1>
          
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

          <div className="flex items-center gap-4 text-[#64748B] caption mb-4">
            <div className="flex items-center gap-2">
              <CheckCircle2 className="size-4 text-[#16A34A]" />
              <span>Verified Source</span>
            </div>
            <div className="flex items-center gap-2">
              <Calendar className="size-4" />
              <span>Updated: {policy.lastUpdated}</span>
            </div>
          </div>

          <div className="bg-[#F0F9FF] border border-[#BFDBFE] rounded-lg p-3 caption text-[#1E40AF]">
            <span style={{ fontWeight: 600 }}>Source:</span> {policy.source}
          </div>
        </div>

        {/* Overview */}
        <section className="bg-white rounded-xl p-6 shadow-sm border border-[#E2E8F0] mb-4">
          <div className="flex items-center gap-3 mb-4">
            <div className="bg-[#EFF6FF] p-2 rounded-lg">
              <FileText className="size-5 text-[#2563EB]" />
            </div>
            <h2 className="text-[#0F172A]">Overview</h2>
          </div>
          <p className="text-[#64748B] leading-relaxed">{policy.overview}</p>
        </section>

        {/* Eligibility */}
        <section className="bg-white rounded-xl p-6 shadow-sm border border-[#E2E8F0] mb-4">
          <div className="flex items-center gap-3 mb-4">
            <div className="bg-[#F0FDF4] p-2 rounded-lg">
              <CheckCircle2 className="size-5 text-[#16A34A]" />
            </div>
            <h2 className="text-[#0F172A]">Eligibility Criteria</h2>
          </div>
          <ul className="space-y-3">
            {policy.eligibility.map((item, index) => (
              <li key={index} className="flex gap-3 text-[#64748B]">
                <CheckCircle2 className="size-5 text-[#16A34A] flex-shrink-0 mt-0.5" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </section>

        {/* Benefits */}
        <section className="bg-white rounded-xl p-6 shadow-sm border border-[#E2E8F0] mb-4">
          <div className="flex items-center gap-3 mb-4">
            <div className="bg-[#FFF7ED] p-2 rounded-lg">
              <Award className="size-5 text-[#F59E0B]" />
            </div>
            <h2 className="text-[#0F172A]">Benefits</h2>
          </div>
          <ul className="space-y-3">
            {policy.benefits.map((item, index) => (
              <li key={index} className="flex gap-3 text-[#64748B]">
                <Award className="size-5 text-[#F59E0B] flex-shrink-0 mt-0.5" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </section>

        {/* Documents Required */}
        <section className="bg-white rounded-xl p-6 shadow-sm border border-[#E2E8F0] mb-4">
          <div className="flex items-center gap-3 mb-4">
            <div className="bg-[#F5F3FF] p-2 rounded-lg">
              <ClipboardList className="size-5 text-[#7C3AED]" />
            </div>
            <h2 className="text-[#0F172A]">Documents Required</h2>
          </div>
          <ul className="space-y-3">
            {policy.documentsRequired.map((item, index) => (
              <li key={index} className="flex gap-3 text-[#64748B]">
                <div className="size-2 bg-[#7C3AED] rounded-full flex-shrink-0 mt-2" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </section>

        {/* Application Process */}
        <section className="bg-white rounded-xl p-6 shadow-sm border border-[#E2E8F0] mb-4">
          <div className="flex items-center gap-3 mb-4">
            <div className="bg-[#ECFDF5] p-2 rounded-lg">
              <MapPin className="size-5 text-[#10B981]" />
            </div>
            <h2 className="text-[#0F172A]">Application Process</h2>
          </div>
          <ol className="space-y-4">
            {policy.applicationProcess.map((step, index) => (
              <li key={index} className="flex gap-4">
                <div className="flex-shrink-0 size-8 bg-gradient-to-r from-[#1E3A8A] to-[#2563EB] text-white rounded-full flex items-center justify-center" style={{ fontWeight: 600, fontSize: '14px' }}>
                  {index + 1}
                </div>
                <p className="text-[#64748B] pt-1">{step}</p>
              </li>
            ))}
          </ol>
        </section>

        {/* CTA Buttons */}
        <div className="space-y-3">
          <button
            onClick={() => navigate(`/app/eligibility/${policy.id}`)}
            className="w-full bg-gradient-to-r from-[#1E3A8A] to-[#2563EB] text-white py-4 rounded-xl shadow-lg hover:shadow-xl transition-shadow"
            style={{ fontWeight: 600 }}
          >
            Check My Eligibility
          </button>

          <a
            href={policy.officialLink}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full bg-white border-2 border-[#2563EB] text-[#2563EB] py-4 rounded-xl hover:bg-[#EFF6FF] transition-colors flex items-center justify-center gap-2"
            style={{ fontWeight: 600 }}
          >
            Visit Official Website
            <ExternalLink className="size-5" />
          </a>
        </div>

        {/* Powered by AI Badge */}
        <div className="mt-6 text-center">
          <span className="caption text-[#64748B]">
            Powered by AI Retrieval System
          </span>
        </div>
      </motion.div>
    </div>
  );
}
