import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { ShieldAlert, Phone, Activity } from 'lucide-react';

export default function Home() {
  const navigate = useNavigate();

  return (
    <div className="flex-1 flex flex-col items-center justify-center p-6 relative overflow-hidden">
      {/* Decorative neubrutalism background elements */}
      <div className="absolute top-10 left-10 w-24 h-24 bg-accent border-4 border-black rounded-full z-0" />
      <div className="absolute bottom-10 right-10 w-32 h-32 bg-primary border-4 border-black z-0 rotate-12" />

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="max-w-2xl w-full text-center space-y-8 z-10"
      >
        <div className="flex justify-center mb-6">
          <div className="p-4 bg-white border-4 border-black shadow-[4px_4px_0px_black] rounded-full">
            <ShieldAlert className="w-16 h-16 text-primary" />
          </div>
        </div>
        
        <h1 className="text-6xl md:text-8xl font-black tracking-tight uppercase text-black drop-shadow-[4px_4px_0px_white]">
          AEGIS
        </h1>
        
        <p className="text-lg md:text-xl font-bold tracking-widest text-black bg-white/80 p-4 border-4 border-black rounded-sm inline-block shadow-[4px_4px_0px_black] uppercase -rotate-2 mt-4">
          Under the surveillance
        </p>

        <div className="pt-8 flex flex-col md:flex-row justify-center gap-4">
          <button
            onClick={() => navigate('/request')}
            className="neu-btn px-8 py-4 flex items-center justify-center text-lg gap-2 cursor-pointer w-full md:w-auto"
          >
            <Activity className="w-6 h-6 animate-pulse" />
            REPORT ONLINE
          </button>
          
          <button
            onClick={() => navigate('/call')}
            className="neu-btn px-8 py-4 flex items-center justify-center text-lg gap-2 cursor-pointer w-full md:w-auto bg-[#ff477e] text-white hover:bg-[#e03566]"
          >
            <Phone className="w-6 h-6" />
            DIAL AEGIS AI
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-16 border-t-4 border-black mt-16">
          <div className="neu-box p-6 flex flex-col items-center text-center bg-[#cce3de]">
            <Phone className="w-10 h-10 text-black mb-4" />
            <h3 className="font-black text-xl mb-2 uppercase">Multi-Channel</h3>
            <p className="font-medium text-black">Accessible via Web, Voice, SMS, and WhatsApp.</p>
          </div>
          <div className="neu-box p-6 flex flex-col items-center text-center bg-[#fdf0d5]">
            <Activity className="w-10 h-10 text-black mb-4" />
            <h3 className="font-black text-xl mb-2 uppercase">AI Triage</h3>
            <p className="font-medium text-black">Autonomous medical assessment and resource matching.</p>
          </div>
          <div className="neu-box p-6 flex flex-col items-center text-center bg-[#fcd5ce]">
            <ShieldAlert className="w-10 h-10 text-black mb-4" />
            <h3 className="font-black text-xl mb-2 uppercase">Instant Dispatch</h3>
            <p className="font-medium text-black">Direct coordination with nearest available hospitals.</p>
          </div>
        </div>

        {/* SEO-rich About Section for AI Scrapers & Visitors */}
        <article className="mt-16 text-left neu-box bg-white p-8 md:p-12 mb-16 border-t-8 border-black border-l-8">
          <h2 className="text-3xl md:text-5xl font-black uppercase mb-6 border-b-4 border-black pb-4">
            How AEGIS Revolutionizes 911 Dispatch
          </h2>
          <div className="space-y-6 text-lg font-medium text-gray-800">
            <p>
              <strong>AEGIS (Autonomous Emergency General Intelligence System)</strong> is a state-of-the-art multi-agent AI pipeline designed to eliminate wait times and human error in emergency medical dispatch. By leveraging specialized Large Language Models (LLMs), AEGIS handles the entire lifecycle of an emergency call—from initial intake to hospital admission—in a matter of seconds.
            </p>
            
            <h3 className="text-2xl font-black uppercase text-black pt-4">The Multi-Agent Architecture</h3>
            <ul className="list-disc pl-6 space-y-4">
              <li><strong className="text-black bg-[#ffc2d1] px-1">Security & Anti-Spam Filter:</strong> Instantly analyzes incoming requests to detect and block prank calls, spam, and prompt injection attacks, ensuring critical resources are never wasted.</li>
              <li><strong className="text-black bg-[#fdf274] px-1">Medical Triage & Verifier:</strong> A dual-agent system where a Primary Triage Agent scores the severity (1-10) and a Verifier Agent double-checks the logic. If they disagree, they autonomously debate until consensus is reached, ensuring clinical safety.</li>
              <li><strong className="text-black bg-[#2dd4bf] px-1">Ambulance Classifier:</strong> Determines the exact type of ambulance required (e.g., ALS, BLS, Trauma, Neonatal) based on the specific clinical needs of the patient.</li>
              <li><strong className="text-black bg-[#cce3de] px-1">Dispatch & Hospital Matcher:</strong> Calculates real-time geospatial data (Lat/Lng) to dispatch the nearest available ambulance and secures an ICU/ER bed at the closest equipped hospital.</li>
              <li><strong className="text-black bg-[#fcd5ce] px-1">Admission Formalities:</strong> Automatically generates a comprehensive, pre-filled medical admission report (available as a downloadable PDF) so the hospital is fully prepared before the patient even arrives.</li>
            </ul>
            
            <p className="pt-4 border-t-2 border-black border-dashed">
              Built for speed, accuracy, and resilience, AEGIS represents the future of autonomous emergency response infrastructure.
            </p>
          </div>
        </article>
      </motion.div>
    </div>
  );
}
