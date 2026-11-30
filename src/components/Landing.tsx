import React from 'react';
import { 
  ShieldCheck, 
  Zap, 
  MessageSquare, 
  ArrowRight,
  Globe,
  Lock,
  Search
} from 'lucide-react';
import { motion } from 'motion/react';
import { Logo } from './Logo';

interface LandingProps {
  onGetStarted: () => void;
}

export const Landing: React.FC<LandingProps> = ({ onGetStarted }) => {
  return (
    <div className="space-y-20 pb-20">
      {/* Hero Section */}
      <section className="relative overflow-hidden pt-10">
        <div className="max-w-4xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="flex items-center gap-4 mb-6">
              <Logo size={48} />
              <span className="inline-block px-4 py-1.5 text-xs font-bold tracking-widest uppercase bg-emerald-100 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-400 rounded-full">
                Internship Opportunity Tracker
              </span>
            </div>
            <h1 className="text-5xl lg:text-7xl font-black tracking-tight leading-[0.9] mb-8 text-gray-900 dark:text-white">
              Internship <br />
              <span className="text-emerald-600 dark:text-emerald-500">Opportunity Tracker</span>
            </h1>
            <p className="text-xl text-gray-500 dark:text-gray-400 max-w-2xl mb-10 leading-relaxed">
              Keep internship listings, deadlines, links, and review notes in one place.
            </p>
            <div className="flex flex-wrap gap-4">
              <button 
                onClick={onGetStarted}
                className="px-8 py-4 bg-gray-900 dark:bg-emerald-600 text-white rounded-2xl font-bold flex items-center gap-3 hover:bg-black dark:hover:bg-emerald-700 transition-all shadow-xl shadow-gray-200 dark:shadow-none active:scale-95"
              >
                View Opportunities
                <ArrowRight size={20} />
              </button>
              <button onClick={onGetStarted} className="px-8 py-4 bg-white dark:bg-gray-800 text-gray-900 dark:text-white border border-gray-100 dark:border-gray-700 rounded-2xl font-bold hover:bg-gray-50 dark:hover:bg-gray-700 transition-all active:scale-95">
                Open Tracker
              </button>
            </div>
          </motion.div>
        </div>

        {/* Floating Elements Decor */}
        <div className="absolute top-0 right-0 -z-10 opacity-10 blur-3xl pointer-events-none">
          <div className="w-[500px] h-[500px] bg-emerald-400 rounded-full" />
        </div>
      </section>

      {/* Features Grid */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <motion.div 
          whileHover={{ y: -5 }}
          className="p-8 bg-white dark:bg-gray-900 rounded-[2.5rem] border border-gray-100 dark:border-gray-800 shadow-sm"
        >
          <div className="w-14 h-14 bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400 rounded-2xl flex items-center justify-center mb-6">
            <MessageSquare size={28} />
          </div>
          <h3 className="text-xl font-bold mb-3 text-gray-900 dark:text-white">WhatsApp Sync</h3>
          <p className="text-gray-500 dark:text-gray-400 text-sm leading-relaxed">
            Paste chat logs to create organized opportunity entries and keep links in one place.
          </p>
        </motion.div>

        <motion.div 
          whileHover={{ y: -5 }}
          className="p-8 bg-white dark:bg-gray-900 rounded-[2.5rem] border border-gray-100 dark:border-gray-800 shadow-sm"
        >
          <div className="w-14 h-14 bg-emerald-50 dark:bg-emerald-900/20 text-emerald-600 dark:text-emerald-400 rounded-2xl flex items-center justify-center mb-6">
            <ShieldCheck size={28} />
          </div>
          <h3 className="text-xl font-bold mb-3 text-gray-900 dark:text-white">Verification Notes</h3>
          <p className="text-gray-500 dark:text-gray-400 text-sm leading-relaxed">
            Review company details and official role listings before applying. Keep clear safety notes for every opportunity.
          </p>
        </motion.div>

        <motion.div 
          whileHover={{ y: -5 }}
          className="p-8 bg-white dark:bg-gray-900 rounded-[2.5rem] border border-gray-100 dark:border-gray-800 shadow-sm"
        >
          <div className="w-14 h-14 bg-orange-50 dark:bg-orange-900/20 text-orange-600 dark:text-orange-400 rounded-2xl flex items-center justify-center mb-6">
            <Zap size={28} />
          </div>
          <h3 className="text-xl font-bold mb-3 text-gray-900 dark:text-white">Dashboard</h3>
          <p className="text-gray-500 dark:text-gray-400 text-sm leading-relaxed">
            Track application status, deadlines, and safety notes in a single dashboard.
          </p>
        </motion.div>
      </section>

      {/* Trust Section */}
      <section className="bg-gray-900 dark:bg-emerald-950 rounded-[3rem] p-12 text-white overflow-hidden relative">
        <div className="relative z-10 max-w-2xl">
          <h2 className="text-3xl font-bold mb-6">For Internship Planning.</h2>
          <div className="grid grid-cols-2 gap-8">
            <div className="flex items-start gap-4">
              <div className="p-2 bg-white/10 rounded-lg"><Globe size={20} /></div>
              <div>
                <h4 className="font-bold mb-1">Global Reach</h4>
                <p className="text-gray-400 dark:text-emerald-200/60 text-xs">Supports internships from any country or platform.</p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <div className="p-2 bg-white/10 rounded-lg"><Lock size={20} /></div>
              <div>
                <h4 className="font-bold mb-1">Account Based</h4>
                <p className="text-gray-400 dark:text-emerald-200/60 text-xs">Your opportunities are linked to your signed-in account.</p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <div className="p-2 bg-white/10 rounded-lg"><Search size={20} /></div>
              <div>
                <h4 className="font-bold mb-1">Direct Sources</h4>
                <p className="text-gray-400 dark:text-emerald-200/60 text-xs">Review official company and role sources directly.</p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <div className="p-2 bg-white/10 rounded-lg"><ShieldCheck size={20} /></div>
              <div>
                <h4 className="font-bold mb-1">Fraud Detection</h4>
                <p className="text-gray-400 dark:text-emerald-200/60 text-xs">Built-in checks for common fraud warning phrases.</p>
              </div>
            </div>
          </div>
        </div>
        
        {/* Decorative Graphic */}
        <div className="absolute right-0 top-0 bottom-0 w-1/3 bg-emerald-600/20 translate-x-1/2 skew-x-12" />
      </section>
    </div>
  );
};
