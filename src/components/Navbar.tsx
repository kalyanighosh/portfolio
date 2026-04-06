import { useState, useEffect, useCallback, useMemo } from 'react';
import {
  AppBar, Toolbar, Box, Button, IconButton, Drawer,
  List, ListItem, ListItemButton, ListItemText, useMediaQuery,
  useTheme, Container,
} from '@mui/material';
import MenuIcon from '@mui/icons-material/Menu';
import CloseIcon from '@mui/icons-material/Close';
import { motion, AnimatePresence } from 'framer-motion';
import { NAV_ITEMS } from '../data/portfolio';

const Navbar: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('');
  const [mobileOpen, setMobileOpen] = useState(false);
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));

  const handleScroll = useCallback(() => {
    setScrolled(window.scrollY > 50);

    // Determine active section
    const sections = NAV_ITEMS.map((item) => item.href.slice(1));
    for (let i = sections.length - 1; i >= 0; i--) {
      const el = document.getElementById(sections[i]);
      if (el && el.offsetTop - 200 <= window.scrollY) {
        setActiveSection(sections[i]);
        break;
      }
    }
  }, []);

  useEffect(() => {
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [handleScroll]);

  const handleNavClick = useCallback(
    (href: string) => {
      setMobileOpen(false);
      const el = document.querySelector(href);
      if (el) {
        const offset = el.getBoundingClientRect().top + window.scrollY - 80;
        window.scrollTo({ top: offset, behavior: 'smooth' });
      }
    },
    []
  );

  const logoVariants = useMemo(() => ({
    initial: { opacity: 0, x: -20 },
    animate: { opacity: 1, x: 0, transition: { duration: 0.5 } },
  }), []);

  return (
    <>
      <AppBar
        position="fixed"
        elevation={0}
        sx={{
          background: scrolled
            ? 'rgba(10, 10, 10, 0.88)'
            : 'transparent',
          backdropFilter: scrolled ? 'blur(20px)' : 'none',
          borderBottom: scrolled
            ? '1px solid rgba(100, 255, 218, 0.08)'
            : '1px solid transparent',
          transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
        }}
      >
        <Container maxWidth="lg">
          <Toolbar sx={{ justifyContent: 'space-between', px: { xs: 0 }, minHeight: { xs: 64, md: 70 } }}>
            <motion.div {...logoVariants}>
              <Box
                component="a"
                href="#hero"
                onClick={(e: React.MouseEvent) => {
                  e.preventDefault();
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                sx={{
                  fontSize: '1.6rem',
                  fontWeight: 800,
                  background: 'linear-gradient(135deg, #64ffda, #00bcd4)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  cursor: 'pointer',
                  userSelect: 'none',
                  letterSpacing: '-0.02em',
                }}
              >
                KG
                <Box
                  component="span"
                  sx={{
                    WebkitTextFillColor: 'rgba(100,255,218,0.4)',
                    fontWeight: 400,
                  }}
                >
                  .
                </Box>
              </Box>
            </motion.div>

            {isMobile ? (
              <IconButton
                onClick={() => setMobileOpen(true)}
                sx={{ color: '#64ffda' }}
                aria-label="Open menu"
              >
                <MenuIcon />
              </IconButton>
            ) : (
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                {NAV_ITEMS.map((item, i) => (
                  <motion.div
                    key={item.href}
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1 * i, duration: 0.4 }}
                  >
                    <Button
                      onClick={() => handleNavClick(item.href)}
                      sx={{
                        color:
                          activeSection === item.href.slice(1)
                            ? '#64ffda'
                            : '#8892b0',
                        fontWeight: 500,
                        fontSize: '0.88rem',
                        borderRadius: 6,
                        px: 2,
                        position: 'relative',
                        '&:hover': {
                          color: '#64ffda',
                          background: 'rgba(100, 255, 218, 0.06)',
                        },
                        ...(activeSection === item.href.slice(1) && {
                          background: 'rgba(100, 255, 218, 0.08)',
                        }),
                      }}
                    >
                      {item.label}
                    </Button>
                  </motion.div>
                ))}
                <motion.div
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.5, duration: 0.4 }}
                >
                  <Button
                    variant="outlined"
                    onClick={() => handleNavClick('#contact')}
                    sx={{
                      color: '#64ffda',
                      borderColor: '#64ffda',
                      ml: 1,
                      fontWeight: 600,
                      '&:hover': {
                        borderColor: '#64ffda',
                        background: 'rgba(100, 255, 218, 0.08)',
                        transform: 'translateY(-2px)',
                      },
                      transition: 'all 0.3s ease',
                    }}
                  >
                    Let's Talk
                  </Button>
                </motion.div>
              </Box>
            )}
          </Toolbar>
        </Container>
      </AppBar>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <Drawer
            anchor="right"
            open={mobileOpen}
            onClose={() => setMobileOpen(false)}
            PaperProps={{
              sx: {
                width: 280,
                background: 'rgba(10, 10, 10, 0.95)',
                backdropFilter: 'blur(30px)',
                borderLeft: '1px solid rgba(100, 255, 218, 0.1)',
              },
            }}
          >
            <Box sx={{ p: 2, display: 'flex', justifyContent: 'flex-end' }}>
              <IconButton
                onClick={() => setMobileOpen(false)}
                sx={{ color: '#64ffda' }}
                aria-label="Close menu"
              >
                <CloseIcon />
              </IconButton>
            </Box>
            <List sx={{ px: 2 }}>
              {NAV_ITEMS.map((item) => (
                <ListItem key={item.href} disablePadding>
                  <ListItemButton
                    onClick={() => handleNavClick(item.href)}
                    sx={{
                      borderRadius: 2,
                      mb: 0.5,
                      color:
                        activeSection === item.href.slice(1)
                          ? '#64ffda'
                          : '#ccd6f6',
                      '&:hover': { background: 'rgba(100, 255, 218, 0.06)' },
                    }}
                  >
                    <ListItemText
                      primary={item.label}
                      primaryTypographyProps={{ fontWeight: 500 }}
                    />
                  </ListItemButton>
                </ListItem>
              ))}
              <ListItem disablePadding sx={{ mt: 2 }}>
                <Button
                  fullWidth
                  variant="outlined"
                  onClick={() => handleNavClick('#contact')}
                  sx={{
                    color: '#64ffda',
                    borderColor: '#64ffda',
                    '&:hover': {
                      borderColor: '#64ffda',
                      background: 'rgba(100, 255, 218, 0.08)',
                    },
                  }}
                >
                  Let's Talk
                </Button>
              </ListItem>
            </List>
          </Drawer>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;
