import * as tf from '@tensorflow/tfjs';
import type { ClassificationResult, SupportedLanguage } from './types';
import { SOIL_CLASSES, SOIL_DATA } from './soilData';

let model: tf.GraphModel | null = null;
let isLoading = false;

/**
 * Load the TensorFlow.js graph model. Cached after first load.
 */
export async function loadModel(
  onProgress?: (fraction: number) => void
): Promise<tf.GraphModel> {
  if (model) return model;
  if (isLoading) {
    // Wait for concurrent load to finish
    while (isLoading) {
      await new Promise((r) => setTimeout(r, 100));
    }
    return model!;
  }

  isLoading = true;
  try {
    model = await tf.loadGraphModel('/model/model.json', {
      onProgress: (fraction) => {
        onProgress?.(fraction);
      },
    });
    return model;
  } finally {
    isLoading = false;
  }
}

/**
 * Preprocess an image to the model's expected format:
 * - Resize to 224×224
 * - Normalize pixel values to [0, 1]
 * - Add batch dimension
 */
function preprocessImage(imageBase64: string): Promise<tf.Tensor4D> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => {
      try {
        const tensor = tf.tidy(() => {
          const imageTensor = tf.browser.fromPixels(img);
          const resized = tf.image.resizeBilinear(imageTensor, [224, 224]);
          const normalized = resized.div(255.0);
          return normalized.expandDims(0) as tf.Tensor4D;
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

/**
 * Classify soil from an uploaded image using the CNN model.
 */
export async function classifySoil(
  imageBase64: string,
  language: SupportedLanguage,
  onProgress?: (fraction: number) => void
): Promise<ClassificationResult> {
  const loadedModel = await loadModel(onProgress);

  const inputTensor = await preprocessImage(imageBase64);

  const prediction = loadedModel.predict(inputTensor) as tf.Tensor;
  const probabilities = await prediction.data();

  // Clean up tensors
  inputTensor.dispose();
  prediction.dispose();

  // Find top class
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
