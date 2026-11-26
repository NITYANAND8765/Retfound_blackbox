import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import mongoose from 'mongoose';

dotenv.config();
const app = express();
app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 5000;

const reference = {
  project: { title: 'Interpreting RETFound with Sparse Autoencoders', subtitle: 'Exploring interpretable spatial representations in retinal foundation models.' },
  dataset: { name: 'Indian Diabetic Retinopathy Image Dataset (IDRiD)', totalImages: 516, annotatedImages: 81, imageType: 'Colour retinal fundus photographs' },
  stats: { totalImages: 516, annotatedImages: 81, originalDimensions: 1024, saeDimensions: 8192, explainedVariance: '≈89%' },
  sparse: { original: 1024, latent: 8192, expansion: '8×', explainedVariance: 'Approximately 89%', meanActive: 'Approximately 60', inactive: '10–15%' },
  lesions: [
    { lesion: 'Hard Exudates', featureId: 3721, dice: 0.31, iou: 0.18 },
    { lesion: 'Hemorrhages', featureId: 1842, dice: 0.25, iou: 0.14 },
    { lesion: 'Soft Exudates', featureId: 4920, dice: 0.20, iou: 0.11 },
    { lesion: 'Microaneurysms', featureId: 611, dice: 0.12, iou: 0.07 }
  ],
  permutation: { featureId: 3721, lesion: 'Hard Exudates', observed: 0.31, randomizedMean: 0.08, standardDeviation: 0.039, percentile95: 0.14, pValue: 0.002 }
};

app.get('/api/health', (_req, res) => res.json({ status: 'ok' }));
app.get('/api/reference', (_req, res) => res.json(reference));

async function start() {
  if (process.env.MONGODB_URI) {
    try { await mongoose.connect(process.env.MONGODB_URI); console.log('MongoDB connected'); }
    catch (error) { console.warn('MongoDB unavailable; serving centralized reference data:', error.message); }
  } else {
    console.log('MONGODB_URI not set; serving centralized in-memory reference data');
  }
  app.listen(PORT, () => console.log(`API server listening on http://localhost:${PORT}`));
}
start();
