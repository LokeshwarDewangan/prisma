import express, { type Response } from 'express';
const app = express();
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
import userRoutes from './routes/auth.routes.js';

app.get('/', (_, res: Response) => {
  res.status(200).json({
    success: true,
    message: 'Welcome to world of api !',
  });
});

// api routes
app.use('/api/v1/auth', userRoutes);

export default app;
