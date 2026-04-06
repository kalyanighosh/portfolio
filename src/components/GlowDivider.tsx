import { Box } from '@mui/material';

/**
 * Animated glowing divider with a traveling comet-light effect.
 * Placed between sections to add visual rhythm and separation.
 */
const GlowDivider: React.FC = () => {
  return (
    <Box
      sx={{
        py: { xs: 2, md: 3 },
        display: 'flex',
        justifyContent: 'center',
        position: 'relative',
        zIndex: 1,
      }}
    >
      <div className="glow-divider" />
    </Box>
  );
};

export default GlowDivider;
