import { useMemo, useRef, useCallback } from 'react';
import { Box, Container, Typography, Button, Stack, Chip, Grid } from '@mui/material';
import { motion } from 'framer-motion';
import type { Variants } from 'framer-motion';
import { TypeAnimation } from 'react-type-animation';
import { HERO_ROLES } from '../data/portfolio';
import heroImg from '../assets/hero.png';

/** Magnetic button wrapper — button subtly follows cursor on hover */
const MagneticButton: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const ref = useRef<HTMLDivElement>(null);

  const handleMouseMove = useCallback((e: React.MouseEvent) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    ref.current.style.transform = `translate(${x * 0.25}px, ${y * 0.25}px)`;
  }, []);

  const handleMouseLeave = useCallback(() => {
    if (!ref.current) return;
    ref.current.style.transform = 'translate(0, 0)';
  }, []);

  return (
    <div
      ref={ref}
      className="magnetic-btn"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      {children}
    </div>
  );
};

/** Animated text — each character reveals with stagger */
const CharacterReveal: React.FC<{
  text: string;
  delay?: number;
  sx?: object;
}> = ({ text, delay = 0, sx = {} }) => {
  const chars = text.split('');

  return (
    <Box component="span" sx={{ display: 'inline-flex', flexWrap: 'wrap', ...sx }}>
      {chars.map((char, i) => (
        <motion.span
          key={`${char}-${i}`}
          initial={{ opacity: 0, y: 40, rotateX: -90 }}
          animate={{ opacity: 1, y: 0, rotateX: 0 }}
          transition={{
            duration: 0.5,
            delay: delay + i * 0.04,
            ease: [0.25, 0.46, 0.45, 0.94],
          }}
          style={{ display: 'inline-block', whiteSpace: char === ' ' ? 'pre' : 'normal' }}
        >
          {char}
        </motion.span>
      ))}
    </Box>
  );
};

const FloatingBadge: React.FC<{
  icon: string | React.ReactNode;
  title: string;
  subtitle: string;
  position: object;
  delay?: number;
}> = ({ icon, title, subtitle, position, delay = 0 }) => {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.5, y: 20 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ delay, type: 'spring', stiffness: 200, damping: 20 }}
      style={{
        position: 'absolute',
        zIndex: 10,
        ...position,
      }}
    >
      <motion.div
        animate={{ y: [0, -8, 0] }}
        transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut', delay: delay * 0.5 }}
      >
        <Box
          sx={{
            background: 'rgba(21, 21, 29, 0.85)',
            backdropFilter: 'blur(12px)',
            border: '1px solid rgba(255, 255, 255, 0.08)',
            borderRadius: 3,
            p: 1.5,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 0.8,
            boxShadow: '0 12px 32px rgba(0, 0, 0, 0.4)',
            width: 130,
            height: 110,
          }}
        >
          <Typography sx={{ fontSize: '1.6rem', mb: 0.2, display: 'flex' }}>{icon}</Typography>
          <Typography sx={{ color: '#fff', fontSize: '0.75rem', fontWeight: 700, whiteSpace: 'nowrap', textAlign: 'center' }}>
            {title}
          </Typography>
          <Typography sx={{ color: '#8892b0', fontSize: '0.65rem', whiteSpace: 'nowrap', textAlign: 'center' }}>
            {subtitle}
          </Typography>
        </Box>
      </motion.div>
    </motion.div>
  );
};

const Hero: React.FC = () => {
  const typeSequence = useMemo(() => {
    const seq: (string | number)[] = [];
    HERO_ROLES.forEach((role) => {
      seq.push(role, 2500);
    });
    return seq;
  }, []);

  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15, delayChildren: 0.3 },
    },
  };

  const childVariants: Variants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] },
    },
  };

  const handleScrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      const offset = el.offsetTop - 80;
      window.scrollTo({ top: offset, behavior: 'smooth' });
    }
  };

  return (
    <Box
      id="hero"
      component="section"
      sx={{
        minHeight: '60vh',
        display: 'flex',
        alignItems: 'center',
        position: 'relative',
        zIndex: 1,
        pt: { xs: 12, md: 8 },
        pb: { xs: 8, md: 4 },
      }}
    >
      <Container maxWidth="xl" sx={{ px: { xs: 2, md: 6 } }}>
        <Grid container spacing={4} alignItems="center">
          {/* Left Column - Content */}
          <Grid item xs={12} md={7} lg={6}>
            <motion.div
              variants={containerVariants}
              initial="hidden"
              animate="visible"
            >
              {/* Availability Badge */}
              <motion.div variants={childVariants}>
                <Chip
                  label={
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                      <Box
                        sx={{
                          width: 8,
                          height: 8,
                          borderRadius: '50%',
                          background: '#22c55e',
                          animation: 'pulse 2s ease-in-out infinite',
                          '@keyframes pulse': {
                            '0%, 100%': {
                              boxShadow: '0 0 0 0 rgba(34,197,94,0.4)',
                            },
                            '50%': {
                              boxShadow: '0 0 0 8px rgba(34,197,94,0)',
                            },
                          },
                        }}
                      />
                      Available for new opportunities
                    </Box>
                  }
                  variant="outlined"
                  sx={{
                    mb: 4,
                    borderColor: 'rgba(100, 255, 218, 0.2)',
                    color: '#8892b0',
                    fontSize: '0.82rem',
                    height: 36,
                    '& .MuiChip-label': { px: 2 },
                    background: 'rgba(100, 255, 218, 0.03)',
                    backdropFilter: 'blur(10px)',
                  }}
                />
              </motion.div>

              {/* Main Title */}
              <motion.div variants={childVariants}>
                <Typography
                  variant="h1"
                  sx={{
                    fontSize: { xs: '2.5rem', sm: '3.5rem', md: '4rem', lg: '4.5rem' },
                    fontWeight: 800,
                    lineHeight: 1.1,
                    mb: 1,
                    color: '#e6f1ff',
                  }}
                >
                  <CharacterReveal text="Hi, I'm" delay={0.5} />
                </Typography>
              </motion.div>

              {/* Name */}
              <motion.div variants={childVariants}>
                <Typography
                  variant="h1"
                  sx={{
                    fontSize: { xs: '2.8rem', sm: '3.8rem', md: '4.5rem', lg: '5rem' },
                    fontWeight: 800,
                    lineHeight: 1.1,
                    mb: 3,
                    background: 'linear-gradient(135deg, #a855f7 0%, #3b82f6 50%, #64ffda 100%)',
                    backgroundSize: '200% 100%',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                    animation: 'shimmer 4s ease-in-out infinite',
                  }}
                >
                  <CharacterReveal text="Kalyani Ghosh" delay={0.9} />
                </Typography>
              </motion.div>

              {/* Typewriter Role */}
              <motion.div variants={childVariants}>
                <Box
                  sx={{
                    fontFamily: '"JetBrains Mono", monospace',
                    fontSize: { xs: '1rem', sm: '1.2rem', md: '1.4rem' },
                    color: '#a855f7',
                    mb: 3,
                    display: 'flex',
                    alignItems: 'center',
                    gap: 1,
                  }}
                >
                  <Box component="span" sx={{ opacity: 0.5 }}>{'<'}</Box>
                  <TypeAnimation
                    sequence={typeSequence}
                    wrapper="span"
                    speed={50}
                    repeat={Infinity}
                    style={{ display: 'inline-block' }}
                  />
                  <Box component="span" sx={{ opacity: 0.5 }}>{'/>'}</Box>
                </Box>
              </motion.div>

              {/* Description */}
              <motion.div variants={childVariants}>
                <Typography
                  variant="body1"
                  sx={{
                    color: '#8892b0',
                    fontSize: { xs: '0.95rem', md: '1.05rem' },
                    maxWidth: 540,
                    mb: 5,
                    lineHeight: 1.8,
                    '& strong': {
                      color: '#ccd6f6',
                      fontWeight: 600,
                    },
                  }}
                >
                  Delivering scalable frontend solutions to <strong>10K+ active users</strong>.
                  Expert in React.js, TypeScript & Redux — boosting team velocity by{' '}
                  <strong>40%</strong> and shipping features <strong>20% faster</strong> with{' '}
                  <strong>85%+ test coverage</strong>.
                </Typography>
              </motion.div>

              {/* CTA Buttons */}
              <motion.div variants={childVariants}>
                <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2} sx={{ mb: 6 }}>
                  <MagneticButton>
                    <Button
                      variant="contained"
                      onClick={() => handleScrollTo('contact')}
                      sx={{
                        background: 'linear-gradient(135deg, #a855f7 0%, #3b82f6 100%)',
                        color: '#fff',
                        fontWeight: 700,
                        fontSize: '0.95rem',
                        px: 4,
                        py: 1.5,
                        borderRadius: 8,
                        '&:hover': {
                          background: 'linear-gradient(135deg, #c084fc 0%, #60a5fa 100%)',
                          transform: 'translateY(-3px)',
                          boxShadow: '0 12px 40px rgba(168, 85, 247, 0.4)',
                        },
                        transition: 'all 0.3s ease',
                      }}
                    >
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                        <span role="img" aria-label="mail">✉️</span> Get In Touch
                      </Box>
                    </Button>
                  </MagneticButton>
                  <MagneticButton>
                    <Button
                      variant="outlined"
                      onClick={() => handleScrollTo('projects')}
                      sx={{
                        color: '#e6f1ff',
                        borderColor: 'rgba(255, 255, 255, 0.1)',
                        background: 'rgba(255, 255, 255, 0.03)',
                        fontWeight: 600,
                        fontSize: '0.95rem',
                        px: 4,
                        py: 1.5,
                        borderRadius: 8,
                        '&:hover': {
                          borderColor: '#a855f7',
                          background: 'rgba(168, 85, 247, 0.1)',
                          transform: 'translateY(-3px)',
                        },
                        transition: 'all 0.3s ease',
                      }}
                    >
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                        <span role="img" aria-label="folder">📁</span> View Projects
                      </Box>
                    </Button>
                  </MagneticButton>
                </Stack>
              </motion.div>

              {/* Stats */}
              <motion.div variants={childVariants}>
                <Stack
                  direction="row"
                  spacing={{ xs: 3, md: 5 }}
                  sx={{ flexWrap: 'wrap' }}
                >
                  {[
                    { value: '2.5+', label: 'Years Experience' },
                    { value: '10k+', label: 'Active Users' },
                    { value: '12+', label: 'Enterprise Launches' },
                  ].map((stat, i) => (
                    <motion.div
                      key={stat.label}
                      initial={{ opacity: 0, scale: 0.5 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: 1.8 + i * 0.15, duration: 0.5, type: 'spring', stiffness: 200 }}
                    >
                      <Box>
                        <Typography
                          variant="h3"
                          sx={{
                            fontSize: { xs: '1.6rem', md: '2rem' },
                            fontWeight: 800,
                            background: 'linear-gradient(135deg, #a855f7, #3b82f6)',
                            WebkitBackgroundClip: 'text',
                            WebkitTextFillColor: 'transparent',
                            lineHeight: 1.2,
                          }}
                        >
                          {stat.value}
                        </Typography>
                        <Typography
                          variant="caption"
                          sx={{
                            color: '#64748b',
                            fontSize: '0.7rem',
                            fontWeight: 500,
                            textTransform: 'uppercase',
                            letterSpacing: '0.06em',
                          }}
                        >
                          {stat.label}
                        </Typography>
                      </Box>
                    </motion.div>
                  ))}
                </Stack>
              </motion.div>
            </motion.div>
          </Grid>

          {/* Right Column - Image & Badges */}
          <Grid item xs={12} md={5} lg={6}>
            <Box
              sx={{
                position: 'relative',
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',
                mt: { xs: 8, md: 0 },
                height: { xs: 450, md: 550 },
              }}
            >
              {/* Outer stroke glowing ring */}
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 1, delay: 1.2 }}
                style={{
                  position: 'absolute',
                  width: '85%',
                  paddingBottom: '85%',
                  borderRadius: '50%',
                  background: 'linear-gradient(135deg, rgba(168,85,247,0.15) 0%, rgba(59,130,246,0.15) 100%)',
                  border: '2px solid rgba(168,85,247,0.5)',
                  boxShadow: '0 0 60px rgba(168, 85, 247, 0.25)',
                }}
              />

              {/* Profile Image Wrapper */}
              <motion.div
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 1.4, ease: "easeOut" }}
                style={{
                  position: 'absolute',
                  zIndex: 2,
                  width: '80%',
                  height: '80%',
                  borderRadius: '50%',
                  overflow: 'hidden',
                  border: '4px solid #0a0a0a'
                }}
              >
                <Box
                  component="img"
                  src={heroImg}
                  alt="Kalyani Ghosh"
                  sx={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                    objectPosition: 'center',
                  }}
                  onError={(e) => {
                    const target = e.target as HTMLImageElement;
                    target.src = 'https://ui-avatars.com/api/?name=Kalyani+Ghosh&background=0D8ABC&color=fff&size=512';
                  }}
                />
              </motion.div>

              {/* Floating Badges */}
              <FloatingBadge
                icon="⚛️"
                title="React.js"
                subtitle="Expert Level"
                position={{ top: '8%', right: '-5%' }}
                delay={1.8}
              />
              
              <FloatingBadge
                icon="🏆"
                title="92%+ Coverage"
                subtitle="Jest Testing"
                position={{ bottom: '20%', left: '-10%' }}
                delay={2.1}
              />

              <FloatingBadge
                icon="🚀"
                title="30% Faster"
                subtitle="Performance"
                position={{ bottom: '5%', right: '-8%' }}
                delay={2.4}
              />
            </Box>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
};

export default Hero;
