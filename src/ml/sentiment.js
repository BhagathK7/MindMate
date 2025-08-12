import { pipeline } from '@xenova/transformers';

let classifier;

export async function analyzeSentiment(text) {
  if (!classifier) {
    classifier = await pipeline('sentiment-analysis');
  }
  const result = await classifier(text);
  return result[0]; 
}
