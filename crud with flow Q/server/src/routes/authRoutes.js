const express = require('express');
const router = express.Router();

router.post('/login', (req, res) => {
  debugger; // This will pause execution
  const { email, password } = req.body;
  
  // Simple validation (replace with real user validation)
  if (email === 'admin@test.com' && password === 'admin123') {
    res.json({ 
      token: 'valid-token',
      message: 'Login successful' 
    });
  } else {
    res.status(401).json({ error: 'Invalid credentials' });
  }
});

module.exports = router;