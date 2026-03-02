const express = require('express');
const bcrypt = require('bcryptjs');
const pool = require('../db');
const router = express.Router();

// Login
router.post('/login', async (req, res) => {
  try {
    const { mobile_number, pin } = req.body;

    if (!mobile_number || !pin) {
      return res.status(400).json({ error: 'Mobile number and PIN required' });
    }

    const connection = await pool.getConnection();
    const [users] = await connection.execute(
      'SELECT * FROM users WHERE mobile_number = ?',
      [mobile_number]
    );

    if (users.length === 0) {
      connection.release();
      return res.status(401).json({ error: 'Invalid credentials' });
    }

    const user = users[0];
    const validPin = await bcrypt.compare(pin, user.pin);

    if (!validPin) {
      connection.release();
      return res.status(401).json({ error: 'Invalid credentials' });
    }

    connection.release();
    res.json({
      success: true,
      user: {
        id: user.id,
        mobile_number: user.mobile_number,
        name: user.name,
        balance: user.balance
      }
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Login failed' });
  }
});

// Register
router.post('/register', async (req, res) => {
  try {
    const { mobile_number, pin, name } = req.body;

    if (!mobile_number || !pin) {
      return res.status(400).json({ error: 'Mobile number and PIN required' });
    }

    if (pin.length !== 4) {
      return res.status(400).json({ error: 'PIN must be 4 digits' });
    }

    const hashedPin = await bcrypt.hash(pin, 10);
    const connection = await pool.getConnection();

    try {
      await connection.execute(
        'INSERT INTO users (mobile_number, pin, name, balance) VALUES (?, ?, ?, ?)',
        [mobile_number, hashedPin, name || null, 0]
      );
      connection.release();

      res.status(201).json({ success: true, message: 'User registered successfully' });
    } catch (error) {
      connection.release();
      if (error.code === 'ER_DUP_ENTRY') {
        return res.status(400).json({ error: 'Mobile number already registered' });
      }
      throw error;
    }
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Registration failed' });
  }
});

// Get user info
router.get('/user/:userId', async (req, res) => {
  try {
    const { userId } = req.params;
    const connection = await pool.getConnection();
    const [users] = await connection.execute(
      'SELECT id, mobile_number, name, balance FROM users WHERE id = ?',
      [userId]
    );
    connection.release();

    if (users.length === 0) {
      return res.status(404).json({ error: 'User not found' });
    }

    res.json({ success: true, user: users[0] });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Failed to get user info' });
  }
});

module.exports = router;
