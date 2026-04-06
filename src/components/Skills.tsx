import { useState, useMemo, useCallback, useRef } from 'react';
import { Box, Container, Typography, Grid, Chip, LinearProgress } from '@mui/material';
import { motion, useMotionValue, useTransform } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import SectionHeader from './SectionHeader';
import AnimatedSection from './AnimatedSection';
import { SKILLS } from '../data/portfolio';
import type { SkillCategory } from '../types';

const CATEGORIES: { key: SkillCategory | 'all'; label: string }[] = [
  { key: 'all', label: 'All' },
  { key: 'frontend', label: 'Frontend' },
  { key: 'state', label: 'State Management' },
  { key: 'tools', label: 'Tools' },
  { key: 'testing', label: 'Testing' },
];

/** Skill card with 3D tilt and animated progress bar */
const SkillCard: React.FC<{
  skill: { name: string; icon: string; level: number; category: string };
  index: number;
}> = ({ skill, index }) => {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const rotateX = useTransform(y, [-100, 100], [8, -8]);
  const rotateY = useTransform(x, [-100, 100], [-8, 8]);

  const { ref: inViewRef, inView } = useInView({ triggerOnce: true, threshold: 0.3 });
  const cardRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = useCallback(
    (e: React.MouseEvent<HTMLDivElement>) => {
      if (!cardRef.current) return;
      const rect = cardRef.current.getBoundingClientRect();
      x.set(e.clientX - rect.left - rect.width / 2);
      y.set(e.clientY - rect.top - rect.height / 2);
    },
    [x, y]
  );

  const handleMouseLeave = useCallback(() => {
    x.set(0);
    y.set(0);
  }, [x, y]);

  return (
    <AnimatedSection delay={0.05 * index} style={{ height: '100%' }}>
      <motion.div
        ref={cardRef}
        layout
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.9 }}
        whileHover={{ y: -8, scale: 1.03 }}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{ rotateX, rotateY, perspective: 800, height: '100%' }}
        transition={{ duration: 0.3 }}
      >
        <Box
          ref={inViewRef}
          sx={{
            height: '100%',
            aspectRatio: '1 / 1',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            p: 3,
            background: 'rgba(255, 255, 255, 0.02)',
            border: '1px solid rgba(255, 255, 255, 0.05)',
            borderRadius: 3,
            textAlign: 'center',
            position: 'relative',
            overflow: 'hidden',
            cursor: 'default',
            transition: 'all 0.3s ease',
            '&:hover': {
              borderColor: 'rgba(100, 255, 218, 0.3)',
              background: 'rgba(100, 255, 218, 0.04)',
              boxShadow: '0 16px 48px rgba(100, 255, 218, 0.08)',
            },
            '&::before': {
              content: '""',
              position: 'absolute',
              top: 0,
              left: 0,
              width: '100%',
              height: 2,
              background: 'linear-gradient(90deg, #64ffda, #00bcd4)',
              transform: 'scaleX(0)',
              transition: 'transform 0.3s ease',
              transformOrigin: 'left',
            },
            '&:hover::before': {
              transform: 'scaleX(1)',
            },
          }}
        >
          {/* Icon with bounce on hover */}
          <motion.div
            whileHover={{
              y: [0, -8, 0],
              transition: { duration: 0.4, ease: 'easeInOut' },
            }}
          >
            <Typography sx={{ fontSize: '1.8rem', mb: 1.5 }}>
              {skill.icon}
            </Typography>
          </motion.div>
          <Typography
            sx={{
              fontWeight: 600,
              fontSize: '0.88rem',
              mb: 0.5,
              color: '#e6f1ff',
            }}
          >
            {skill.name}
          </Typography>
          <Typography
            sx={{
              fontSize: '0.65rem',
              color: '#64748b',
              textTransform: 'uppercase',
              letterSpacing: '0.08em',
              fontWeight: 500,
              mb: 1.5,
            }}
          >
            {skill.level >= 90 ? 'Expert' : skill.level >= 80 ? 'Advanced' : 'Proficient'}
          </Typography>
          {/* Animated progress bar — fills on scroll into view */}
          <LinearProgress
            variant="determinate"
            value={inView ? skill.level : 0}
            sx={{
              height: 3,
              borderRadius: 2,
              backgroundColor: 'rgba(255, 255, 255, 0.04)',
              '& .MuiLinearProgress-bar': {
                background: 'linear-gradient(90deg, #64ffda, #00bcd4)',
                borderRadius: 2,
                transition: 'transform 1.2s cubic-bezier(0.4, 0, 0.2, 1)',
              },
            }}
          />
        </Box>
      </motion.div>
    </AnimatedSection>
  );
};

const Skills: React.FC = () => {
  const [activeFilter, setActiveFilter] = useState<SkillCategory | 'all'>('all');

  const filteredSkills = useMemo(
    () =>
      activeFilter === 'all'
        ? SKILLS
        : SKILLS.filter((s) => s.category === activeFilter),
    [activeFilter]
  );

  const handleFilterChange = useCallback((key: SkillCategory | 'all') => {
    setActiveFilter(key);
  }, []);

  return (
    <Box
      id="skills"
      component="section"
      sx={{
        py: { xs: 6, md: 8 },
        position: 'relative',
        zIndex: 1,
        background: 'rgba(17, 17, 17, 0.5)',
      }}
    >
      <Container maxWidth="lg">
        <SectionHeader
          label="Tech Stack"
          title="Skills &"
          highlight="Technologies"
          subtitle="A curated set of technologies I work with daily to build exceptional web applications."
        />

        {/* Filter Chips */}
        <AnimatedSection>
          <Box
            sx={{
              display: 'flex',
              justifyContent: 'center',
              flexWrap: 'wrap',
              gap: 1,
              mb: 6,
            }}
          >
            {CATEGORIES.map((cat) => (
              <motion.div
                key={cat.key}
                whileHover={{ scale: 1.08 }}
                whileTap={{ scale: 0.95 }}
              >
                <Chip
                  label={cat.label}
                  onClick={() => handleFilterChange(cat.key)}
                  sx={{
                    fontFamily: '"JetBrains Mono", monospace',
                    fontSize: '0.78rem',
                    fontWeight: 500,
                    cursor: 'pointer',
                    ...(activeFilter === cat.key
                      ? {
                          background: 'rgba(100, 255, 218, 0.15)',
                          color: '#64ffda',
                          borderColor: '#64ffda',
                          border: '1px solid',
                        }
                      : {
                          background: 'rgba(255, 255, 255, 0.03)',
                          color: '#8892b0',
                          border: '1px solid rgba(255, 255, 255, 0.06)',
                          '&:hover': {
                            background: 'rgba(100, 255, 218, 0.06)',
                            color: '#ccd6f6',
                          },
                        }),
                    transition: 'all 0.3s ease',
                  }}
                />
              </motion.div>
            ))}
          </Box>
        </AnimatedSection>

        {/* Skill Cards */}
       {/* Skill Cards */}
<Grid container spacing={2.5} alignItems="stretch">
  {filteredSkills.map((skill: typeof SKILLS[0], i: number) => (
    <Grid
      item
      xs={6} sm={4} md={3}
      key={skill.name}
      sx={{ display: "flex" }}   // 👈 IMPORTANT
    >
      <SkillCard skill={skill} index={i} />
    </Grid>
  ))}
</Grid>
      </Container>
    </Box>
  );
};

export default Skills;
