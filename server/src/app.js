import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';

const app = express();

dotenv.config();

// Route files import
import userRouter from './routes/user.routes.js';
import postRouter from './routes/posts.routes.js';

// Core Middlewares
app.use(cors());
app.use(express.json({limit : '16kb'}));
app.use(express.urlencoded({ extended: true, limit: '16kb' }));

// API routes 
app.use('/api/v1/users', userRouter);
app.use('/api/v1/posts', postRouter);

// Health check
app.get('/', (req, res) => {
    res.status(200).send('<h1>University Social Media API</h1><p>Server is up and running!</p>');
})

// Not Found Middleware 
// This will catch any request that doesn't match a defined route.
app.use((req, res, next) => {
  res.status(404).json({ message: "The requested URL was not found on this server." });
});

// Global Error Handling Middleware 
// This middleware catches any errors that occur in your route handlers.
app.use((err, req, res, next) => {
  console.error(err.stack); // Log the error stack for debugging
  res.status(500).json({
    message: 'An internal server error occurred.',
    error: process.env.NODE_ENV === 'development' ? err.message : {}
  });
});


// Export the App
// This allows server.js to import and use this configured Express app.
export default app;