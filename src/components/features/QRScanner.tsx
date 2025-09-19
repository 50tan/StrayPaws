import React, { useState, useRef, useEffect } from 'react';
import { QrCode, Camera, Type, X, Upload, AlertCircle } from 'lucide-react';
import { Modal } from '../ui/Modal';
import { Button } from '../ui/Button';
import { Input } from '../ui/Input';
import QrScanner from 'qr-scanner';

interface QRScannerProps {
  isOpen: boolean;
  onClose: () => void;
  onScan: (code: string) => void;
}

export const QRScanner: React.FC<QRScannerProps> = ({ isOpen, onClose, onScan }) => {
  const [manualCode, setManualCode] = useState('');
  const [scanMode, setScanMode] = useState<'camera' | 'upload' | 'manual'>('camera');
  const [isScanning, setIsScanning] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [hasCamera, setHasCamera] = useState(true);
  const videoRef = useRef<HTMLVideoElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const qrScannerRef = useRef<QrScanner | null>(null);

  // Check if device has camera
  useEffect(() => {
    const checkCamera = async () => {
      try {
        const devices = await navigator.mediaDevices.enumerateDevices();
        const hasVideoInput = devices.some(device => device.kind === 'videoinput');
        setHasCamera(hasVideoInput);
        
        // On desktop without camera, default to upload mode
        if (!hasVideoInput && window.innerWidth > 768) {
          setScanMode('upload');
        }
      } catch (err) {
        setHasCamera(false);
        setScanMode('upload');
      }
    };

    if (isOpen) {
      checkCamera();
    }
  }, [isOpen]);

  // Initialize camera scanner
  useEffect(() => {
    if (isOpen && scanMode === 'camera' && videoRef.current && hasCamera) {
      startCameraScanner();
    }

    return () => {
      stopCameraScanner();
    };
  }, [isOpen, scanMode, hasCamera]);

  const startCameraScanner = async () => {
    if (!videoRef.current) return;

    try {
      setIsScanning(true);
      setError(null);

      qrScannerRef.current = new QrScanner(
        videoRef.current,
        (result) => {
          handleQRDetected(result.data);
        },
        {
          highlightScanRegion: true,
          highlightCodeOutline: true,
          preferredCamera: 'environment', // Use back camera on mobile
        }
      );

      await qrScannerRef.current.start();
    } catch (err) {
      console.error('Camera error:', err);
      setError('Unable to access camera. Please try uploading an image or entering the code manually.');
      setScanMode('upload');
      setIsScanning(false);
    }
  };

  const stopCameraScanner = () => {
    if (qrScannerRef.current) {
      qrScannerRef.current.stop();
      qrScannerRef.current.destroy();
      qrScannerRef.current = null;
    }
    setIsScanning(false);
  };

  const handleQRDetected = (qrData: string) => {
    console.log('QR Code detected:', qrData);
    stopCameraScanner();
    onScan(qrData);
    onClose();
  };

  const handleFileUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    try {
      setError(null);
      const result = await QrScanner.scanImage(file);
      handleQRDetected(result);
    } catch (err) {
      console.error('QR scan error:', err);
      setError('No QR code found in the image. Please try another image or enter the code manually.');
    }
  };

  const handleManualSubmit = () => {
    if (manualCode.trim()) {
      onScan(manualCode.trim());
      setManualCode('');
      onClose();
    }
  };

  const handleClose = () => {
    stopCameraScanner();
    setManualCode('');
    setError(null);
    onClose();
  };

  return (
    <Modal isOpen={isOpen} onClose={handleClose} title="Scan Dog Collar" size="lg">
      <div className="space-y-6">
        {/* Mode Toggle */}
        <div className="flex bg-bone-100 rounded-2xl p-1">
          {hasCamera && (
            <button
              onClick={() => {
                setScanMode('camera');
                setError(null);
              }}
              className={`flex-1 flex items-center justify-center py-3 px-4 rounded-xl font-medium transition-all ${
                scanMode === 'camera'
                  ? 'bg-white text-teal-600 shadow-sm'
                  : 'text-slate-600'
              }`}
            >
              <Camera className="w-5 h-5 mr-2" />
              Camera
            </button>
          )}
          <button
            onClick={() => {
              setScanMode('upload');
              setError(null);
              stopCameraScanner();
            }}
            className={`flex-1 flex items-center justify-center py-3 px-4 rounded-xl font-medium transition-all ${
              scanMode === 'upload'
                ? 'bg-white text-teal-600 shadow-sm'
                : 'text-slate-600'
            }`}
          >
            <Upload className="w-5 h-5 mr-2" />
            Upload Image
          </button>
          <button
            onClick={() => {
              setScanMode('manual');
              setError(null);
              stopCameraScanner();
            }}
            className={`flex-1 flex items-center justify-center py-3 px-4 rounded-xl font-medium transition-all ${
              scanMode === 'manual'
                ? 'bg-white text-teal-600 shadow-sm'
                : 'text-slate-600'
            }`}
          >
            <Type className="w-5 h-5 mr-2" />
            Enter Code
          </button>
        </div>

        {/* Error Message */}
        {error && (
          <div className="bg-red-50 border border-red-200 rounded-2xl p-4">
            <div className="flex items-start">
              <AlertCircle className="w-5 h-5 text-red-600 mr-3 mt-0.5" />
              <div>
                <h4 className="font-medium text-red-800 mb-1">Scanner Error</h4>
                <p className="text-red-700 text-sm">{error}</p>
              </div>
            </div>
          </div>
        )}

        {/* Camera Scanner */}
        {scanMode === 'camera' && hasCamera && (
          <div className="space-y-4">
            <div className="bg-slate-100 rounded-3xl aspect-square max-w-md mx-auto flex items-center justify-center border-4 border-dashed border-teal-300 relative overflow-hidden">
              <video
                ref={videoRef}
                className="w-full h-full object-cover rounded-2xl"
                playsInline
                muted
              />
              
              {!isScanning && (
                <div className="absolute inset-0 flex items-center justify-center bg-slate-100">
                  <div className="text-center p-8">
                    <QrCode className="w-16 h-16 text-teal-500 mx-auto mb-4" />
                    <h3 className="font-semibold text-slate-700 mb-2">Starting camera...</h3>
                    <p className="text-slate-500 text-sm">
                      Point your camera at the QR code on the dog's collar
                    </p>
                  </div>
                </div>
              )}

              {/* Scanning Overlay */}
              {isScanning && (
                <div className="absolute inset-0 pointer-events-none">
                  <div className="absolute inset-8 border-2 border-teal-500 rounded-2xl">
                    <div className="absolute inset-x-0 top-1/2 h-0.5 bg-teal-500 animate-pulse transform -translate-y-1/2"></div>
                  </div>
                  <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 bg-black bg-opacity-50 text-white px-4 py-2 rounded-full text-sm">
                    Scanning for QR code...
                  </div>
                </div>
              )}
            </div>

            <div className="text-center">
              <p className="text-slate-600 mb-4">
                Position the QR code within the frame to scan automatically
              </p>
              <div className="flex justify-center space-x-4">
                <button
                  onClick={() => setScanMode('upload')}
                  className="text-teal-600 font-medium hover:text-teal-700 transition-colors"
                >
                  Upload image instead
                </button>
                <button
                  onClick={() => setScanMode('manual')}
                  className="text-teal-600 font-medium hover:text-teal-700 transition-colors"
                >
                  Enter code manually
                </button>
              </div>
            </div>
          </div>
        )}

        {/* File Upload */}
        {scanMode === 'upload' && (
          <div className="space-y-4">
            <div className="text-center mb-6">
              <div className="w-16 h-16 bg-teal-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Upload className="w-8 h-8 text-teal-600" />
              </div>
              <h3 className="font-semibold text-slate-900 mb-2">Upload QR Code Image</h3>
              <p className="text-slate-600 text-sm">
                Take a photo of the QR code or select an existing image
              </p>
            </div>

            <div className="border-2 border-dashed border-bone-300 rounded-3xl p-8 text-center hover:border-teal-300 transition-colors">
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                onChange={handleFileUpload}
                className="hidden"
              />
              <Upload className="w-12 h-12 text-slate-400 mx-auto mb-4" />
              <h4 className="font-medium text-slate-700 mb-2">Choose Image</h4>
              <p className="text-slate-500 text-sm mb-4">
                PNG, JPG, or any image format containing a QR code
              </p>
              <Button
                onClick={() => fileInputRef.current?.click()}
                variant="outline"
              >
                Select Image
              </Button>
            </div>

            <div className="text-center">
              <p className="text-slate-600 mb-2">Or try other options</p>
              <div className="flex justify-center space-x-4">
                {hasCamera && (
                  <button
                    onClick={() => setScanMode('camera')}
                    className="text-teal-600 font-medium hover:text-teal-700 transition-colors"
                  >
                    Use camera
                  </button>
                )}
                <button
                  onClick={() => setScanMode('manual')}
                  className="text-teal-600 font-medium hover:text-teal-700 transition-colors"
                >
                  Enter code manually
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Manual Entry */}
        {scanMode === 'manual' && (
          <div className="space-y-4">
            <div className="text-center mb-6">
              <div className="w-16 h-16 bg-teal-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Type className="w-8 h-8 text-teal-600" />
              </div>
              <h3 className="font-semibold text-slate-900 mb-2">Enter Collar Code</h3>
              <p className="text-slate-600 text-sm">
                Find the code printed on the collar (e.g., STRAY-0001)
              </p>
            </div>

            <Input
              placeholder="Enter collar code (e.g., STRAY-0001)"
              value={manualCode}
              onChange={(e) => setManualCode(e.target.value.toUpperCase())}
              onKeyDown={(e) => e.key === 'Enter' && handleManualSubmit()}
            />

            <Button onClick={handleManualSubmit} className="w-full" disabled={!manualCode.trim()}>
              View Dog Profile
            </Button>

            <div className="text-center">
              <p className="text-slate-600 mb-2">Or try scanning</p>
              <div className="flex justify-center space-x-4">
                {hasCamera && (
                  <button
                    onClick={() => setScanMode('camera')}
                    className="text-teal-600 font-medium hover:text-teal-700 transition-colors"
                  >
                    Use camera
                  </button>
                )}
                <button
                  onClick={() => setScanMode('upload')}
                  className="text-teal-600 font-medium hover:text-teal-700 transition-colors"
                >
                  Upload image
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Safety Notice */}
        <div className="bg-yellow-50 border border-yellow-200 rounded-2xl p-4">
          <div className="flex items-start">
            <div className="w-8 h-8 bg-yellow-100 rounded-full flex items-center justify-center flex-shrink-0 mr-3">
              ⚠️
            </div>
            <div>
              <h4 className="font-medium text-yellow-800 mb-1">Safety First</h4>
              <p className="text-yellow-700 text-sm">
                Only approach dogs that appear friendly. If a dog seems aggressive or scared, 
                report the incident instead of attempting to scan.
              </p>
            </div>
          </div>
        </div>
      </div>
    </Modal>
  );
};