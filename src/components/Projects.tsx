import { useRef, useCallback } from 'react';
import { Box, Container, Typography, Chip, Stack, Button } from '@mui/material';
import Grid from '@mui/material/Grid';
import { motion, useScroll, useTransform } from 'framer-motion';
import LaunchIcon from '@mui/icons-material/Launch';
import SectionHeader from './SectionHeader';
import AnimatedSection from './AnimatedSection';
import { PROJECTS } from '../data/portfolio';
import type { Project } from '../types';

/** Project Card */
const ProjectCard: React.FC<{ project: Project; index: number }> = ({ project, index }) => {
  const cardRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: cardRef,
    offset: ['start end', 'end start'],
  });

  const imageY = useTransform(scrollYProgress, [0, 1], ['-8%', '8%']);

  const handleMouseMove = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    cardRef.current.style.setProperty('--glow-x', `${x}%`);
    cardRef.current.style.setProperty('--glow-y', `${y}%`);
  }, []);

  return (
    <AnimatedSection delay={0.1 * index} style={{ height: '100%', width: '100%' }}>
      <motion.div
        whileHover={{ y: -10 }}
        transition={{ duration: 0.3 }}
        style={{ height: '100%', width: '100%', display: 'flex' }}
      >
        <Box
          ref={cardRef}
          onMouseMove={handleMouseMove}
          sx={{
            width: '100%',
            height: '100%',
            display: 'flex',
            flexDirection: 'column',
            background: 'rgba(255, 255, 255, 0.02)',
            border: '1px solid rgba(255, 255, 255, 0.05)',
            borderRadius: 4,
            overflow: 'hidden',
            transition: 'all 0.4s ease',
            position: 'relative',

            '&:hover': {
              borderColor: 'rgba(100, 255, 218, 0.25)',
              boxShadow: '0 20px 60px rgba(100, 255, 218, 0.08)',
              '& .project-image': {
                transform: 'scale(1.08)',
              },
              '& .project-overlay': {
                opacity: 1,
              },
              '&::after': {
                opacity: 1,
              },
            },

            '&::after': {
              content: '""',
              position: 'absolute',
              inset: 0,
              borderRadius: 'inherit',
              background:
                'radial-gradient(600px circle at var(--glow-x, 50%) var(--glow-y, 50%), rgba(100, 255, 218, 0.06), transparent 40%)',
              opacity: 0,
              transition: 'opacity 0.4s ease',
              pointerEvents: 'none',
              zIndex: 3,
            },
          }}
        >
          {/* 🔥 IMAGE SECTION */}
          <Box sx={{ position: 'relative', height: 260, overflow: 'hidden' }}>
            <motion.div
              style={{
                y: imageY,
                width: '100%',
                height: '120%',
                position: 'absolute',
                top: '-10%',
              }}
            >
              <Box
                component="img"
                className="project-image"
                src={project.image}
                alt={project.title}
                sx={{
                  width: '100%',
                  height: '100%',
                  objectFit: 'cover',
                  transition: 'transform 0.6s ease',
                }}
              />
            </motion.div>

            {/* Gradient fade */}
            <Box
              sx={{
                position: 'absolute',
                inset: 0,
                background:
                  'linear-gradient(to bottom, rgba(0,0,0,0) 40%, rgba(10,10,10,0.95) 100%)',
                zIndex: 1,
              }}
            />

            {/* Overlay button */}
            <Box
              className="project-overlay"
              sx={{
                position: 'absolute',
                inset: 0,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                opacity: 0,
                transition: 'opacity 0.3s ease',
                zIndex: 2,
              }}
            >
              <Button
                variant="contained"
                endIcon={<LaunchIcon />}
                href={project.liveUrl}
                target="_blank"
                sx={{
                  background: 'rgba(100,255,218,0.9)',
                  color: '#0a0a0a',
                  fontWeight: 600,
                  '&:hover': {
                    background: '#64ffda',
                  },
                }}
              >
                View Live
              </Button>
            </Box>
          </Box>

          {/* 🔥 CONTENT */}
          <Box
            sx={{
              p: 3,
              display: 'flex',
              flexDirection: 'column',
              gap: 1.2,
            }}
          >
            <Chip
              label={project.label}
              size="small"
              sx={{
                alignSelf: 'flex-start',
                fontSize: '0.65rem',
                background: 'rgba(139, 92, 246, 0.15)',
                color: '#a78bfa',
                fontWeight: 600,
              }}
            />

            <Typography sx={{ fontWeight: 700, fontSize: '1.2rem', color: '#e6f1ff' }}>
              {project.title}
            </Typography>

            <Typography
              sx={{
                color: '#8892b0',
                fontSize: '0.9rem',
                lineHeight: 1.7,
                display: '-webkit-box',
                WebkitLineClamp: 3,
                WebkitBoxOrient: 'vertical',
                overflow: 'hidden',
              }}
            >
              {project.description}
            </Typography>

            <Stack direction="row" sx={{ flexWrap: 'wrap', gap: 0.8, mt: 1 }}>
              {project.technologies.map((tech) => (
                <Chip
                  key={tech}
                  label={tech}
                  size="small"
                  variant="outlined"
                  sx={{
                    fontSize: '0.7rem',
                    borderColor: 'rgba(255,255,255,0.08)',
                    color: '#94a3b8',
                  }}
                />
              ))}
            </Stack>
          </Box>
        </Box>
      </motion.div>
    </AnimatedSection>
  );
};

const Projects: React.FC = () => {
  return (
    <Box
      id="projects"
      component="section"
      sx={{
        py: { xs: 6, md: 8 },
        background: 'rgba(17, 17, 17, 0.5)',
      }}
    >
      <Container maxWidth="xl">
        <SectionHeader
          label="Portfolio"
          title="Featured"
          highlight="Projects"
          subtitle="Showcase of enterprise-grade applications I've built."
        />

        <Grid container spacing={2.5} alignItems="stretch">
          {PROJECTS.map((project, i) => (
            <Grid item xs={12} sm={6} md={6} key={project.id} sx={{ display: 'flex' }}>
              <ProjectCard project={project} index={i} />
            </Grid>
          ))}
        </Grid>
      </Container>
    </Box>
  );
};

export default Projects;