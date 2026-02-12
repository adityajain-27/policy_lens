import { useEffect } from 'react';
import { useNavigate } from 'react-router';
import { motion } from 'motion/react';
import { Eye } from 'lucide-react';

export function Splash() {
  const navigate = useNavigate();

  const handleGetStarted = () => {
    // Check if user has already completed onboarding
    const userProfile = localStorage.getItem('policyLensProfile');
    if (userProfile) {
      navigate('/app');
    } else {
      navigate('/onboarding');
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-4" style={{ background: 'linear-gradient(135deg, #1E3A8A 0%, #2563EB 100%)' }}>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-center text-white"
      >
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.2, type: 'spring', stiffness: 200 }}
          className="flex items-center justify-center mb-6"
        >
          <div className="bg-white/10 backdrop-blur-sm p-6 rounded-3xl">
            <Eye className="size-16" strokeWidth={1.5} />
          </div>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="mb-3"
        >
          PolicyLens
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
          className="text-white/80 mb-12 text-lg"
        >
          Clarity in Government Policies
        </motion.p>

        <motion.button
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={handleGetStarted}
          className="bg-white text-[#1E3A8A] px-8 py-4 rounded-xl shadow-lg hover:shadow-xl transition-shadow"
          style={{ fontWeight: 600, fontSize: '16px' }}
        >
          Get Started
        </motion.button>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
          className="mt-12 text-white/60 caption"
        >
          Powered by AI Retrieval System
        </motion.div>
      </motion.div>
    </div>
  );
}
