import { Box, Container, Typography, IconButton, Stack } from '@mui/material';
import EmailIcon from '@mui/icons-material/Email';
import LinkedInIcon from '@mui/icons-material/LinkedIn';
import PhoneIcon from '@mui/icons-material/Phone';
import KeyboardArrowUpIcon from '@mui/icons-material/KeyboardArrowUp';
import { motion, AnimatePresence } from 'framer-motion';
import { useState, useEffect, useCallback } from 'react';

const Footer: React.FC = () => {
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowScrollTop(window.scrollY > 500);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollToTop = useCallback(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const socialLinks = [
    { icon: <EmailIcon />, href: 'mailto:kalyanighosh265@gmail.com', label: 'Email' },
    { icon: <LinkedInIcon />, href: 'https://linkedin.com/in/kalyanighosh', label: 'LinkedIn' },
    { icon: <PhoneIcon />, href: 'tel:+916206213028', label: 'Phone' },
  ];

  return (
    <>
      <Box
        component="footer"
        sx={{
          py: 4,
          borderTop: '1px solid rgba(255, 255, 255, 0.05)',
          position: 'relative',
          zIndex: 2,
        }}
      >
        <Container maxWidth="lg">
          <Box
            sx={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              flexWrap: 'wrap',
              gap: 2,
            }}
          >
            <Typography sx={{ fontSize: '0.85rem', color: '#64748b' }}>
              
             © Kalyani Ghosh — All rights reserved
            </Typography>

            <Stack direction="row" spacing={1}>
              {socialLinks.map((link) => (
                <IconButton
                  key={link.label}
                  component="a"
                  href={link.href}
                  target={link.label === 'LinkedIn' ? '_blank' : undefined}
                  rel={link.label === 'LinkedIn' ? 'noopener noreferrer' : undefined}
                  aria-label={link.label}
                  sx={{
                    color: '#8892b0',
                    border: '1px solid rgba(255, 255, 255, 0.06)',
                    borderRadius: 2,
                    width: 40,
                    height: 40,
                    transition: 'all 0.3s ease',
                    '&:hover': {
                      color: '#64ffda',
                      borderColor: 'rgba(100, 255, 218, 0.3)',
                      transform: 'translateY(-2px)',
                    },
                  }}
                >
                  {link.icon}
                </IconButton>
              ))}
            </Stack>
          </Box>
        </Container>
      </Box>

      {/* Scroll to Top */}
      <AnimatePresence>
        {showScrollTop && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.8 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.8 }}
            transition={{ duration: 0.3 }}
            style={{
              position: 'fixed',
              bottom: 32,
              right: 32,
              zIndex: 999,
            }}
          >
            <IconButton
              onClick={scrollToTop}
              aria-label="Scroll to top"
              sx={{
                width: 48,
                height: 48,
                background: 'linear-gradient(135deg, #64ffda, #00bcd4)',
                color: '#0a0a0a',
                boxShadow: '0 8px 30px rgba(100, 255, 218, 0.3)',
                '&:hover': {
                  background: 'linear-gradient(135deg, #9effed, #48c9b0)',
                  transform: 'translateY(-4px)',
                },
                transition: 'all 0.3s ease',
              }}
            >
              <KeyboardArrowUpIcon />
            </IconButton>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Footer;
