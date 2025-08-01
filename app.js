import express from 'express';

import taskRoutes from './routes/task.routes.js';
import noteRoutes from './routes/note.routes.js';

import cors from 'cors'


const app = express();

app.use(express.json());
app.use(cors())

app.use('/tasks', taskRoutes);
app.use('/notes', noteRoutes);


export default app;