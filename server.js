import 'dotenv/config';
import app from './app.js';
import sequelize from './db/sequelize.js';
import './models/Bouquet.js';
import './models/Review.js';
import './models/Order.js';

const PORT = process.env.PORT || 3000;

const start = async () => {
  try {
    await sequelize.authenticate();
    console.log('Підключення до бд готове');

    if (process.env.DB_SYNC === 'true') {
      await sequelize.sync({ alter: true });
    }

    app.listen(PORT, () => {
      console.log(`Сервер запущено: http://localhost:${PORT}`);
      console.log(`Swagger UI: http://localhost:${PORT}/api-docs`);
    });
  } catch (err) {
    console.error('Помилка підключення до бази даних:', err.message);
    process.exit(1);
  }
};

start();
