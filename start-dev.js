import app from './app.js';
import { sequelize } from './models/index.js';

const PORT = process.env.PORT || 3005;

sequelize.sync({ force: true }).then(() => {
  console.log('DB synced with force: true (all data dropped and recreated)');
  app.listen(PORT, () => {
    console.log(`Dev server running on port ${PORT}`);
  });
});