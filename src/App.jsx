import { useState } from 'react';
import LanguageSelector from './components/LanguageSelector';
import ImageUploader from './components/ImageUploader';
import ResultsView from './components/ResultsView';
import LoadingOverlay from './components/LoadingOverlay';
import SoilGallery from './components/SoilGallery';
import { classifySoil } from './soilClassifier';
import { Sprout } from 'lucide-react';

const titleTranslation = {
  English: 'Soil & Crop Classifier',
  Hindi: 'मिट्टी और फसल वर्गीकरण',
  Odia: 'ମୃତ୍ତିକା ଏବଂ ଫସଲ ଶ୍ରେଣୀକରଣ',
};

const subtitleTranslation = {
  English: 'Upload a soil image to identify its type and get crop recommendations.',
  Hindi: 'मिट्टी का प्रकार पहचानने और फसल की जानकारी के लिए फोटो अपलोड करें।',
  Odia: 'ମୃତ୍ତିକା ପ୍ରକାର ଚିହ୍ନିବାକୁ ଏବଂ ଫସଲ ସୂଚନା ପାଇଁ ଫଟୋ ଅପଲୋଡ଼ କରନ୍ତୁ।',
};

const loadingMessages = {
  English: { model: 'Loading model...', classify: 'Analyzing...' },
  Hindi: { model: 'मॉडल लोड हो रहा है...', classify: 'विश्लेषण...' },
  Odia: { model: 'ମଡେଲ ଲୋଡ଼ ହେଉଛି...', classify: 'ବିଶ୍ଳେଷଣ...' },
};

export default function App() {
  const [language, setLanguage] = useState('English');
  const [imageBase64, setImageBase64] = useState(null);
  const [result, setResult] = useState(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [loadProgress, setLoadProgress] = useState(undefined);
  const [loadingMsg, setLoadingMsg] = useState('');
  const [error, setError] = useState(null);

  const handleImageSelected = async (base64) => {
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
        <p>Built for NIELIT Internship Project</p>
      </footer>

      {isAnalyzing && (
        <LoadingOverlay message={loadingMsg} progress={loadProgress} />
      )}
    </div>
  );
}
