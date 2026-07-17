import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ShieldAlert, ArrowLeft } from 'lucide-react';

export default function NotFound() {
  return (
    <div className="flex-1 flex flex-col items-center justify-center p-4 min-h-[calc(100vh-64px)] relative overflow-hidden bg-[#f4f4f0]">
      {/* Background Decor */}
      <div className="absolute top-[10%] left-[10%] w-32 h-32 bg-[#2dd4bf] border-4 border-black rounded-full shadow-[8px_8px_0px_black] z-0" />
      <div className="absolute bottom-[20%] right-[10%] w-24 h-24 bg-[#fdf274] border-4 border-black rotate-12 shadow-[8px_8px_0px_black] z-0" />
      <div className="absolute top-[30%] right-[20%] w-16 h-16 bg-primary border-4 border-black rotate-45 z-0" />

      <motion.div 
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        className="neu-box bg-white p-8 md:p-12 max-w-2xl w-full text-center z-10 shadow-[12px_12px_0px_black]"
      >
        <div className="flex justify-center mb-6">
          <div className="bg-[#ff477e] p-4 border-4 border-black shadow-[6px_6px_0px_black] rotate-3 inline-block">
             <ShieldAlert className="w-16 h-16 text-black" />
          </div>
        </div>
        
        <h1 className="text-6xl md:text-8xl font-black uppercase tracking-tighter mb-4 text-black drop-shadow-[4px_4px_0px_#2dd4bf]">
          404
        </h1>
        
        <div className="bg-black text-white px-4 py-2 font-black uppercase text-xl inline-block border-2 border-black rotate-1 mb-6 shadow-[4px_4px_0px_#fdf274]">
          Page Not Found
        </div>
        
        <p className="text-xl font-bold mb-10 text-gray-800">
          Looks like you've wandered into an unknown sector! The page you are looking for doesn't exist or has been moved.
        </p>

        <Link 
          to="/" 
          className="neu-btn px-8 py-4 inline-flex items-center justify-center gap-3 bg-primary text-black text-xl hover:translate-y-[4px] hover:translate-x-[4px] hover:shadow-none transition-all duration-200"
        >
          <ArrowLeft className="w-6 h-6" /> RETURN TO SAFETY
        </Link>
      </motion.div>
    </div>
  );
}
