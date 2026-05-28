import { ArrowLeft, Leaf, Sprout, FlaskConical, Droplets } from 'lucide-react';
import type { ClassificationResult, SupportedLanguage } from '../types';

interface ResultsViewProps {
  image: string;
  result: ClassificationResult;
  onReset: () => void;
  language: SupportedLanguage;
}

const labels: Record<SupportedLanguage, Record<string, string>> = {
  English: {
    soilType: 'Soil Type',
    confidence: 'Confidence',
    about: 'About this soil',
    crops: 'Recommended Crops',
    fertilizer: 'Fertilizers',
    npk: 'Nutrient Profile (avg.)',
    back: 'Analyse another sample',
  },
  Hindi: {
    soilType: 'मिट्टी का प्रकार',
    confidence: 'विश्वसनीयता',
    about: 'इस मिट्टी के बारे में',
    crops: 'अनुशंसित फसलें',
    fertilizer: 'उर्वरक',
    npk: 'पोषक तत्व प्रोफ़ाइल (औसत)',
    back: 'दूसरा नमूना जाँचें',
  },
  Odia: {
    soilType: 'ମୃତ୍ତିକା ପ୍ରକାର',
    confidence: 'ବିଶ୍ୱାସଯୋଗ୍ୟତା',
    about: 'ଏହି ମୃତ୍ତିକା ବିଷୟରେ',
    crops: 'ସୁପାରିଶ କରାଯାଇଥିବା ଫସଲ',
    fertilizer: 'ସାର',
    npk: 'ପୋଷକ ତତ୍ୱ ପ୍ରୋଫାଇଲ (ହାରାହାରି)',
    back: 'ଅନ୍ୟ ନମୁନା ଯାଞ୍ଚ କରନ୍ତୁ',
  },
};

export default function ResultsView({ image, result, onReset, language }: ResultsViewProps) {
  const l = labels[language];

  return (
    <div className="results-container">
      <button onClick={onReset} className="back-button">
        <ArrowLeft size={16} />
        <span>{l.back}</span>
      </button>

      {/* Hero: image + soil type overlay */}
      <div className="result-hero">
        <img src={image} alt="Analysed soil" className="result-hero-img" />
        <div className="result-hero-overlay">
          <span className="result-label">{l.soilType}</span>
          <h2 className="result-soil-name">{result.soilType}</h2>
          <div className="result-confidence-row">
            <div className="confidence-bar-track">
              <div
                className="confidence-bar-fill"
                style={{ width: `${result.confidence}%` }}
              />
            </div>
            <span className="confidence-text">
              {result.confidence}% {l.confidence}
            </span>
          </div>
        </div>
      </div>

      {/* Info grid */}
      <div className="result-grid">
        {/* About */}
        <div className="result-card result-card-wide">
          <div className="result-card-header">
            <Leaf size={20} />
            <h3>{l.about}</h3>
          </div>
          <p className="result-explanation">{result.explanation}</p>
          <div className="soil-chars">
            {result.characteristics.map((c, i) => (
              <span key={i} className="char-tag">{c}</span>
            ))}
          </div>
        </div>

        {/* Crops */}
        <div className="result-card">
          <div className="result-card-header">
            <Sprout size={20} />
            <h3>{l.crops}</h3>
          </div>
          <ul className="crop-list">
            {result.recommendedCrops.map((crop, i) => (
              <li key={i} className="crop-item">
                <span className="crop-dot" />
                {crop}
              </li>
            ))}
          </ul>
        </div>

        {/* Fertilizer + NPK */}
        <div className="result-card">
          <div className="result-card-header">
            <FlaskConical size={20} />
            <h3>{l.fertilizer}</h3>
          </div>
          <div className="fertilizer-tags">
            {result.fertilizers.map((f, i) => (
              <span key={i} className="fert-tag">{f}</span>
            ))}
          </div>

          <div className="npk-section">
            <div className="result-card-header npk-header">
              <Droplets size={18} />
              <h4>{l.npk}</h4>
            </div>
            <div className="npk-bars">
              {[
                { label: 'N', value: result.npk.n, max: 45, color: '#5b8c3e' },
                { label: 'P', value: result.npk.p, max: 45, color: '#c07830' },
                { label: 'K', value: result.npk.k, max: 45, color: '#7b6bb5' },
              ].map((item) => (
                <div key={item.label} className="npk-row">
                  <span className="npk-label">{item.label}</span>
                  <div className="npk-track">
                    <div
                      className="npk-fill"
                      style={{
                        width: `${(item.value / item.max) * 100}%`,
                        backgroundColor: item.color,
                      }}
                    />
                  </div>
                  <span className="npk-value">{item.value}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
