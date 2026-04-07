import WorkCard from '@/src/components/WorkCard';
import { motion } from 'motion/react';
import { siteContent } from '@/src/data/content';

const works = siteContent.gallery.map((work, i) => ({
  ...work,
  year: '2026',
  image: `https://picsum.photos/seed/work-${i}/800/1000`,
  client: work.title.split("'")[1] || 'Browsi Labs'
}));

export default function Work() {
  return (
    <div className="py-20 px-6">
      <div className="max-w-7xl mx-auto">
        <header className="mb-32">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-primary text-sm font-bold uppercase tracking-[0.4em] mb-6"
          >
            The Browsi Gallery
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-7xl md:text-[10vw] font-extrabold tracking-tighter leading-none"
          >
            THE<br />GALLERY<span className="text-primary">.</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-xl text-gray-400 mt-12 max-w-2xl"
          >
            Explore our latest projects where high-performance engineering meets 
            intuitive design. We don't just build sites; we engineer the way the world browses.
          </motion.p>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-24">
          {works.map((work, index) => (
            <motion.div
              key={work.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
            >
              <WorkCard {...work} />
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
