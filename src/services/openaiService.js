import axios from 'axios';

const OPENAI_API_URL = 'https://api.openai.com/v1/images/generations';


export const generateAIImage = async (prompt) => {
  try {
    //when I run with debugger the api key loads? 
    const apiKey = process.env.OPENAI_API_KEY;
    // API key is loaded from the .env file
    
    

    const response = await axios.post(
      OPENAI_API_URL,
      {
        prompt, // The text prompt for the image
        n: 1,   // Number of images to generate
        size: '1024x1024', // Image size (e.g., 256x256, 512x512, 1024x1024)
      },
      {
        headers: {
          Authorization: `Bearer ${apiKey}`,
        },
      }
    );

    // Return the URL of the generated image
    return response.data.data[0].url;
  } catch (error) {
    console.error('Error generating image:', error.response?.data || error.message);
    throw new Error('Failed to generate image');
  }
};