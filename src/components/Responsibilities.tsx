import { Box, Container, Typography } from '@mui/material';
import Grid from '@mui/material/Grid';
import { motion, useMotionValue, useTransform } from 'framer-motion';
import SectionHeader from './SectionHeader';
import AnimatedSection from './AnimatedSection';
import { RESPONSIBILITIES } from '../data/portfolio';

const Responsibilities: React.FC = () => {
  return (
    <Box
      component="section"
      sx={{ py: { xs: 6, md: 8 }, position: 'relative', zIndex: 1 }}
    >
      {/* ✅ Increased width */}
      <Container maxWidth="xl">
        <SectionHeader
          label="What I Do"
          title="Key"
          highlight="Responsibilities"
          subtitle="Core areas where I drive impact in every project I work on."
        />

        {/* ✅ Slightly tighter spacing for bigger cards */}
        <Grid container spacing={2.5} alignItems="stretch">
          {RESPONSIBILITIES.map((resp, i) => (
            <Grid item xs={12} sm={6} md={4} key={resp.title}>
              <AnimatedSection delay={0.08 * i} style={{ height: '100%' }}>
                <ResponsibilityCard {...resp} />
              </AnimatedSection>
            </Grid>
          ))}
        </Grid>
      </Container>
    </Box>
  );
};

/** Individual card with 3D tilt on hover */
const ResponsibilityCard: React.FC<{
  icon: string;
  title: string;
  description: string;
}> = ({ icon, title, description }) => {
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const rotateX = useTransform(y, [-100, 100], [6, -6]);
  const rotateY = useTransform(x, [-100, 100], [-6, 6]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    x.set(e.clientX - rect.left - rect.width / 2);
    y.set(e.clientY - rect.top - rect.height / 2);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        rotateX,
        rotateY,
        perspective: 800,
        height: '100%',
        display: 'flex',
      }}
      whileHover={{ scale: 1.03 }} // 🔥 slightly enhanced hover
      transition={{ duration: 0.2 }}
    >
      <Box
        sx={{
          p: 4, // ✅ slightly increased padding
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'flex-start',
          background: 'rgba(255, 255, 255, 0.02)',
          border: '1px solid rgba(255, 255, 255, 0.05)',
          borderRadius: 3,
          position: 'relative',
          overflow: 'hidden',
          transition: 'all 0.3s ease',

          '&:hover': {
            borderColor: 'rgba(100, 255, 218, 0.25)',
            '&::after': { transform: 'scaleX(1)' },
          },

          '&::after': {
            content: '""',
            position: 'absolute',
            bottom: 0,
            left: 0,
            width: '100%',
            height: 2,
            background: 'linear-gradient(90deg, #64ffda, #00bcd4)',
            transform: 'scaleX(0)',
            transition: 'transform 0.4s ease',
            transformOrigin: 'left',
          },
        }}
      >
        <Typography sx={{ fontSize: '2rem', mb: 2 }}>
          {icon}
        </Typography>

        <Typography
          sx={{
            fontWeight: 600,
            fontSize: '1.05rem',
            mb: 1,
            color: '#e6f1ff',
          }}
        >
          {title}
        </Typography>

        <Typography
          sx={{
            fontSize: '0.9rem',
            color: '#8892b0',
            lineHeight: 1.7,
            wordBreak: 'break-word',
          }}
        >
          {description}
        </Typography>
      </Box>
    </motion.div>
  );
};

export default Responsibilities;