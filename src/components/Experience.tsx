import { Box, Container, Typography, Chip, Stack } from '@mui/material';
import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import { useInView } from 'react-intersection-observer';
import SectionHeader from './SectionHeader';
import AnimatedSection from './AnimatedSection';
import { EXPERIENCES } from '../data/portfolio';

/** Single experience card with staggered bullet reveals */
const ExperienceCard: React.FC<{
  exp: (typeof EXPERIENCES)[number];
  index: number;
}> = ({ exp, index }) => {
  const { ref: dotRef, inView: dotInView } = useInView({ triggerOnce: true, threshold: 0.5 });

  return (
    <AnimatedSection key={exp.id} delay={0.15 * index} direction="left">
      <Box sx={{ position: 'relative', pl: { xs: 5, md: 6 }, mb: 7 }}>
        {/* Timeline dot with pulse effect when in view */}
        <Box ref={dotRef} sx={{ position: 'absolute', left: -6, top: 8, zIndex: 1 }}>
          <motion.div
            initial={{ scale: 0 }}
            animate={dotInView ? { scale: 1 } : { scale: 0 }}
            transition={{ delay: 0.2, type: 'spring', stiffness: 300, damping: 15 }}
            style={{
              width: 14,
              height: 14,
              borderRadius: '50%',
              background: '#0a0a0a',
              border: '3px solid #64ffda',
              position: 'relative',
            }}
          >
            {/* Pulse rings */}
            {dotInView && (
              <>
                <Box
                  sx={{
                    position: 'absolute',
                    inset: -4,
                    borderRadius: '50%',
                    border: '2px solid rgba(100, 255, 218, 0.3)',
                    animation: 'pulseRing 2s ease-out infinite',
                  }}
                />
                <Box
                  sx={{
                    position: 'absolute',
                    inset: -8,
                    borderRadius: '50%',
                    border: '1px solid rgba(100, 255, 218, 0.15)',
                    animation: 'pulseRing 2s ease-out 0.5s infinite',
                  }}
                />
              </>
            )}
          </motion.div>
        </Box>

        {/* Card */}
        <motion.div
          whileHover={{ x: 8 }}
          transition={{ duration: 0.25 }}
        >
          <Box
            sx={{
              p: { xs: 3, md: 4 },
              background: 'rgba(255, 255, 255, 0.02)',
              border: '1px solid rgba(255, 255, 255, 0.05)',
              borderRadius: 3,
              transition: 'all 0.3s ease',
              '&:hover': {
                borderColor: 'rgba(100, 255, 218, 0.2)',
                background: 'rgba(100, 255, 218, 0.02)',
                boxShadow: '0 12px 40px rgba(100, 255, 218, 0.05)',
              },
            }}
          >
            {/* Header */}
            <Box
              sx={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'flex-start',
                flexWrap: 'wrap',
                gap: 1.5,
                mb: 2,
              }}
            >
              <Box>
                <Typography
                  variant="h6"
                  sx={{ fontWeight: 700, fontSize: '1.2rem', color: '#e6f1ff' }}
                >
                  {exp.company}
                </Typography>
                <Typography sx={{ color: '#64ffda', fontWeight: 500, fontSize: '0.95rem' }}>
                  {exp.role}
                </Typography>
              </Box>
              <Stack direction="row" spacing={1} sx={{ flexWrap: 'wrap' }}>
                <Chip
                  label={exp.period}
                  size="small"
                  sx={{
                    fontFamily: '"JetBrains Mono", monospace',
                    fontSize: '0.72rem',
                    background: 'rgba(100, 255, 218, 0.08)',
                    color: '#64ffda',
                    border: '1px solid rgba(100, 255, 218, 0.15)',
                  }}
                />
                <Chip
                  label={exp.industry}
                  size="small"
                  sx={{
                    fontSize: '0.72rem',
                    background: 'rgba(0, 188, 212, 0.08)',
                    color: '#00bcd4',
                    border: '1px solid rgba(0, 188, 212, 0.15)',
                  }}
                />
              </Stack>
            </Box>

            {/* Highlights — staggered reveal */}
            <Box component="ul" sx={{ pl: 0, listStyle: 'none' }}>
              {exp.highlights.map((h, j) => (
                <motion.li
                  key={j}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{
                    delay: 0.1 * j,
                    duration: 0.5,
                    ease: [0.25, 0.46, 0.45, 0.94],
                  }}
                >
                  <Box
                    component="span"
                    sx={{
                      display: 'block',
                      position: 'relative',
                      pl: 2.5,
                      mb: 1,
                      color: '#8892b0',
                      fontSize: '0.92rem',
                      lineHeight: 1.7,
                      '&::before': {
                        content: '"▸"',
                        position: 'absolute',
                        left: 0,
                        color: '#64ffda',
                        fontWeight: 'bold',
                      },
                      '& strong': { color: '#ccd6f6', fontWeight: 600 },
                    }}
                    dangerouslySetInnerHTML={{
                      __html: h.replace(
                        /\*\*(.*?)\*\*/g,
                        '<strong>$1</strong>'
                      ),
                    }}
                  />
                </motion.li>
              ))}
            </Box>

            {/* Tech tags */}
            <Stack
              direction="row"
              spacing={1}
              sx={{ mt: 2.5, flexWrap: 'wrap', gap: 0.8 }}
            >
              {exp.technologies.map((tech, ti) => (
                <motion.div
                  key={tech}
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.05 * ti, duration: 0.3 }}
                >
                  <Chip
                    label={tech}
                    size="small"
                    variant="outlined"
                    sx={{
                      fontFamily: '"JetBrains Mono", monospace',
                      fontSize: '0.68rem',
                      borderColor: 'rgba(255, 255, 255, 0.08)',
                      color: '#64748b',
                      '&:hover': {
                        borderColor: 'rgba(100, 255, 218, 0.3)',
                        color: '#8892b0',
                      },
                    }}
                  />
                </motion.div>
              ))}
            </Stack>
          </Box>
        </motion.div>
      </Box>
    </AnimatedSection>
  );
};

const Experience: React.FC = () => {
  const timelineRef = useRef<HTMLDivElement>(null);

  // Scroll-driven timeline progress
  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ['start 80%', 'end 20%'],
  });
  const lineHeight = useTransform(scrollYProgress, [0, 1], ['0%', '100%']);

  return (
    <Box
      id="experience"
      component="section"
      sx={{ py: { xs: 6, md: 8 }, position: 'relative', zIndex: 1 }}
    >
      <Container maxWidth="lg">
        <SectionHeader
          label="Career Path"
          title="Work"
          highlight="Experience"
          subtitle="My professional journey building impactful web applications and scalable architectures."
        />

        {/* Timeline */}
        <Box
          ref={timelineRef}
          sx={{
            maxWidth: 900,
            mx: 'auto',
            position: 'relative',
          }}
        >
          {/* Static track */}
          <Box
            sx={{
              position: 'absolute',
              left: { xs: 16, md: 0 },
              top: 0,
              bottom: 0,
              width: 2,
              background: 'rgba(100, 255, 218, 0.06)',
            }}
          />
          {/* Animated fill — draws progressively on scroll */}
          <motion.div
            style={{
              position: 'absolute',
              left: 0,
              top: 0,
              width: 2,
              height: lineHeight,
              background: 'linear-gradient(to bottom, #64ffda, #00bcd4)',
              borderRadius: 1,
              zIndex: 1,
            }}
          />

          {EXPERIENCES.map((exp, i) => (
            <ExperienceCard key={exp.id} exp={exp} index={i} />
          ))}
        </Box>
      </Container>
    </Box>
  );
};

export default Experience;
