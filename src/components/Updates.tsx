import { motion } from 'motion/react';
import { Bell, Calendar, ExternalLink, ArrowRight } from 'lucide-react';
import { mockUpdates } from '../data/mockData';
import { useNavigate } from 'react-router';

export function Updates() {
  const navigate = useNavigate();

  const getTagStyle = (tag: string) => {
    switch (tag) {
      case 'New Policy':
        return 'bg-[#ECFDF5] text-[#10B981] border-[#A7F3D0]';
      case 'Amendment':
        return 'bg-[#FFF7ED] text-[#F59E0B] border-[#FCD34D]';
      case 'Notice':
        return 'bg-[#EFF6FF] text-[#2563EB] border-[#BFDBFE]';
      default:
        return 'bg-[#F1F5F9] text-[#64748B] border-[#CBD5E1]';
    }
  };

  return (
    <div className="max-w-2xl mx-auto px-4 py-6 pb-24">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-6"
      >
        <h1 className="text-[#0F172A] mb-2">Government Updates</h1>
        <p className="text-[#64748B]">
          Latest news and notifications from official sources
        </p>
      </motion.div>

      <div className="space-y-4">
        {mockUpdates.map((update, index) => (
          <motion.div
            key={update.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className="bg-white rounded-xl p-5 shadow-sm border border-[#E2E8F0] hover:shadow-md transition-shadow"
          >
            {/* Tag */}
            <div className="mb-3">
              <span
                className={`inline-block px-3 py-1 rounded-full border caption ${getTagStyle(update.tag)}`}
                style={{ fontWeight: 600 }}
              >
                {update.tag}
              </span>
            </div>

            {/* Title */}
            <h3 className="text-[#0F172A] mb-2" style={{ fontSize: '18px', fontWeight: 600 }}>
              {update.title}
            </h3>

            {/* Summary */}
            <p className="text-[#64748B] mb-4 leading-relaxed">
              {update.summary}
            </p>

            {/* Meta Info */}
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4 text-[#94A3B8] caption">
                <div className="flex items-center gap-1">
                  <ExternalLink className="size-4" />
                  <span>{update.source}</span>
                </div>
                <div className="flex items-center gap-1">
                  <Calendar className="size-4" />
                  <span>{update.date}</span>
                </div>
              </div>

              {update.policyId && (
                <button
                  onClick={() => navigate(`/app/policy/${update.policyId}`)}
                  className="flex items-center gap-1 text-[#2563EB] hover:text-[#1E40AF] transition-colors caption"
                  style={{ fontWeight: 600 }}
                >
                  View Policy
                  <ArrowRight className="size-4" />
                </button>
              )}
            </div>
          </motion.div>
        ))}

        {mockUpdates.length === 0 && (
          <div className="text-center py-12">
            <Bell className="size-12 text-[#CBD5E1] mx-auto mb-4" />
            <p className="text-[#64748B]">No updates available at this time.</p>
          </div>
        )}
      </div>

      {/* Info Footer */}
      <div className="mt-8 bg-[#F0F9FF] border border-[#BFDBFE] rounded-xl p-4">
        <div className="flex items-start gap-3">
          <Bell className="size-5 text-[#2563EB] flex-shrink-0 mt-0.5" />
          <div>
            <p className="text-[#1E40AF] caption" style={{ fontWeight: 600 }}>
              Stay Updated
            </p>
            <p className="text-[#1E40AF] caption mt-1">
              All updates are sourced from official government channels including PIB, Ministry websites, and authorized portals.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
