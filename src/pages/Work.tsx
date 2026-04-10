import WorkCard from '@/src/components/WorkCard';
import { motion } from 'motion/react';
import projects from '@/src/data/projects.json';

export default function Work() {
  return (
    <div className="py-20 px-6">
      {/* SEO Schema */}
      <script type="application/ld+json">
        {JSON.stringify({
          "@context": "https://schema.org",
          "@type": "CreativeWork",
          "name": "Browsi Gallery",
          "description": "A collection of high-performance digital projects engineered by Browsi.",
          "hasPart": projects.map(p => ({
            "@type": "CreativeWork",
            "name": p.name,
            "description": p.description,
            "url": p.url,
            "creator": {
              "@type": "Organization",
              "name": "Browsi"
            }
          }))
        })}
      </script>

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
            className="text-[12vw] md:text-[8vw] 2xl:text-[6vw] font-extrabold tracking-tighter leading-none"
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
          {projects.map((project, index) => (
            <motion.div
              key={project.name}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className={index % 2 !== 0 ? "md:mt-32" : ""}
            >
              <WorkCard 
                title={project.name}
                client={project.name}
                year={project.year}
                image={project.image}
                description={project.description}
                tags={project.tags}
                impact={project.impact}
                url={project.url}
              />
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
