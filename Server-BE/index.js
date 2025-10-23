require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const authRoutes = require('./routes/auth');

const app = express();
app.use(cors());
app.use(express.json());

// rutas
app.use('/api/auth', authRoutes);

// conectar DB y arrancar
const PORT = process.env.PORT || 4000;
mongoose.connect(process.env.MONGO_URI, { useNewUrlParser: true, useUnifiedTopology: true })
  .then(()=> {
    console.log('MongoDB conectado');
    app.listen(PORT, ()=> console.log(`Server corriendo en puerto ${PORT}`));
  })
  .catch(err => console.error('Error mongo', err));
