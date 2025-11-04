// filepath: /Users/ariasobhani/Desktop/bleuprynt/tests/testGenerateAIImage.js
import dotenv from 'dotenv';
import { generateAIImage } from '../src/services/openaiService.js';

// Load environment variables from .env
dotenv.config();

//each image costs 2 cents huh?

const testGenerateAIImage = async () => {
  try {
    const prompt = 'A futuristic cityscape at night'; // Example prompt
    const imageUrl = await generateAIImage(prompt);
    console.log('Generated Image URL:', imageUrl);
  } catch (error) {
    console.error('Error during test:', error.message);
  }
};

testGenerateAIImage();