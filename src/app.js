import express from 'express';
import dotenv from 'dotenv';
import cors from 'cors';
//if the file has a default export, you dont have to name it exactly
//and also it has to have braces if you want to name the export directly
import imageRoutes from './routes/imageRoutes.js';

dotenv.config();


const app = express();
const PORT = process.env.PORT || 3000;

// Middleware to parse JSON
app.use(cors());
app.use(express.json());

// Basic route
app.get('/', (req, res) => {
    console.log("BECAUSE I AM HERE. HA HA HAAAAA");
    res.send('Hello, Express!');
});

// Routes
app.use('/api/images', imageRoutes);

// Start the server
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});