import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { useState } from 'react';
import { cn } from '@/src/lib/utils';

interface SplitButtonProps {
  text: string;
  to: string;
  className?: string;
  size?: 'sm' | 'lg';
}

export default function SplitButton({ text, to, className, size = 'sm' }: SplitButtonProps) {
  const [isHovered, setIsHovered] = useState(false);

  const isLarge = size === 'lg';

  return (
    <Link
      to={to}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className={cn("relative flex items-center group pointer-events-auto", className)}
    >
      <motion.div
        animate={{
          x: isHovered ? -4 : 8,
          scale: isHovered ? 1.02 : 1,
        }}
        transition={{ 
          type: 'spring', 
          stiffness: 200, 
          damping: 20,
          mass: 0.8
        }}
        className={cn(
          "relative z-10 rounded-full font-black bg-primary text-background whitespace-nowrap transition-shadow duration-300",
          isLarge ? "px-8 py-4 text-lg" : "px-6 py-2.5 text-sm",
          isHovered && "shadow-[0_10px_30px_rgba(148,252,46,0.3)]"
        )}
      >
        {text}
      </motion.div>
      
      <motion.div
        animate={{
          x: isHovered ? 4 : -8,
          scale: isHovered ? 1.02 : 1,
        }}
        transition={{ 
          type: 'spring', 
          stiffness: 200, 
          damping: 20,
          mass: 0.8
        }}
        className={cn(
          "rounded-full bg-primary flex items-center justify-center relative z-0 transition-shadow duration-300",
          isLarge ? "w-14 h-14" : "w-10 h-10",
          isHovered && "shadow-[0_10px_30px_rgba(148,252,46,0.3)]"
        )}
      >
        <motion.div
          animate={{
            rotate: isHovered ? 45 : 0,
          }}
          transition={{ 
            type: 'spring', 
            stiffness: 200, 
            damping: 20 
          }}
        >
          <ArrowUpRight className={cn(isLarge ? "w-6 h-6" : "w-4 h-4", "text-background")} />
        </motion.div>
        
        {/* The "Waist" effect - subtle overlay to create the pinch when joined */}
        {!isHovered && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className={cn(
              "absolute -left-1 top-1/2 -translate-y-1/2 bg-background rounded-full blur-[1px]",
              isLarge ? "w-3 h-6" : "w-2 h-4"
            )}
          />
        )}
      </motion.div>
    </Link>
  );
}
