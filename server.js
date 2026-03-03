import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors';
import dotenv from 'dotenv';

// Initialize dotenv to read your .env file
dotenv.config();

// Import the routes
import authRoutes from './routes/authRoutes.js';
import schoolRoutes from './routes/schoolRoutes.js';
import adminRoutes from './routes/adminRoutes.js';

const app = express();

// Middleware to allow frontend to talk to backend
app.use(cors());
app.use(express.json());

// Connect to MongoDB (Removed the semicolon so the .then chain works!)
mongoose.connect('mongodb+srv://chandini:MyPasword123@edumanagercluster.weofmss.mongodb.net/school_management_db?appName=EduManagerCluster')
    .then(() => console.log('🟢 MongoDB Successfully Connected!'))
    .catch(err => console.log('🔴 MongoDB Connection Error:', err));

// Mount the Routes
app.use('/api/auth', authRoutes);
app.use('/api/schools', schoolRoutes);
app.use('/api/admin', adminRoutes);

// Start the Server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 Backend Server running on port ${PORT}`));