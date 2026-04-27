const app  = require('./app');

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`\n🗡️  Servidor RPG corriendo en http://localhost:${PORT}`);
  console.log(`📖  Documentación de endpoints: GET http://localhost:${PORT}/\n`);
});
