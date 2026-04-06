import { Box, Typography } from '@mui/material';
import { motion } from 'framer-motion';
import AnimatedSection from './AnimatedSection';

interface SectionHeaderProps {
  label: string;
  title: string;
  highlight: string;
  subtitle?: string;
}

/**
 * Consistent section header with animated label, gradient title, and subtitle
 */
const SectionHeader: React.FC<SectionHeaderProps> = ({
  label,
  title,
  highlight,
  subtitle,
}) => {
  return (
    <AnimatedSection>
      <Box sx={{ textAlign: 'center', mb: { xs: 6, md: 9 } }}>
        <Typography
          variant="overline"
          sx={{
            fontFamily: '"JetBrains Mono", monospace',
            color: '#64ffda',
            letterSpacing: '0.15em',
            fontSize: '0.8rem',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 1.5,
            mb: 2,
            '&::before, &::after': {
              content: '""',
              width: 28,
              height: 1,
              background: 'rgba(100, 255, 218, 0.4)',
            },
          }}
        >
          {label}
        </Typography>

        <motion.div
          initial={{ scale: 0.9 }}
          whileInView={{ scale: 1 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
        >
          <Typography
            variant="h2"
            sx={{
              fontSize: { xs: '2rem', sm: '2.5rem', md: '3rem' },
              fontWeight: 800,
              letterSpacing: '-0.03em',
              mb: subtitle ? 2 : 0,
            }}
          >
            {title}{' '}
            <Box
              component="span"
              sx={{
                background: 'linear-gradient(135deg, #64ffda 0%, #48c9b0 50%, #00bcd4 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
              }}
            >
              {highlight}
            </Box>
          </Typography>
        </motion.div>

        {subtitle && (
          <Typography
            variant="body1"
            sx={{
              color: '#8892b0',
              maxWidth: 600,
              mx: 'auto',
              fontSize: '1.05rem',
            }}
          >
            {subtitle}
          </Typography>
        )}
      </Box>
    </AnimatedSection>
  );
};

export default SectionHeader;
