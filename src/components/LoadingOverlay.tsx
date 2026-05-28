import { Loader2 } from 'lucide-react';

interface LoadingOverlayProps {
  message?: string;
  progress?: number;
}

export default function LoadingOverlay({
  message = 'Analysing soil...',
  progress,
}: LoadingOverlayProps) {
  return (
    <div className="loading-overlay">
      <div className="loading-card">
        <Loader2 className="loading-spinner" size={36} />
        <h3 className="loading-title">{message}</h3>
        {typeof progress === 'number' && (
          <div className="loading-progress-track">
            <div
              className="loading-progress-fill"
              style={{ width: `${Math.round(progress * 100)}%` }}
            />
          </div>
        )}
        <p className="loading-hint">
          Classifying the soil using our trained CNN model. This may take a moment on the first run.
        </p>
      </div>
    </div>
  );
}
