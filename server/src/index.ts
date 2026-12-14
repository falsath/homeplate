import express, { Request, Response,NextFunction } from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { connectDB } from './config/database';
import userRoutes from './routes/user.routes';
import { errorHandler } from './middlewares/error.middleware';
import adminRoutes from './routes/admin.routes'
import { HttpStatus } from './types/user.types';
import { ApiResponse } from './utils/ApiResponse';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

app.get('/', (_req: Request, res: Response) => {
  //res.send('Welcome to HomePlate API');
  ApiResponse.success(res, 'Welcome to HomePlate API');
});

app.use('/api/users', userRoutes);
app.use('/api/admin', adminRoutes);

//404 not found
app.use((req: Request, res: Response, _next: NextFunction) => {
  ApiResponse.error(res, `Route ${req.originalUrl} not found`, HttpStatus.NOT_FOUND);
});

app.use(errorHandler);

const startServer = async (): Promise<void> => {
  try {
    await connectDB();
    app.listen(PORT, () => {
      console.log(`Server is listening to http://localhost:${PORT}`);
    });
  } catch (error) {
    console.error('Failed to start server:', error);
    process.exit(1);
  }
};

startServer();