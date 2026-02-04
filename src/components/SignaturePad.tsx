import React, { useRef, useState, useCallback } from 'react';
import SignatureCanvas from 'react-signature-canvas';

interface SignaturePadProps {
    onSave: (signature: string) => void;
}

const SignaturePad: React.FC<SignaturePadProps> = ({ onSave }) => {
    const sigCanvas = useRef<SignatureCanvas>(null);
    const [mode, setMode] = useState<'draw' | 'type'>('draw');
    const [typedName, setTypedName] = useState('');
    const [drawData, setDrawData] = useState<string | null>(null);

    const clear = useCallback(() => {
        sigCanvas.current?.clear();
        setTypedName('');
        setDrawData(null);
        onSave('');
    }, [onSave]);

    const handleEnd = useCallback(() => {
        if (mode === 'draw' && sigCanvas.current) {
            if (!sigCanvas.current.isEmpty()) {
                const dataUrl = sigCanvas.current.getTrimmedCanvas().toDataURL('image/png');
                setDrawData(dataUrl);
                onSave(dataUrl);
            }
        }
    }, [mode, onSave]);

    const handleType = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
        const name = e.target.value;
        setTypedName(name);
        if (mode === 'type') {
            onSave(name);
        }
    }, [mode, onSave]);

    const switchMode = useCallback((newMode: 'draw' | 'type') => {
        setMode(newMode);
        if (newMode === 'draw') {
            onSave(drawData || '');
        } else {
            onSave(typedName);
        }
    }, [drawData, typedName, onSave]);

    return (
        <div className="glass" style={{ padding: '1rem', background: 'rgba(0,0,0,0.2)' }}>
            <div style={{ display: 'flex', gap: '1rem', marginBottom: '1rem' }}>
                <button
                    type="button"
                    onClick={() => switchMode('draw')}
                    style={{ background: mode === 'draw' ? 'var(--accent)' : 'var(--surface)', fontSize: '0.8rem' }}
                >
                    Draw
                </button>
                <button
                    type="button"
                    onClick={() => switchMode('type')}
                    style={{ background: mode === 'type' ? 'var(--accent)' : 'var(--surface)', fontSize: '0.8rem' }}
                >
                    Type
                </button>
                <button
                    type="button"
                    onClick={clear}
                    style={{ background: 'transparent', border: '1px solid var(--border)', fontSize: '0.8rem', marginLeft: 'auto' }}
                >
                    Clear
                </button>
            </div>

            <div style={{ minHeight: '200px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                {mode === 'draw' ? (
                    <div style={{ background: 'white', borderRadius: '4px', overflow: 'hidden', width: '100%' }}>
                        <SignatureCanvas
                            ref={sigCanvas}
                            penColor="black"
                            onEnd={handleEnd}
                            canvasProps={{ width: 700, height: 200, className: 'sigCanvas' }}
                        />
                    </div>
                ) : (
                    <input
                        type="text"
                        value={typedName}
                        onChange={handleType}
                        placeholder="Type your name here..."
                        style={{
                            fontFamily: '"Great Vibes", cursive',
                            fontSize: '2.5rem',
                            marginBottom: 0,
                            textAlign: 'center',
                            background: 'transparent',
                            border: 'none',
                            borderBottom: '1px solid var(--border)',
                            borderRadius: 0
                        }}
                    />
                )}
            </div>
            <style>{`
        .sigCanvas {
          width: 100% !important;
          height: 200px !important;
          cursor: crosshair;
        }
        @import url('https://fonts.googleapis.com/css2?family=Great+Vibes&display=swap');
      `}</style>
        </div>
    );
};

export default SignaturePad;
