import { generateAIImage } from '../services/openaiService.js';

export const generateImage = async (req, res) => {
  try {
    //object destructuring?
    const { prompt } = req.body;

    if (!prompt) {
      return res.status(400).json({ error: 'Prompt is required' });
    }

    const imageUrl = await generateAIImage(prompt);
    res.status(200).json({ imageUrl });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};