const express = require('express');
const router = express.Router();
const pool = require('../db');

// POST /api/validar
router.post('/', async (req, res) => {
  const { cedula } = req.body;

  if (!cedula || !/^[0-9]{5,20}$/.test(cedula)) {
    return res.status(400).json({ error: 'FormatoInvalido' });
  }

  try {
    const query = 'SELECT "Premio" FROM public."CLIENTES_SORTE" WHERE "Identificacion" = $1';
    const { rows } = await pool.query(query, [cedula]);
    if (rows.length === 0) return res.status(404).json({ error: 'CedulaNoRegistrada' });

    res.json({ cedula, premio: rows[0].Premio });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'ErrorInterno', detalle: err.message });
  }
});

module.exports = router;
