const express = require('express');
const bcrypt = require('bcryptjs');
const crypto = require('crypto');
const db = require('../db');
const { sendGodkjenningsepost } = require('../utils/email');

const router = express.Router();

router.get('/registrer', (req, res) => {
  res.render('registrer', { feil: null });
});

router.post('/registrer', async (req, res) => {
  const { navn, epost, passord } = req.body;
  if (!navn || !epost || !passord) {
    return res.render('registrer', { feil: 'Alle felt må fylles ut.' });
  }

  const finnesFra = db.prepare('SELECT id FROM users WHERE epost = ?').get(epost);
  if (finnesFra) {
    return res.render('registrer', { feil: 'E-post er allerede registrert.' });
  }

  const passordHash = await bcrypt.hash(passord, 10);
  const token = crypto.randomBytes(24).toString('hex');

  const info = db.prepare(`
    INSERT INTO users (navn, epost, passord_hash, status, godkjenn_token)
    VALUES (?, ?, ?, 'pending', ?)
  `).run(navn, epost, passordHash, token);

  const user = db.prepare('SELECT * FROM users WHERE id = ?').get(info.lastInsertRowid);
  await sendGodkjenningsepost(user);

  res.render('venter-godkjenning');
});

router.get('/login', (req, res) => {
  res.render('login', { feil: null });
});

router.post('/login', async (req, res) => {
  const { epost, passord } = req.body;
  const user = db.prepare('SELECT * FROM users WHERE epost = ?').get(epost);

  if (!user || !(await bcrypt.compare(passord, user.passord_hash))) {
    return res.render('login', { feil: 'Feil e-post eller passord.' });
  }
  if (user.status !== 'approved') {
    return res.render('login', { feil: 'Kontoen din er ikke godkjent ennå.' });
  }

  req.session.userId = user.id;
  req.session.navn = user.navn;
  req.session.erAdmin = !!user.er_admin;
  res.redirect('/');
});

router.post('/logout', (req, res) => {
  req.session.destroy(() => res.redirect('/login'));
});

module.exports = router;
