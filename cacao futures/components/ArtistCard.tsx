
/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/

import React from 'react';
import { motion } from 'framer-motion';
import { Artist } from '../types';
import { ArrowUpRight, Plus } from 'lucide-react';

interface ArtistCardProps {
  artist: Artist;
  onClick: () => void;
}

const ArtistCard: React.FC<ArtistCardProps> = ({ artist, onClick }) => {
  return (
    <motion.div
      className="group relative h-[400px] md:h-[500px] w-full overflow-hidden border-b md:border-r border-white/10 bg-black cursor-pointer"
      initial="rest"
      whileHover="hover"
      whileTap="hover"
      animate="rest"
      data-hover="true"
      onClick={onClick}
    >
      {/* Image Background with Zoom */}
      <div className="absolute inset-0 overflow-hidden">
        <motion.img 
          src={artist.image} 
          alt={artist.name} 
          className="h-full w-full object-cover grayscale will-change-transform"
          variants={{
            rest: { scale: 1, opacity: 0.4, filter: 'grayscale(100%)' },
            hover: { scale: 1.1, opacity: 0.6, filter: 'grayscale(0%)' }
          }}
          transition={{ duration: 0.8, ease: [0.33, 1, 0.68, 1] }}
        />
        <div className="absolute inset-0 bg-black/40 group-hover:bg-orange-600/10 transition-colors duration-500" />
      </div>

      {/* Overlay Info */}
      <div className="absolute inset-0 p-6 md:p-8 flex flex-col justify-between pointer-events-none">
        <div className="flex justify-between items-start">
           <span className="text-xs font-mono border border-orange-400/30 text-orange-200 px-3 py-1.5 rounded-full backdrop-blur-md uppercase tracking-widest">
             {artist.day}
           </span>
           <motion.div
             variants={{
               rest: { opacity: 0, scale: 0.8 },
               hover: { opacity: 1, scale: 1 }
             }}
             className="bg-amber-400 text-black rounded-full p-3 will-change-transform shadow-[0_0_20px_rgba(251,191,36,0.5)]"
           >
             <Plus className="w-6 h-6" />
           </motion.div>
        </div>

        <div className="z-10">
          <div className="overflow-hidden">
            <motion.h3 
              className="font-heading text-3xl md:text-5xl font-bold uppercase text-white drop-shadow-lg will-change-transform"
              variants={{
                rest: { y: 0 },
                hover: { y: -5 }
              }}
              transition={{ duration: 0.4 }}
            >
              {artist.name}
            </motion.h3>
          </div>
          <div className="flex items-center gap-4 mt-4">
            <motion.p 
              className="text-sm font-medium uppercase tracking-widest text-orange-200/80 will-change-transform"
              variants={{
                rest: { opacity: 1, y: 0 },
                hover: { opacity: 1, y: 0 }
              }}
            >
              {artist.genre}
            </motion.p>
            <motion.div
              variants={{
                rest: { width: 0, opacity: 0 },
                hover: { width: 'auto', opacity: 1 }
              }}
              className="flex items-center gap-2 text-amber-400 font-bold text-[10px] tracking-widest uppercase overflow-hidden"
            >
              <div className="w-10 h-px bg-amber-400/50" />
              <span>VIEW PAGE</span>
            </motion.div>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default ArtistCard;
