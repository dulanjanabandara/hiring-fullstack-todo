import mongoose from 'mongoose';
import dotenv from 'dotenv';
import app from './main';

process.on('uncaughtException', (err) => {
  console.log('Uncaught Exception, shutting down...');
  console.log(err.name, err.message);
  process.exit(1);
});

dotenv.config({ path: `${process.cwd()}/.env` });

const DB = (process.env.DATABASE_LOCAL ||
  process.env.DATABASE?.replace(
    '<password>',
    process.env.DATABASE_PASSWORD || ''
  )) as string;

mongoose
  .connect(DB)
  .then(() => {
    console.log('DB connection successful...');
  })
  .catch((err) => {
    console.log('DB connection failed...', err);
    process.exit(1);
  });

const port = process.env.PORT || 8000;
const server = app.listen(port, () => {
  console.log(`Listening at http://localhost:${port}/api`);
});

process.on('unhandledRejection', (err: Error) => {
  console.log(err.name, err.message);
  console.log('Unhandled Rejection, shutting down...');
  server.close(() => {
    process.exit(1);
  });
});
