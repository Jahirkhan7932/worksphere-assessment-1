import request from 'supertest';
import express from 'express';
import authRoutes from './routes/auth.routes';
import orgRoutes from './routes/organization.routes';

const app = express();
app.use(express.json());
app.use('/api/v1/auth', authRoutes);
app.use('/api/v1/organizations', orgRoutes);

describe('Backend API Testing (Assessment 12)', () => {
  
  let adminToken = '';
  let memberToken = '';

  beforeAll(async () => {
    const adminRes = await request(app).post('/api/v1/auth/login').send({
      email: 'admin@test.com', password: 'password123', role: 'platform_admin'
    });
    adminToken = adminRes.body.data.accessToken;

    const memberRes = await request(app).post('/api/v1/auth/login').send({
      email: 'member@test.com', password: 'password123', role: 'team_member'
    });
    memberToken = memberRes.body.data.accessToken;
  });

  it('should allow an admin to create an organization', async () => {
    const res = await request(app)
      .post('/api/v1/organizations')
      .set('Authorization', `Bearer ${adminToken}`)
      .send({ name: 'Test Org' });
    
    expect(res.statusCode).toEqual(201);
    expect(res.body.data.name).toEqual('Test Org');
  });

  it('should block a team member from creating an organization (403)', async () => {
    const res = await request(app)
      .post('/api/v1/organizations')
      .set('Authorization', `Bearer ${memberToken}`)
      .send({ name: 'Hacked Org' });
    
    expect(res.statusCode).toEqual(403);
    expect(res.body.message).toContain('Insufficient permissions');
  });

  it('should return 400 for invalid input', async () => {
    const res = await request(app)
      .post('/api/v1/organizations')
      .set('Authorization', `Bearer ${adminToken}`)
      .send({ name: '' });
    
    expect(res.statusCode).toEqual(400);
  });
});