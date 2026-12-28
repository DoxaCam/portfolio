import { useState } from 'react'
import { Box, Button, Container, TextField, Typography } from '@mui/material'
import INFO from '../data/user'

function Contact() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', message: '' })

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  // GitHub Pages has no backend, so open the visitor's email app instead.
  const handleSubmit = () => {
    const subject = `Portfolio message from ${form.name || 'a visitor'}`
    const body = [
      form.message,
      '',
      `Name: ${form.name}`,
      `Email: ${form.email}`,
      `Phone: ${form.phone}`,
    ].join('\r\n')
    window.location.href = `mailto:${INFO.main.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
  }

  return (
    <Container maxWidth="md" sx={{ py: 4 }}>
      <div className="subtitlee">
        {"Contact Me"}
      </div>
      <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: '1fr 1fr' }, gap: 3 }}>
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
          <TextField
            label="Name"
            name="name"
            value={form.name}
            onChange={handleChange}
            fullWidth
          />
          <TextField
            label="Email"
            name="email"
            type="email"
            value={form.email}
            onChange={handleChange}
            fullWidth
          />
          <TextField
            label="Phone number"
            name="phone"
            type="tel"
            value={form.phone}
            onChange={handleChange}
            fullWidth
          />
          <Button variant="contained" size="large" onClick={handleSubmit} fullWidth>
            Send
          </Button>
        </Box>

        <TextField
          label="Message"
          name="message"
          value={form.message}
          onChange={handleChange}
          multiline
          rows={11}
          fullWidth
        />
      </Box>
    </Container>
  )
}

export default Contact
