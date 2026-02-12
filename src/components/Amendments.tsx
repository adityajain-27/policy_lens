import { motion } from 'motion/react';
import { FileEdit, ChevronRight, Calendar } from 'lucide-react';
import { mockPolicies } from '../data/mockData';
import { useNavigate } from 'react-router';

export function Amendments() {
  const navigate = useNavigate();

  // Get all policies with amendments
  const policiesWithAmendments = mockPolicies.filter(p => p.amendments && p.amendments.length > 0);

  return (
    <div className="max-w-2xl mx-auto px-4 py-6 pb-24">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-6"
      >
        <h1 className="text-[#0F172A] mb-2">Policy Amendments</h1>
        <p className="text-[#64748B]">
          Track changes and updates to government policies
        </p>
      </motion.div>

      <div className="space-y-6">
        {policiesWithAmendments.map((policy, policyIndex) => (
          <motion.div
            key={policy.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: policyIndex * 0.1 }}
            className="bg-white rounded-xl p-5 shadow-sm border border-[#E2E8F0]"
          >
            {/* Policy Header */}
            <div
              onClick={() => navigate(`/app/policy/${policy.id}`)}
              className="flex items-start justify-between mb-5 cursor-pointer group"
            >
              <div className="flex-1">
                <h3 className="text-[#0F172A] mb-1 group-hover:text-[#2563EB] transition-colors" style={{ fontSize: '18px', fontWeight: 600 }}>
                  {policy.title}
                </h3>
                <div className="flex flex-wrap gap-2">
                  {policy.tags.map(tag => (
                    <span
                      key={tag}
                      className="px-2 py-1 bg-[#EFF6FF] text-[#2563EB] rounded caption"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
              <ChevronRight className="size-5 text-[#64748B] group-hover:text-[#2563EB] transition-colors" />
            </div>

            {/* Timeline */}
            <div className="relative">
              {policy.amendments?.map((amendment, index) => (
                <div key={amendment.id} className="relative pb-6 last:pb-0">
                  {/* Timeline Line */}
                  {index < (policy.amendments?.length || 0) - 1 && (
                    <div className="absolute left-4 top-10 bottom-0 w-0.5 bg-[#E2E8F0]" />
                  )}

                  {/* Timeline Node */}
                  <div className="flex gap-4">
                    <div className="relative flex-shrink-0">
                      <div className="size-8 bg-gradient-to-r from-[#1E3A8A] to-[#2563EB] rounded-full flex items-center justify-center">
                        <FileEdit className="size-4 text-white" />
                      </div>
                    </div>

                    {/* Amendment Content */}
                    <div className="flex-1 pt-1">
                      <div className="flex items-center gap-2 mb-2">
                        <h4 className="text-[#0F172A]" style={{ fontSize: '16px', fontWeight: 600 }}>
                          {amendment.title}
                        </h4>
                        <span className="caption text-[#64748B] flex items-center gap-1">
                          <Calendar className="size-3" />
                          {amendment.date}
                        </span>
                      </div>

                      <div className="bg-[#F8FAFC] rounded-lg p-4 border border-[#E2E8F0]">
                        <p className="caption text-[#64748B] mb-2" style={{ fontWeight: 600 }}>
                          What Changed:
                        </p>
                        <ul className="space-y-2">
                          {amendment.changes.map((change, changeIndex) => (
                            <li key={changeIndex} className="flex gap-2 text-[#64748B] caption">
                              <span className="text-[#2563EB]">•</span>
                              <span>{change}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        ))}

        {policiesWithAmendments.length === 0 && (
          <div className="text-center py-12">
            <FileEdit className="size-12 text-[#CBD5E1] mx-auto mb-4" />
            <p className="text-[#64748B]">No amendments available at this time.</p>
          </div>
        )}
      </div>
    </div>
  );
}
