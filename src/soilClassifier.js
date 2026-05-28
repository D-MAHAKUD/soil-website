import * as tf from '@tensorflow/tfjs';
import { SOIL_CLASSES, SOIL_DATA } from './soilData.js';

let model = null;
let isLoading = false;

export async function loadModel(onProgress) {
  if (model) return model;
  if (isLoading) {
    while (isLoading) {
      await new Promise((r) => setTimeout(r, 100));
    }
    return model;
  }

  isLoading = true;
  try {
    model = await tf.loadGraphModel(`${import.meta.env.BASE_URL}model/model.json`, {
      onProgress: (fraction) => {
        if (onProgress) onProgress(fraction);
      },
    });
    return model;
  } finally {
    isLoading = false;
  }
}

function preprocessImage(imageBase64) {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => {
      try {
        const tensor = tf.tidy(() => {
          const imageTensor = tf.browser.fromPixels(img);
          const resized = tf.image.resizeBilinear(imageTensor, [224, 224]);
          const normalized = resized.div(255.0);
          return normalized.expandDims(0);
        });
        resolve(tensor);
      } catch (e) {
        reject(e);
      }
    };
    img.onerror = () => reject(new Error('Failed to load image'));
    img.src = imageBase64;
  });
}

export async function classifySoil(imageBase64, language, onProgress) {
  const loadedModel = await loadModel(onProgress);

  const inputTensor = await preprocessImage(imageBase64);

  const prediction = loadedModel.predict(inputTensor);
  const probabilities = await prediction.data();

  inputTensor.dispose();
  prediction.dispose();

  let maxIdx = 0;
  let maxProb = 0;
  for (let i = 0; i < probabilities.length; i++) {
    if (probabilities[i] > maxProb) {
      maxProb = probabilities[i];
      maxIdx = i;
    }
  }

  const soilType = SOIL_CLASSES[maxIdx];
  const info = SOIL_DATA[soilType];
  const confidence = Math.round(maxProb * 100);

  return {
    soilType: info.name[language],
    explanation: info.description[language],
    recommendedCrops: info.crops[language],
    confidence,
    fertilizers: info.fertilizers,
    npk: info.npk,
    characteristics: info.characteristics[language],
  };
}
