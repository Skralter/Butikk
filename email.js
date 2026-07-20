const express = require('express');
const db = require('../db');
const { kreverInnlogging } = require('../utils/auth-middleware');

const router = express.Router();

router.get('/', kreverInnlogging, (req, res) => {
  const varer = db.prepare(`SELECT * FROM varer WHERE aktiv = 1 ORDER BY created_at DESC`).all();
  const mineBestillinger = db.prepare(`
    SELECT vare_id, antall FROM bestillinger WHERE user_id = ?
  `).all(req.session.userId);
  const bestiltPrVare = Object.fromEntries(mineBestillinger.map(b => [b.vare_id, b.antall]));

  res.render('dashboard', { navn: req.session.navn, varer, bestiltPrVare, erAdmin: req.session.erAdmin });
});

router.post('/bestill/:vareId', kreverInnlogging, (req, res) => {
  const antall = parseInt(req.body.antall, 10);
  if (!antall || antall < 1) return res.redirect('/');

  const vare = db.prepare('SELECT * FROM varer WHERE id = ? AND aktiv = 1').get(req.params.vareId);
  if (!vare) return res.status(404).send('Varen finnes ikke eller er stengt.');

  if (vare.maks_antall_per_person && antall > vare.maks_antall_per_person) {
    return res.status(400).send(`Maks ${vare.maks_antall_per_person} stk per person.`);
  }

  db.prepare(`
    INSERT INTO bestillinger (user_id, vare_id, antall)
    VALUES (?, ?, ?)
    ON CONFLICT(user_id, vare_id) DO UPDATE SET antall = excluded.antall
  `).run(req.session.userId, req.params.vareId, antall);

  res.redirect('/');
});

module.exports = router;
