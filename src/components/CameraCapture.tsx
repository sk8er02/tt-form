import React, { useRef, useState, useCallback } from 'react';
import Webcam from 'react-webcam';

interface CameraCaptureProps {
    onCapture: (image: string) => void;
}

const CameraCapture: React.FC<CameraCaptureProps> = ({ onCapture }) => {
    const webcamRef = useRef<Webcam>(null);
    const [imgSrc, setImgSrc] = useState<string | null>(null);
    const [cameraReady, setCameraReady] = useState(false);
    const [cameraError, setCameraError] = useState<string | null>(null);

    const capture = useCallback(() => {
        if (!cameraReady) {
            alert('Camera is not ready yet. Please wait a moment.');
            return;
        }
        const imageSrc = webcamRef.current?.getScreenshot();
        if (imageSrc) {
            console.log('Snapshot captured successfully');
            setImgSrc(imageSrc);
            onCapture(imageSrc);
        } else {
            console.warn('Snapshot capture failed: No image sources from webcam');
            alert('Could not capture snapshot. Please try again.');
        }
    }, [webcamRef, onCapture, cameraReady]);

    const retake = () => {
        setImgSrc(null);
        onCapture('');
    };

    return (
        <div className="glass" style={{ padding: '1rem', background: 'rgba(0,0,0,0.2)', textAlign: 'center' }}>
            {!imgSrc ? (
                <>
                    {cameraError && (
                        <div style={{ color: 'var(--accent)', marginBottom: '1rem', fontSize: '0.8rem' }}>
                            Error: {cameraError}. Please ensure camera permissions are granted.
                        </div>
                    )}
                    <div style={{ borderRadius: '8px', overflow: 'hidden', marginBottom: '1rem', border: '1px solid var(--border)', position: 'relative' }}>
                        {!cameraReady && !cameraError && (
                            <div style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)', zIndex: 1 }}>
                                Loading camera...
                            </div>
                        )}
                        <Webcam
                            audio={false}
                            ref={webcamRef}
                            screenshotFormat="image/jpeg"
                            videoConstraints={{ facingMode: 'user' }}
                            style={{ width: '100%', display: 'block', opacity: cameraReady ? 1 : 0.3 }}
                            onUserMedia={() => setCameraReady(true)}
                            onUserMediaError={(err) => {
                                console.error('Webcam error:', err);
                                setCameraError(err.toString());
                            }}
                        />
                    </div>
                    <button
                        type="button"
                        onClick={capture}
                        disabled={!cameraReady}
                        style={{ opacity: cameraReady ? 1 : 0.5 }}
                    >
                        {cameraReady ? 'Capture Snapshot' : 'Camera Loading...'}
                    </button>
                </>
            ) : (
                <>
                    <div style={{ borderRadius: '8px', overflow: 'hidden', marginBottom: '1rem', border: '1px solid var(--border)' }}>
                        <img src={imgSrc} alt="Snapshot" style={{ width: '100%', display: 'block' }} />
                    </div>
                    <button type="button" onClick={retake} style={{ background: 'var(--surface)' }}>Retake</button>
                </>
            )}
        </div>
    );
};

export default CameraCapture;
