import { useRef, ChangeEvent } from 'react';
import { Camera, Image as ImageIcon, UploadCloud } from 'lucide-react';
import type { SupportedLanguage } from '../types';

interface ImageUploaderProps {
  onImageSelected: (base64: string) => void;
  language: SupportedLanguage;
}

const uploaderText: Record<SupportedLanguage, { title: string; desc: string; camera: string; file: string }> = {
  English: {
    title: 'Upload a soil sample',
    desc: 'Take a clear photo of the soil surface. The model works best with close-up shots in natural light.',
    camera: 'Camera',
    file: 'Choose file',
  },
  Hindi: {
    title: 'मिट्टी का नमूना अपलोड करें',
    desc: 'मिट्टी की सतह की एक स्पष्ट तस्वीर लें। प्राकृतिक रोशनी में क्लोज़-अप शॉट सबसे अच्छे काम करते हैं।',
    camera: 'कैमरा',
    file: 'फ़ाइल चुनें',
  },
  Odia: {
    title: 'ମୃତ୍ତିକା ନମୁନା ଅପଲୋଡ଼ କରନ୍ତୁ',
    desc: 'ମାଟି ପୃଷ୍ଠର ଏକ ସ୍ପଷ୍ଟ ଫଟୋ ନିଅନ୍ତୁ। ପ୍ରାକୃତିକ ଆଲୋକରେ କ୍ଲୋଜ-ଅପ ସଟ ସର୍ବୋତ୍ତମ କାମ କରେ।',
    camera: 'କ୍ୟାମେରା',
    file: 'ଫାଇଲ ବାଛନ୍ତୁ',
  },
};

export default function ImageUploader({ onImageSelected, language }: ImageUploaderProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const cameraInputRef = useRef<HTMLInputElement>(null);
  const t = uploaderText[language];

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (event) => {
      const result = event.target?.result;
      if (typeof result === 'string') onImageSelected(result);
    };
    reader.readAsDataURL(file);
  };

  return (
    <div className="uploader-card">
      <div className="uploader-icon-wrap">
        <UploadCloud size={32} />
      </div>
      <h3 className="uploader-title">{t.title}</h3>
      <p className="uploader-desc">{t.desc}</p>

      <div className="uploader-buttons">
        <button
          onClick={() => cameraInputRef.current?.click()}
          className="btn btn-primary"
        >
          <Camera size={18} />
          <span>{t.camera}</span>
        </button>
        <button
          onClick={() => fileInputRef.current?.click()}
          className="btn btn-secondary"
        >
          <ImageIcon size={18} />
          <span>{t.file}</span>
        </button>
      </div>

      <input
        type="file"
        ref={fileInputRef}
        onChange={handleFileChange}
        accept="image/png, image/jpeg, image/webp"
        hidden
      />
      <input
        type="file"
        ref={cameraInputRef}
        onChange={handleFileChange}
        accept="image/png, image/jpeg, image/webp"
        capture="environment"
        hidden
      />
    </div>
  );
}
