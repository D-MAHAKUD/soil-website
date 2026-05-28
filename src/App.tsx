import { useState } from 'react';
import LanguageSelector from './components/LanguageSelector';
import ImageUploader from './components/ImageUploader';
import ResultsView from './components/ResultsView';
import LoadingOverlay from './components/LoadingOverlay';
import SoilGallery from './components/SoilGallery';
import { classifySoil } from './soilClassifier';
import type { SupportedLanguage, ClassificationResult } from './types';
import { Sprout } from 'lucide-react';

const titleTranslation: Record<SupportedLanguage, string> = {
  English: 'Soil & Crop Classifier',
  Hindi: 'मिट्टी और फसल वर्गीकरण',
  Odia: 'ମୃତ୍ତିକା ଏବଂ ଫସଲ ଶ୍ରେଣୀକରଣ',
};

const subtitleTranslation: Record<SupportedLanguage, string> = {
  English: 'Upload a photo of your land. Our trained CNN model identifies the soil type and recommends the best crops for it.',
  Hindi: 'अपनी भूमि की तस्वीर अपलोड करें। हमारा प्रशिक्षित CNN मॉडल मिट्टी का प्रकार पहचानता है और सर्वोत्तम फसलों की सिफारिश करता है।',
  Odia: 'ଆପଣଙ୍କ ଜମିର ଫଟୋ ଅପଲୋଡ଼ କରନ୍ତୁ। ଆମର ପ୍ରଶିକ୍ଷିତ CNN ମଡେଲ ମୃତ୍ତିକା ପ୍ରକାର ଚିହ୍ନିତ କରେ ଏବଂ ସର୍ବୋତ୍ତମ ଫସଲ ସୁପାରିଶ କରେ।',
};

const loadingMessages: Record<SupportedLanguage, { model: string; classify: string }> = {
  English: { model: 'Loading classification model…', classify: 'Analysing soil…' },
  Hindi: { model: 'वर्गीकरण मॉडल लोड हो रहा है…', classify: 'मिट्टी का विश्लेषण…' },
  Odia: { model: 'ଶ୍ରେଣୀକରଣ ମଡେଲ ଲୋଡ଼ ହେଉଛି…', classify: 'ମୃତ୍ତିକା ବିଶ୍ଳେଷଣ…' },
};

export default function App() {
  const [language, setLanguage] = useState<SupportedLanguage>('English');
  const [imageBase64, setImageBase64] = useState<string | null>(null);
  const [result, setResult] = useState<ClassificationResult | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [loadProgress, setLoadProgress] = useState<number | undefined>(undefined);
  const [loadingMsg, setLoadingMsg] = useState('');
  const [error, setError] = useState<string | null>(null);

  const handleImageSelected = async (base64: string) => {
    setImageBase64(base64);
    setIsAnalyzing(true);
    setError(null);
    setResult(null);
    setLoadingMsg(loadingMessages[language].model);

    try {
      const data = await classifySoil(base64, language, (fraction) => {
        setLoadProgress(fraction);
        if (fraction >= 1) {
          setLoadingMsg(loadingMessages[language].classify);
          setLoadProgress(undefined);
        }
      });
      setResult(data);
    } catch (err) {
      console.error(err);
      setError(err instanceof Error ? err.message : 'An unknown error occurred.');
    } finally {
      setIsAnalyzing(false);
      setLoadProgress(undefined);
    }
  };

  const handleReset = () => {
    setImageBase64(null);
    setResult(null);
    setError(null);
  };

  return (
    <div className="app-shell">
      {/* Header */}
      <header className="app-header">
        <div className="header-inner">
          <a href="/" className="logo">
            <Sprout size={22} />
            <span className="logo-text">AgriSoil</span>
          </a>
          <LanguageSelector language={language} setLanguage={setLanguage} />
        </div>
      </header>

      {/* Main */}
      <main className="main-content">
        {!result && !isAnalyzing && (
          <>
            <section className="hero">
              <h1 className="hero-title">{titleTranslation[language]}</h1>
              <p className="hero-subtitle">{subtitleTranslation[language]}</p>
            </section>

            <ImageUploader onImageSelected={handleImageSelected} language={language} />

            <SoilGallery language={language} />
          </>
        )}

        {error && (
          <div className="error-banner">
            <strong>Error:</strong> {error}
          </div>
        )}

        {imageBase64 && result && (
          <ResultsView
            image={imageBase64}
            result={result}
            onReset={handleReset}
            language={language}
          />
        )}
      </main>

      {/* Footer */}
      <footer className="app-footer">
        <p>Built for NIELIT Internship &middot; Soil classification powered by a CNN trained on Indian soil datasets</p>
      </footer>

      {isAnalyzing && (
        <LoadingOverlay message={loadingMsg} progress={loadProgress} />
      )}
    </div>
  );
}
