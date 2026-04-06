import { Box, Container, Typography, Grid } from '@mui/material';
import { motion } from 'framer-motion';
import SectionHeader from './SectionHeader';
import AnimatedSection from './AnimatedSection';

const HIGHLIGHTS = [
  { icon: '🔥', value: '40%', label: 'Team Velocity Boost' },
  { icon: '⚡', value: '20%', label: 'Faster Delivery' },
  { icon: '🧪', value: '92%+', label: 'Test Coverage' },
  { icon: '🛡️', value: '99.8%', label: 'Production Uptime' },
];

const INFO_CARDS = [
  { icon: '📍', title: 'Location', sub: 'Bangalore, India' },
  { icon: '💼', title: 'Current Role', sub: 'React.js Developer at eReleGo Technologies' },
  { icon: '🎓', title: 'Education', sub: 'B.Tech — Electrical & Electronics Engineering' },
  { icon: '🏗️', title: 'Industry Focus', sub: 'Enterprise SaaS & No-Code Platforms' },
  { icon: '📧', title: 'Email', sub: 'kalyanighosh265@gmail.com' },
];

const About: React.FC = () => {
  return (
    <Box
      id="about"
      component="section"
      sx={{ py: { xs: 6, md: 8 } }}
    >
      <Container maxWidth="lg">
        <SectionHeader
          label="About Me"
          title="Crafting Digital"
          highlight="Experiences"
          subtitle="Passionate about building high-performance, accessible web apps."
        />

        <Grid container spacing={6} alignItems="flex-start">
          {/* LEFT */}
          <Grid item xs={12} md={6}>
            <AnimatedSection direction="left">
              <Typography
                variant="h5"
                sx={{ fontWeight: 700, mb: 2.5, color: '#e6f1ff' }}
              >
                Building the Future of Web
              </Typography>

              <Typography sx={{ color: '#8892b0', mb: 2 }}>
                I'm a React.js Developer based in{' '}
                <strong style={{ color: '#ccd6f6' }}>Bangalore</strong> with{' '}
                <strong style={{ color: '#ccd6f6' }}>2.5+ years</strong> experience.
              </Typography>

              <Typography sx={{ color: '#8892b0', mb: 4 }}>
                I build scalable UI systems and no-code platforms for enterprise SaaS.
              </Typography>
            </AnimatedSection>

            {/* HIGHLIGHTS */}
            <Grid container spacing={2}>
              {HIGHLIGHTS.map((h, i) => (
                <Grid item xs={6} key={h.label}>
                  <AnimatedSection delay={0.1 * i}>
                    <motion.div whileHover={{ y: -6 }}>
                      <Box
                        sx={{
                          height: 120, // ✅ equal height
                          display: 'flex',
                          flexDirection: 'column',
                          justifyContent: 'center',

                          p: 2,
                          borderRadius: 3,
                          background: 'rgba(100,255,218,0.03)',
                          border: '1px solid rgba(100,255,218,0.08)',

                          '&:hover': {
                            borderColor: 'rgba(100,255,218,0.25)',
                          },
                        }}
                      >
                        <Typography sx={{ fontSize: '1.3rem' }}>
                          {h.icon}
                        </Typography>

                        <Typography
                          sx={{
                            fontSize: '1.4rem',
                            fontWeight: 800,
                            background:
                              'linear-gradient(135deg,#64ffda,#00bcd4)',
                            WebkitBackgroundClip: 'text',
                            WebkitTextFillColor: 'transparent',
                          }}
                        >
                          {h.value}
                        </Typography>

                        <Typography
                          sx={{ fontSize: '0.75rem', color: '#64748b' }}
                        >
                          {h.label}
                        </Typography>
                      </Box>
                    </motion.div>
                  </AnimatedSection>
                </Grid>
              ))}
            </Grid>
          </Grid>

          {/* RIGHT */}
          <Grid item xs={12} md={6}>
            <Grid container spacing={2}>
              {INFO_CARDS.map((card, i) => (
                <Grid item xs={12} key={card.title}>
                  <AnimatedSection delay={0.08 * i} direction="right">
                    <motion.div whileHover={{ x: 8 }}>
                      <Box
                        sx={{
                          display: 'flex',
                          alignItems: 'center',
                          gap: 2,
                          height: 80, // ✅ equal height

                          p: 2,
                          borderRadius: 3,
                          background: 'rgba(255,255,255,0.02)',
                          border: '1px solid rgba(255,255,255,0.05)',

                          '&:hover': {
                            borderColor: 'rgba(100,255,218,0.2)',
                          },
                        }}
                      >
                        <Box
                          sx={{
                            width: 40,
                            height: 40,
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            borderRadius: 2,
                            background: 'rgba(100,255,218,0.06)',
                            fontSize: '1.2rem',
                          }}
                        >
                          {card.icon}
                        </Box>

                        <Box>
                          <Typography
                            sx={{
                              fontWeight: 600,
                              fontSize: '0.9rem',
                              color: '#e6f1ff',
                            }}
                          >
                            {card.title}
                          </Typography>

                          <Typography
                            sx={{
                              fontSize: '0.8rem',
                              color: '#64748b',
                            }}
                          >
                            {card.sub}
                          </Typography>
                        </Box>
                      </Box>
                    </motion.div>
                  </AnimatedSection>
                </Grid>
              ))}
            </Grid>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
};

export default About;