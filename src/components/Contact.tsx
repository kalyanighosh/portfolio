import { useState, useCallback } from 'react';
import {
  Box,
  Container,
  Typography,
  Grid,
  TextField,
  Button,
  Snackbar,
  Alert,
} from '@mui/material';
import { motion } from 'framer-motion';
import SendIcon from '@mui/icons-material/Send';
import SectionHeader from './SectionHeader';
import AnimatedSection from './AnimatedSection';
import { CONTACT_INFO } from '../data/portfolio';

interface FormData {
  name: string;
  email: string;
  subject: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  message?: string;
}

const Contact: React.FC = () => {
  const [formData, setFormData] = useState<FormData>({
    name: '',
    email: '',
    subject: '',
    message: '',
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [snackOpen, setSnackOpen] = useState(false);

  const validate = useCallback((): boolean => {
    const newErrors: FormErrors = {};

    if (!formData.name.trim()) newErrors.name = 'Name is required';

    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Enter a valid email';
    }

    if (!formData.message.trim()) newErrors.message = 'Message is required';

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  }, [formData]);

  const handleChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      const { name, value } = e.target;

      setFormData((prev) => ({ ...prev, [name]: value }));

      if (errors[name as keyof FormErrors]) {
        setErrors((prev) => ({ ...prev, [name]: undefined }));
      }
    },
    [errors]
  );

  const handleSubmit = useCallback(
    (e: React.FormEvent) => {
      e.preventDefault();
      if (!validate()) return;

      const mailto = `mailto:kalyanighosh265@gmail.com?subject=${encodeURIComponent(
        formData.subject || 'Portfolio Contact'
      )}&body=${encodeURIComponent(
        `Hi Kalyani,\n\nName: ${formData.name}\nEmail: ${formData.email}\n\n${formData.message}`
      )}`;

      window.open(mailto, '_blank');
      setSnackOpen(true);
      setFormData({ name: '', email: '', subject: '', message: '' });
    },
    [formData, validate]
  );

  const inputStyles = {
    '& .MuiOutlinedInput-root': {
      color: '#ccd6f6',
      borderRadius: 2,
      '& fieldset': { borderColor: 'rgba(255,255,255,0.08)' },
      '&:hover fieldset': { borderColor: 'rgba(100,255,218,0.2)' },
      '&.Mui-focused fieldset': { borderColor: '#64ffda' },
      background: 'rgba(255,255,255,0.02)',
    },
    '& .MuiInputLabel-root': {
      color: '#64748b',
      '&.Mui-focused': { color: '#64ffda' },
    },
  };

  return (
    <>
      <Box
        id="contact"
        component="section"
        sx={{
          py: { xs: 6, md: 8 },
          background: 'rgba(17,17,17,0.5)',
        }}
      >
        <Container maxWidth="md">
          <SectionHeader
            label="Get In Touch"
            title="Let's Build Something"
            highlight="Amazing"
            subtitle="I'm always open to opportunities or a quick chat."
            
          />

          {/* CONTACT CARDS */}
          <AnimatedSection>
            <Grid container spacing={3} justifyContent="center" sx={{ mb: 6 }}>
              {CONTACT_INFO.map((info, i) => (
                <Grid
                  item
                  xs={12}
                  sm={6}
                  md={4}
                  key={info.label}
                  sx={{ display: 'flex', justifyContent: 'center' }}
                >
                  <motion.div
                    whileHover={{ y: -6 }}
                    transition={{ duration: 0.25 }}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    style={{ width: '100%', maxWidth: 260 }}
                  >
                    <Box
                      component="a"
                      href={info.href}
                      target={info.label === 'LinkedIn' ? '_blank' : undefined}
                      rel={
                        info.label === 'LinkedIn'
                          ? 'noopener noreferrer'
                          : undefined
                      }
                      sx={{
                        width: '100%',
                        height: 180,
                        display: 'flex',
                        flexDirection: 'column',
                        justifyContent: 'center',
                        alignItems: 'center',
                        p: 2.5,
                        background: 'rgba(255,255,255,0.02)',
                        border: '1px solid rgba(255,255,255,0.05)',
                        borderRadius: 3,
                        textAlign: 'center',
                        textDecoration: 'none',
                        transition: 'all 0.3s ease',

                        '&:hover': {
                          borderColor: 'rgba(100,255,218,0.25)',
                          background: 'rgba(100,255,218,0.03)',
                          boxShadow: '0 12px 40px rgba(100,255,218,0.06)',
                        },
                      }}
                    >
                      <Typography sx={{ fontSize: '1.6rem', mb: 1 }}>
                        {info.icon}
                      </Typography>

                      <Typography
                        sx={{
                          fontSize: '0.7rem',
                          color: '#64748b',
                          textTransform: 'uppercase',
                          letterSpacing: '0.06em',
                          fontWeight: 500,
                          mb: 0.5,
                        }}
                      >
                        {info.label}
                      </Typography>

                      <Typography
                        sx={{
                          fontSize: '0.9rem',
                          fontWeight: 600,
                          color: '#e6f1ff',
                          wordBreak: 'break-word',
                        }}
                      >
                        {info.value}
                      </Typography>
                    </Box>
                  </motion.div>
                </Grid>
              ))}
            </Grid>
          </AnimatedSection>

          {/* FORM */}
          <AnimatedSection>
            <Box
              component="form"
              onSubmit={handleSubmit}
              noValidate
              sx={{
                maxWidth: 600,
                mx: 'auto',
                display: 'flex',
                flexDirection: 'column',
                gap: 2,
              }}
            >
              <Grid container spacing={2}>
                <Grid item xs={12} sm={6}>
                  <TextField
                    fullWidth
                    label="Your Name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    error={!!errors.name}
                    helperText={errors.name}
                    sx={inputStyles}
                  />
                </Grid>

                <Grid item xs={12} sm={6}>
                  <TextField
                    fullWidth
                    label="Your Email"
                    name="email"
                    type="email"
                    value={formData.email}
                    onChange={handleChange}
                    error={!!errors.email}
                    helperText={errors.email}
                    sx={inputStyles}
                  />
                </Grid>
              </Grid>

              <TextField
                fullWidth
                label="Subject"
                name="subject"
                value={formData.subject}
                onChange={handleChange}
                sx={inputStyles}
              />

              <TextField
                fullWidth
                multiline
                rows={5}
                label="Your Message..."
                name="message"
                value={formData.message}
                onChange={handleChange}
                error={!!errors.message}
                helperText={errors.message}
                sx={inputStyles}
              />

              <Box sx={{ textAlign: 'center', mt: 1 }}>
                <Button
                  type="submit"
                  variant="contained"
                  endIcon={<SendIcon />}
                  sx={{
                    background:
                      'linear-gradient(135deg,#64ffda,#00bcd4)',
                    color: '#0a0a0a',
                    fontWeight: 700,
                    px: 5,
                    py: 1.5,
                    '&:hover': {
                      transform: 'translateY(-3px)',
                      boxShadow:
                        '0 12px 40px rgba(100,255,218,0.25)',
                    },
                  }}
                >
                  Send Message
                </Button>
              </Box>
            </Box>
          </AnimatedSection>
        </Container>
      </Box>

      <Snackbar
        open={snackOpen}
        autoHideDuration={4000}
        onClose={() => setSnackOpen(false)}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
      >
        <Alert severity="success">
          Message prepared! Email client should open.
        </Alert>
      </Snackbar>
    </>
  );
};

export default Contact;