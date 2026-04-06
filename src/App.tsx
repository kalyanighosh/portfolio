import { CssBaseline, ThemeProvider, Box } from '@mui/material';
import { theme } from './theme';
import { useCursorGlow } from './hooks';
import {
  ParticleCanvas,
  ScrollProgress,
  Navbar,
  Hero,
  GlowDivider,
  About,
  Skills,
  Experience,
  Projects,
  Responsibilities,
  Impact,
  Contact,
  Footer,
} from './components';
import './index.css';

const App: React.FC = () => {
  // Activate cursor glow effect
  useCursorGlow();

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />

      {/* Scroll Progress Bar */}
      <ScrollProgress />

      {/* Background Effects */}
      <ParticleCanvas />

      {/* Ambient glow orbs */}
      <Box
        sx={{
          position: 'fixed',
          top: -200,
          right: -100,
          width: 500,
          height: 500,
          borderRadius: '50%',
          background: 'rgba(100, 255, 218, 0.03)',
          filter: 'blur(120px)',
          pointerEvents: 'none',
          zIndex: 0,
          animation: 'floatGlow 15s ease-in-out infinite',
          '@keyframes floatGlow': {
            '0%, 100%': { transform: 'translate(0, 0)' },
            '33%': { transform: 'translate(30px, -30px)' },
            '66%': { transform: 'translate(-20px, 20px)' },
          },
        }}
      />
      <Box
        sx={{
          position: 'fixed',
          bottom: -200,
          left: -100,
          width: 500,
          height: 500,
          borderRadius: '50%',
          background: 'rgba(0, 188, 212, 0.03)',
          filter: 'blur(120px)',
          pointerEvents: 'none',
          zIndex: 0,
          animation: 'floatGlow 18s ease-in-out infinite reverse',
        }}
      />

      {/* Main Application */}
      <Navbar />
      <Box component="main" sx={{ position: 'relative', zIndex: 1 }}>
        <Hero />
        <GlowDivider />
        <About />
        <GlowDivider />
        <Skills />
        <GlowDivider />
        <Experience />
        <GlowDivider />
        <Projects />
        <GlowDivider />
        <Responsibilities />
        <GlowDivider />
        <Impact />
        <GlowDivider />
        <Contact />
      </Box>
      <Footer />
    </ThemeProvider>
  );
};

export default App;
