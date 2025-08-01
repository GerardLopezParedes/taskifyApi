import express from 'express';
import dotenv from 'dotenv';
import taskRoutes from './routes/task.routes.js';
import cors from 'cors'

dotenv.config();
const app = express();

app.use(express.json());
app.use(cors())
app.use('/tasks', taskRoutes);


export default app;