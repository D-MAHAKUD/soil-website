import { SOIL_DATA } from '../soilData';
import type { SupportedLanguage } from '../types';

interface SoilGalleryProps {
  language: SupportedLanguage;
}

const sectionTitle: Record<SupportedLanguage, string> = {
  English: 'Soil Types of India',
  Hindi: 'भारत की मिट्टी के प्रकार',
  Odia: 'ଭାରତର ମୃତ୍ତିକା ପ୍ରକାର',
};

const sectionSubtitle: Record<SupportedLanguage, string> = {
  English: 'Learn about the five major soil types found across Indian agricultural land.',
  Hindi: 'भारतीय कृषि भूमि में पाई जाने वाली पाँच प्रमुख मिट्टी के बारे में जानें।',
  Odia: 'ଭାରତୀୟ କୃଷି ଜମିରେ ମିଳୁଥିବା ପାଞ୍ଚଟି ପ୍ରମୁଖ ମୃତ୍ତିକା ବିଷୟରେ ଜାଣନ୍ତୁ।',
};

export default function SoilGallery({ language }: SoilGalleryProps) {
  const soils = Object.values(SOIL_DATA);

  return (
    <section className="soil-gallery-section">
      <div className="section-header">
        <h2>{sectionTitle[language]}</h2>
        <p>{sectionSubtitle[language]}</p>
      </div>

      <div className="soil-gallery-grid">
        {soils.map((soil) => (
          <article key={soil.id} className="soil-card">
            <div className="soil-card-image">
              <img src={soil.image} alt={soil.name[language]} loading="lazy" />
              <span
                className="soil-badge"
                style={{ backgroundColor: soil.color }}
              >
                {soil.name[language]}
              </span>
            </div>
            <div className="soil-card-body">
              <ul className="soil-traits">
                {soil.characteristics[language].map((trait, i) => (
                  <li key={i}>{trait}</li>
                ))}
              </ul>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
