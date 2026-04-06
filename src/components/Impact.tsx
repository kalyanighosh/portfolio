import { useRef, useEffect, useState, useCallback } from 'react';
import { Box, Container, Typography, Grid } from '@mui/material';
import { motion } from 'framer-motion';
import SectionHeader from './SectionHeader';
import AnimatedSection from './AnimatedSection';
import { IMPACT_METRICS } from '../data/portfolio';

/** Animated counter */
const AnimatedCounter: React.FC<{ value: string; duration?: number }> = ({
  value,
  duration = 2000,
}) => {
  const [display, setDisplay] = useState('0');
  const ref = useRef<HTMLSpanElement>(null);
  const hasAnimated = useRef(false);

  const animate = useCallback(() => {
    if (hasAnimated.current) return;
    hasAnimated.current = true;

    const numericPart = parseFloat(value.replace(/[^0-9.]/g, ''));
    const suffix = value.replace(/[0-9.]/g, '');
    const isDecimal = value.includes('.');

    if (isNaN(numericPart)) {
      setDisplay(value);
      return;
    }

    const startTime = performance.now();

    const step = (currentTime: number) => {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);

      const eased =
        progress < 1
          ? 1 -
            Math.pow(2, -10 * progress) *
              Math.cos((progress * 10 - 0.75) * (2 * Math.PI / 3))
          : 1;

      const current = numericPart * Math.min(eased, 1);

      setDisplay(
        isDecimal
          ? current.toFixed(1) + suffix
          : Math.floor(current) + suffix
      );

      if (progress < 1) {
        requestAnimationFrame(step);
      } else {
        setDisplay(value);
      }
    };

    requestAnimationFrame(step);
  }, [value, duration]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => entry.isIntersecting && animate(),
      { threshold: 0.3 }
    );

    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [animate]);

  return <span ref={ref}>{display}</span>;
};

const Impact: React.FC = () => {
  const renderCard = (metric: (typeof IMPACT_METRICS)[0], i: number) => (
    <AnimatedSection delay={0.12 * i}>
      <motion.div whileHover={{ y: -8, scale: 1.02 }}>
        {/* FIXED SIZE WRAPPER */}
        <Box
          sx={{
            width: 260,
            height: 220,
            display: 'flex',
          }}
        >
          <Box
            sx={{
              p: 3,
              width: '100%',
              height: '100%',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'center',
              alignItems: 'center',
              background: 'rgba(255,255,255,0.02)',
              border: '1px solid rgba(255,255,255,0.05)',
              borderRadius: 3,
              textAlign: 'center',
              transition: 'all 0.3s ease',
              '&:hover': {
                borderColor: 'rgba(100,255,218,0.25)',
                boxShadow: '0 15px 40px rgba(100,255,218,0.08)',
              },
            }}
          >
            {/* Icon */}
            <Typography sx={{ fontSize: '2rem', mb: 1 }}>
              {metric.icon}
            </Typography>

            {/* Value */}
            <Typography
              sx={{
                fontSize: '2rem',
                fontWeight: 700,
                background: 'linear-gradient(135deg,#64ffda,#00bcd4)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
              }}
            >
              <AnimatedCounter value={metric.value} />
            </Typography>

            {/* Label */}
            <Typography sx={{ fontWeight: 600, fontSize: '0.95rem', mt: 1 }}>
              {metric.label}
            </Typography>

            {/* Description */}
            <Typography sx={{ fontSize: '0.8rem', color: '#8892b0', mt: 0.5 }}>
              {metric.description}
            </Typography>
          </Box>
        </Box>
      </motion.div>
    </AnimatedSection>
  );

  return (
    <Box
      id="impact"
      component="section"
      margin-bottom={3}
      sx={{
        py: { xs: 6, md: 8 },
        background: 'rgba(17,17,17,0.5)',
      }}
    >
      <Container maxWidth="lg">
        <SectionHeader
          label="Results"
          title="Recognition &"
          highlight="Impact"
          subtitle="Measurable outcomes that demonstrate my commitment."
        />

        {/* TRIANGULAR LAYOUT */}
        <Grid container spacing={3} justifyContent="center">
          {/* Top card */}
          <Grid item display="flex" justifyContent="center">
            {IMPACT_METRICS[0] && renderCard(IMPACT_METRICS[0], 0)}
          </Grid>

          {/* Bottom 2 cards */}
          <Grid item xs={12}>
            <Grid container spacing={3} justifyContent="center">
              {[1, 2].map((i) => (
                <Grid
                  item
                  key={i}
                  display="flex"
                  justifyContent="center"
                >
                  {IMPACT_METRICS[i] && renderCard(IMPACT_METRICS[i], i)}
                </Grid>
              ))}
            </Grid>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
};

export default Impact;