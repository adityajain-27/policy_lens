import { useParams, useNavigate } from 'react-router';
import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { ChevronLeft, CheckCircle2, XCircle, AlertCircle, ExternalLink } from 'lucide-react';
import { mockPolicies } from '../data/mockData';
import { UserProfile } from '../types';

type EligibilityStatus = 'eligible' | 'not-eligible' | 'partial';

export function EligibilityChecker() {
  const { id } = useParams();
  const navigate = useNavigate();
  const policy = mockPolicies.find(p => p.id === id);
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [status, setStatus] = useState<EligibilityStatus | null>(null);
  const [reason, setReason] = useState<string>('');
  const [checking, setChecking] = useState(false);

  useEffect(() => {
    const storedProfile = localStorage.getItem('policyLensProfile');
    if (storedProfile) {
      setProfile(JSON.parse(storedProfile));
    }
  }, []);

  const checkEligibility = () => {
    if (!policy || !profile) return;

    setChecking(true);

    // Simulate AI processing
    setTimeout(() => {
      // Simple eligibility logic based on policy type
      let eligibilityStatus: EligibilityStatus;
      let eligibilityReason: string;

      if (policy.id === '1') {
        // PM-YASASVI - Education scholarship
        if (profile.age >= 14 && profile.age <= 18) {
          eligibilityStatus = 'eligible';
          eligibilityReason = 'You meet the age criteria (14-18 years) for this scholarship. Your profile indicates interest in education, making you a strong candidate. Please ensure you have the required documents including income certificate showing annual family income below ₹2.5 lakh.';
        } else {
          eligibilityStatus = 'not-eligible';
          eligibilityReason = 'Unfortunately, you do not meet the age criteria for this scheme. PM-YASASVI is specifically for students in classes 9 and 10 (typically ages 14-18). Please explore other education-related schemes that may be suitable for your age group.';
        }
      } else if (policy.id === '2') {
        // Startup India
        if (profile.occupation === 'Business Owner' || profile.occupation === 'Self-Employed') {
          eligibilityStatus = 'eligible';
          eligibilityReason = 'Your occupation aligns well with this scheme. As a business owner/self-employed individual, you can apply for seed funding if your startup is DPIIT recognized and incorporated within the last 2 years. Ensure you have a solid business plan and innovative idea.';
        } else {
          eligibilityStatus = 'partial';
          eligibilityReason = 'While you may not currently own a business, you can still apply if you plan to start a startup. You would need to first incorporate your startup and get DPIIT recognition before applying for the seed fund.';
        }
      } else if (policy.id === '3') {
        // Ayushman Bharat
        eligibilityStatus = 'partial';
        eligibilityReason = 'Eligibility for PM-JAY is primarily based on the SECC 2011 database. Please check your eligibility status on the official portal using your mobile number or Aadhaar. If your family is listed in the SECC database under deprived categories, you will be eligible for ₹5 lakh health coverage.';
      } else if (policy.id === '4') {
        // PM Kisan
        if (profile.occupation === 'Farmer') {
          eligibilityStatus = 'eligible';
          eligibilityReason = 'As a farmer, you are likely eligible for PM-KISAN. You need to have cultivable land in your name. The scheme provides ₹6,000 per year in three installments. Please register on the official portal with your land records and Aadhaar.';
        } else {
          eligibilityStatus = 'not-eligible';
          eligibilityReason = 'PM-KISAN is specifically for landholding farmer families. Since your occupation is not listed as farmer, you may not be eligible unless you own cultivable agricultural land.';
        }
      } else if (policy.id === '5') {
        // Stand Up India
        if (profile.occupation === 'Unemployed' || profile.occupation === 'Self-Employed') {
          eligibilityStatus = 'eligible';
          eligibilityReason = 'You appear to be a good candidate for Stand Up India scheme. This scheme provides loans between ₹10 lakh and ₹1 crore for setting up greenfield enterprises in manufacturing, services, or trading sectors. Women entrepreneurs and SC/ST categories receive priority.';
        } else {
          eligibilityStatus = 'partial';
          eligibilityReason = 'You can still apply for Stand Up India if you plan to start a new business (greenfield enterprise). The scheme is particularly beneficial for women and SC/ST entrepreneurs. You would need to prepare a detailed project report.';
        }
      } else if (policy.id === '6') {
        // NPS Traders
        if (profile.age >= 18 && profile.age <= 40 && (profile.occupation === 'Business Owner' || profile.occupation === 'Self-Employed')) {
          eligibilityStatus = 'eligible';
          eligibilityReason = 'You meet the age criteria (18-40 years) and occupation requirement for NPS Traders. If your annual turnover is below ₹1.5 crore and you are not an income tax payer, you can enroll for assured pension of ₹3,000 per month after 60 years.';
        } else if (profile.age > 40) {
          eligibilityStatus = 'not-eligible';
          eligibilityReason = 'Unfortunately, the maximum age for enrollment in NPS Traders is 40 years. However, you may explore other pension schemes like Atal Pension Yojana which has different age criteria.';
        } else {
          eligibilityStatus = 'partial';
          eligibilityReason = 'You meet the age criteria, but this scheme is specifically for traders and self-employed persons. If you plan to engage in trading activities, you can enroll once your business is registered.';
        }
      } else {
        eligibilityStatus = 'partial';
        eligibilityReason = 'Based on your profile, you may be eligible for this scheme. Please review the detailed eligibility criteria and ensure you have all required documents. We recommend verifying your specific case on the official portal or consulting with relevant authorities.';
      }

      setStatus(eligibilityStatus);
      setReason(eligibilityReason);
      setChecking(false);
    }, 1500);
  };

  useEffect(() => {
    if (policy && profile) {
      checkEligibility();
    }
  }, [policy, profile]);

  if (!policy) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-6">
        <p className="text-[#64748B]">Policy not found</p>
      </div>
    );
  }

  if (!profile) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-6">
        <p className="text-[#64748B]">Please complete your profile first</p>
      </div>
    );
  }

  const getStatusConfig = () => {
    switch (status) {
      case 'eligible':
        return {
          icon: <CheckCircle2 className="size-16 text-[#16A34A]" />,
          title: 'You are Eligible!',
          bgColor: 'bg-[#F0FDF4]',
          borderColor: 'border-[#86EFAC]',
          textColor: 'text-[#16A34A]'
        };
      case 'not-eligible':
        return {
          icon: <XCircle className="size-16 text-[#DC2626]" />,
          title: 'Not Eligible',
          bgColor: 'bg-[#FEF2F2]',
          borderColor: 'border-[#FCA5A5]',
          textColor: 'text-[#DC2626]'
        };
      case 'partial':
        return {
          icon: <AlertCircle className="size-16 text-[#F59E0B]" />,
          title: 'Partially Eligible',
          bgColor: 'bg-[#FFFBEB]',
          borderColor: 'border-[#FCD34D]',
          textColor: 'text-[#F59E0B]'
        };
      default:
        return null;
    }
  };

  const statusConfig = getStatusConfig();

  return (
    <div className="max-w-2xl mx-auto px-4 py-6 pb-24">
      {/* Header */}
      <div className="flex items-center mb-6">
        <button
          onClick={() => navigate(`/app/policy/${policy.id}`)}
          className="flex items-center gap-2 text-[#64748B] hover:text-[#0F172A] transition-colors"
        >
          <ChevronLeft className="size-5" />
          <span>Back to Policy</span>
        </button>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <h1 className="text-[#0F172A] mb-2">Eligibility Check</h1>
        <p className="text-[#64748B] mb-6">{policy.title}</p>

        {/* Profile Summary */}
        <div className="bg-white rounded-xl p-5 shadow-sm border border-[#E2E8F0] mb-6">
          <h3 className="text-[#0F172A] mb-4" style={{ fontSize: '16px', fontWeight: 600 }}>
            Your Profile
          </h3>
          <div className="grid grid-cols-2 gap-4 text-[#64748B]">
            <div>
              <span className="caption text-[#94A3B8]">Age</span>
              <p style={{ fontWeight: 500 }}>{profile.age} years</p>
            </div>
            <div>
              <span className="caption text-[#94A3B8]">Occupation</span>
              <p style={{ fontWeight: 500 }}>{profile.occupation}</p>
            </div>
            <div>
              <span className="caption text-[#94A3B8]">State</span>
              <p style={{ fontWeight: 500 }}>{profile.state}</p>
            </div>
            <div>
              <span className="caption text-[#94A3B8]">Interests</span>
              <p style={{ fontWeight: 500 }}>{profile.interests.slice(0, 2).join(', ')}</p>
            </div>
          </div>
        </div>

        {/* Checking Animation or Result */}
        {checking ? (
          <div className="bg-white rounded-xl p-12 shadow-sm border border-[#E2E8F0] text-center">
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
              className="inline-block"
            >
              <div className="size-16 border-4 border-[#E2E8F0] border-t-[#2563EB] rounded-full" />
            </motion.div>
            <p className="text-[#64748B] mt-4">Analyzing your eligibility...</p>
          </div>
        ) : status && statusConfig ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className={`${statusConfig.bgColor} border-2 ${statusConfig.borderColor} rounded-xl p-8 mb-6`}
          >
            <div className="flex flex-col items-center mb-6">
              {statusConfig.icon}
              <h2 className={`${statusConfig.textColor} mt-4`}>
                {statusConfig.title}
              </h2>
            </div>

            <div className="bg-white rounded-lg p-5">
              <h3 className="text-[#0F172A] mb-3" style={{ fontSize: '16px', fontWeight: 600 }}>
                Analysis
              </h3>
              <p className="text-[#64748B] leading-relaxed">{reason}</p>
            </div>
          </motion.div>
        ) : null}

        {/* Action Buttons */}
        {!checking && status && (
          <div className="space-y-3">
            {status === 'eligible' && (
              <a
                href={policy.officialLink}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full bg-gradient-to-r from-[#1E3A8A] to-[#2563EB] text-white py-4 rounded-xl shadow-lg hover:shadow-xl transition-shadow flex items-center justify-center gap-2"
                style={{ fontWeight: 600 }}
              >
                Apply Now
                <ExternalLink className="size-5" />
              </a>
            )}

            <button
              onClick={() => navigate(`/app/policy/${policy.id}`)}
              className="w-full bg-white border-2 border-[#E2E8F0] text-[#64748B] py-4 rounded-xl hover:border-[#2563EB] hover:text-[#2563EB] transition-colors"
              style={{ fontWeight: 600 }}
            >
              View Full Policy Details
            </button>

            <button
              onClick={() => navigate('/app/profile')}
              className="w-full bg-white border-2 border-[#E2E8F0] text-[#64748B] py-4 rounded-xl hover:border-[#2563EB] hover:text-[#2563EB] transition-colors"
              style={{ fontWeight: 600 }}
            >
              Update Profile
            </button>
          </div>
        )}

        {/* Disclaimer */}
        <div className="mt-6 bg-[#F8FAFC] rounded-lg p-4 border border-[#E2E8F0]">
          <p className="caption text-[#64748B] text-center">
            This is an AI-powered preliminary assessment. For final eligibility confirmation, please verify on the official government portal.
          </p>
        </div>
      </motion.div>
    </div>
  );
}
