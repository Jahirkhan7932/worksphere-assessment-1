import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import orgRoutes from './routes/organization.routes';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

app.get('/health', (req, res) => {
  res.status(200).json({ status: 'OK', message: 'WorkSphere API is running' });
});

app.use('/api/v1/organizations', orgRoutes);

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});