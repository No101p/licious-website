const express = require('express');
const path = require('path');
const app = express();

app.use(express.json());
app.use(express.static(__dirname));

// Backend untuk terima tempahan dari borang Open Order
app.post('/api/order', (req, res) => {
  const { nama, telefon, kuantiti, alamat } = req.body;

  if (!nama || !telefon || !kuantiti) {
    return res.status(400).json({
      success: false,
      message: 'Sila lengkapkan nama, nombor telefon, dan kuantiti.'
    });
  }

  console.log('Tempahan Baru Diterima:', { nama, telefon, kuantiti, alamat });

  res.json({
    success: true,
    message: `Terima kasih ${nama}! Tempahan ${kuantiti} balang Sambal Licious telah direkodkan.`
  });
});

app.listen(3000, () => {
  console.log('Website berjalan di: http://localhost:3000');
});