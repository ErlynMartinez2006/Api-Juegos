require('dotenv').config({ path: require('path').resolve(__dirname, '..', '.env') });
const express = require('express');
const cors = require('cors');
const sequelize = require('./config/database');
const juegoRoutes = require('./routes/juegoRoutes');

const app = express();

app.use(cors());
app.use(express.json());

app.use('/api/juegos', juegoRoutes);

app.get('/', (req, res) => {
  res.json({ ok: true, mensaje: 'API de Juegos funcionando correctamente' });
});

// Manejo de rutas no encontradas
app.use((req, res) => {
  res.status(404).json({ ok: false, mensaje: 'Ruta no encontrada' });
});

const PORT = process.env.PORT || 3001;

const iniciarServidor = async () => {
  try {
    await sequelize.authenticate();
    console.log('Conexión a la base de datos establecida correctamente.');

    const schema = process.env.DB_SCHEMA || 'juegos';
    await sequelize.createSchema(schema, {}).catch(() => {
      // El schema ya existe, no es un error
    });
    console.log(`Schema '${schema}' listo.`);

    await sequelize.sync(); // crea la tabla 'juegos' dentro del schema si no existe
    console.log('Modelos sincronizados con la base de datos.');

    console.log(`Prueba de conexión a la base de datos: ${process.env.DB_HOST}:${process.env.DB_PORT}/${process.env.DB_NAME}`);

    app.listen(PORT, () => {
      console.log(`API de Juegos corriendo en http://localhost:${PORT}`);
    });
  } catch (error) {
    console.error('No se pudo conectar a la base de datos:', error);
  }
};

iniciarServidor();
