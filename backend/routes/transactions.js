const express = require('express');
const pool = require('../db');
const router = express.Router();

// Add Money
router.post('/add-money', async (req, res) => {
  try {
    const { userId, amount } = req.body;

    if (!userId || !amount || amount <= 0) {
      return res.status(400).json({ error: 'Invalid user ID or amount' });
    }

    const connection = await pool.getConnection();

    // Check if user exists
    const [users] = await connection.execute('SELECT * FROM users WHERE id = ?', [userId]);
    if (users.length === 0) {
      connection.release();
      return res.status(404).json({ error: 'User not found' });
    }

    // Insert into add_money table
    await connection.execute(
      'INSERT INTO add_money (user_id, amount, status) VALUES (?, ?, ?)',
      [userId, amount, 'completed']
    );

    // Update user balance
    await connection.execute(
      'UPDATE users SET balance = balance + ? WHERE id = ?',
      [amount, userId]
    );

    // Insert into transactions table
    await connection.execute(
      'INSERT INTO transactions (user_id, transaction_type, amount, description, status) VALUES (?, ?, ?, ?, ?)',
      [userId, 'add_money', amount, `Added money: ${amount}`, 'completed']
    );

    const [updatedUsers] = await connection.execute(
      'SELECT balance FROM users WHERE id = ?',
      [userId]
    );

    connection.release();

    res.json({
      success: true,
      message: 'Money added successfully',
      newBalance: updatedUsers[0].balance
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Failed to add money' });
  }
});

// Cashout
router.post('/cashout', async (req, res) => {
  try {
    const { userId, amount } = req.body;

    if (!userId || !amount || amount <= 0) {
      return res.status(400).json({ error: 'Invalid user ID or amount' });
    }

    const connection = await pool.getConnection();

    // Check if user exists and has sufficient balance
    const [users] = await connection.execute('SELECT * FROM users WHERE id = ?', [userId]);
    if (users.length === 0) {
      connection.release();
      return res.status(404).json({ error: 'User not found' });
    }

    const user = users[0];
    if (user.balance < amount) {
      connection.release();
      return res.status(400).json({ error: 'Insufficient balance' });
    }

    // Insert into cashout table
    await connection.execute(
      'INSERT INTO cashout (user_id, amount, status) VALUES (?, ?, ?)',
      [userId, amount, 'completed']
    );

    // Update user balance
    await connection.execute(
      'UPDATE users SET balance = balance - ? WHERE id = ?',
      [amount, userId]
    );

    // Insert into transactions table
    await connection.execute(
      'INSERT INTO transactions (user_id, transaction_type, amount, description, status) VALUES (?, ?, ?, ?, ?)',
      [userId, 'cashout', amount, `Cashed out: ${amount}`, 'completed']
    );

    const [updatedUsers] = await connection.execute(
      'SELECT balance FROM users WHERE id = ?',
      [userId]
    );

    connection.release();

    res.json({
      success: true,
      message: 'Cashout successful',
      newBalance: updatedUsers[0].balance
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Failed to cashout' });
  }
});

// Get transaction history
router.get('/history/:userId', async (req, res) => {
  try {
    const { userId } = req.params;
    const connection = await pool.getConnection();

    const [transactions] = await connection.execute(
      'SELECT * FROM transactions WHERE user_id = ? ORDER BY created_at DESC LIMIT 50',
      [userId]
    );

    connection.release();

    res.json({ success: true, transactions });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Failed to get transaction history' });
  }
});

module.exports = router;
