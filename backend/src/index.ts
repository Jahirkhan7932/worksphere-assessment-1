import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import orgRoutes from './routes/organization.routes';
import authRoutes from './routes/auth.routes'; // ADDED THIS
import './utils/queue'; // Initialize the worker
import integrationRoutes from './routes/integration.routes'; 
import swaggerUi from 'swagger-ui-express'; // ADD THIS
import { swaggerSpec } from './swagger'; // ADD THIS

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

app.get('/health', (req, res) => {
  res.status(200).json({ status: 'OK', message: 'WorkSphere API is running' });
});

app.use('/api/v1/auth', authRoutes); // ADDED THIS
app.use('/api/v1/organizations', orgRoutes);
app.use('/api/v1/auth', authRoutes);
app.use('/api/v1/organizations', orgRoutes);
app.use('/api/v1/integrations', integrationRoutes)
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec)); // ADD THIS

app.use('/api/v1/auth', authRoutes);

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});