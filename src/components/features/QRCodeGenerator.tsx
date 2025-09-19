import React, { useState } from 'react';
import { QrCode, Download, Printer as Print, Copy, ExternalLink } from 'lucide-react';
import { Modal } from '../ui/Modal';
import { Button } from '../ui/Button';
import { Card } from '../ui/Card';
import { Badge } from '../ui/Badge';
import { generateQRCode } from '../../lib/utils/qr-generator';

interface QRCodeGeneratorProps {
  isOpen: boolean;
  onClose: () => void;
  dog?: any;
  selectedDogs?: any[];
}

export const QRCodeGenerator: React.FC<QRCodeGeneratorProps> = ({
  isOpen,
  onClose,
  dog,
  selectedDogs
}) => {
  const [qrSize, setQrSize] = useState(200);
  const [includeText, setIncludeText] = useState(true);
  const [format, setFormat] = useState<'png' | 'svg'>('png');

  const dogs = selectedDogs || (dog ? [dog] : []);

  const generateQRCodeDataURL = (dogData: any) => {
    const qrUrl = generateQRCode(dogData.id);
    
    // Create a simple QR code placeholder (in real implementation, use a QR library)
    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d');
    canvas.width = qrSize;
    canvas.height = qrSize + (includeText ? 60 : 0);
    
    if (ctx) {
      // Background
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      
      // QR Code placeholder (black squares pattern)
      ctx.fillStyle = '#000000';
      const squareSize = qrSize / 25;
      for (let i = 0; i < 25; i++) {
        for (let j = 0; j < 25; j++) {
          if ((i + j) % 3 === 0) {
            ctx.fillRect(i * squareSize, j * squareSize, squareSize, squareSize);
          }
        }
      }
      
      // Corner markers
      ctx.fillRect(0, 0, squareSize * 7, squareSize * 7);
      ctx.fillRect(qrSize - squareSize * 7, 0, squareSize * 7, squareSize * 7);
      ctx.fillRect(0, qrSize - squareSize * 7, squareSize * 7, squareSize * 7);
      
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(squareSize, squareSize, squareSize * 5, squareSize * 5);
      ctx.fillRect(qrSize - squareSize * 6, squareSize, squareSize * 5, squareSize * 5);
      ctx.fillRect(squareSize, qrSize - squareSize * 6, squareSize * 5, squareSize * 5);
      
      ctx.fillStyle = '#000000';
      ctx.fillRect(squareSize * 2, squareSize * 2, squareSize * 3, squareSize * 3);
      ctx.fillRect(qrSize - squareSize * 5, squareSize * 2, squareSize * 3, squareSize * 3);
      ctx.fillRect(squareSize * 2, qrSize - squareSize * 5, squareSize * 3, squareSize * 3);
      
      // Text
      if (includeText) {
        ctx.fillStyle = '#000000';
        ctx.font = '14px Arial';
        ctx.textAlign = 'center';
        ctx.fillText(dogData.collar_code, qrSize / 2, qrSize + 20);
        ctx.fillText(dogData.name || 'Unnamed Dog', qrSize / 2, qrSize + 40);
        ctx.font = '10px Arial';
        ctx.fillText('Scan to view profile', qrSize / 2, qrSize + 55);
      }
    }
    
    return canvas.toDataURL('image/png');
  };

  const handleDownload = (dogData: any) => {
    const dataURL = generateQRCodeDataURL(dogData);
    const link = document.createElement('a');
    link.download = `qr-code-${dogData.collar_code}.png`;
    link.href = dataURL;
    link.click();
  };

  const handleDownloadAll = () => {
    dogs.forEach((dogData, index) => {
      setTimeout(() => {
        handleDownload(dogData);
      }, index * 100); // Stagger downloads
    });
  };

  const handlePrint = () => {
    const printWindow = window.open('', '_blank');
    if (printWindow) {
      const html = `
        <html>
          <head>
            <title>QR Codes - StrayPaws</title>
            <style>
              body { font-family: Arial, sans-serif; margin: 20px; }
              .qr-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(250px, 1fr)); gap: 20px; }
              .qr-item { text-align: center; page-break-inside: avoid; border: 1px solid #ddd; padding: 15px; border-radius: 8px; }
              .qr-item img { max-width: 100%; height: auto; }
              .qr-info { margin-top: 10px; }
              .collar-code { font-weight: bold; font-size: 16px; }
              .dog-name { color: #666; margin: 5px 0; }
              .instructions { font-size: 12px; color: #888; }
              @media print { .no-print { display: none; } }
            </style>
          </head>
          <body>
            <h1>StrayPaws QR Codes</h1>
            <p class="no-print">Generated on ${new Date().toLocaleDateString()}</p>
            <div class="qr-grid">
              ${dogs.map(dogData => `
                <div class="qr-item">
                  <img src="${generateQRCodeDataURL(dogData)}" alt="QR Code for ${dogData.collar_code}" />
                  <div class="qr-info">
                    <div class="collar-code">${dogData.collar_code}</div>
                    <div class="dog-name">${dogData.name || 'Unnamed Dog'}</div>
                    <div class="instructions">Scan to view dog profile</div>
                  </div>
                </div>
              `).join('')}
            </div>
          </body>
        </html>
      `;
      
      printWindow.document.write(html);
      printWindow.document.close();
      printWindow.focus();
      printWindow.print();
    }
  };

  const copyQRUrl = (dogData: any) => {
    const qrUrl = generateQRCode(dogData.id);
    navigator.clipboard.writeText(qrUrl).then(() => {
      alert('QR URL copied to clipboard!');
    });
  };

  return (
    <Modal 
      isOpen={isOpen} 
      onClose={onClose} 
      title={`Generate QR Codes (${dogs.length} dog${dogs.length > 1 ? 's' : ''})`}
      size="xl"
    >
      <div className="space-y-6">
        {/* Settings */}
        <Card className="p-6">
          <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-4">QR Code Settings</h3>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                Size (pixels)
              </label>
              <select
                value={qrSize}
                onChange={(e) => setQrSize(Number(e.target.value))}
                className="w-full rounded-xl border-bone-300 dark:border-slate-600 bg-white dark:bg-slate-800 text-slate-900 dark:text-white"
              >
                <option value={150}>Small (150px)</option>
                <option value={200}>Medium (200px)</option>
                <option value={300}>Large (300px)</option>
                <option value={400}>Extra Large (400px)</option>
              </select>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                Format
              </label>
              <select
                value={format}
                onChange={(e) => setFormat(e.target.value as 'png' | 'svg')}
                className="w-full rounded-xl border-bone-300 dark:border-slate-600 bg-white dark:bg-slate-800 text-slate-900 dark:text-white"
              >
                <option value="png">PNG</option>
                <option value="svg">SVG</option>
              </select>
            </div>
            
            <div className="flex items-center pt-6">
              <input
                type="checkbox"
                id="includeText"
                checked={includeText}
                onChange={(e) => setIncludeText(e.target.checked)}
                className="rounded border-bone-300 text-teal-600 focus:ring-teal-500"
              />
              <label htmlFor="includeText" className="ml-2 text-sm text-slate-700 dark:text-slate-300">
                Include text labels
              </label>
            </div>
          </div>
        </Card>

        {/* Bulk Actions */}
        {dogs.length > 1 && (
          <Card className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-lg font-semibold text-slate-900 dark:text-white">Bulk Actions</h3>
                <p className="text-slate-600 dark:text-slate-300 text-sm">
                  Generate QR codes for {dogs.length} selected dogs
                </p>
              </div>
              <div className="flex space-x-2">
                <Button onClick={handleDownloadAll} icon={Download}>
                  Download All
                </Button>
                <Button onClick={handlePrint} variant="outline" icon={Print}>
                  Print All
                </Button>
              </div>
            </div>
          </Card>
        )}

        {/* QR Code Preview Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {dogs.map((dogData) => (
            <Card key={dogData.id} className="p-6 text-center">
              <div className="mb-4">
                <img
                  src={generateQRCodeDataURL(dogData)}
                  alt={`QR Code for ${dogData.collar_code}`}
                  className="mx-auto border border-bone-200 dark:border-slate-700 rounded-lg"
                />
              </div>
              
              <div className="mb-4">
                <h4 className="font-semibold text-slate-900 dark:text-white">
                  {dogData.collar_code}
                </h4>
                <p className="text-slate-600 dark:text-slate-300 text-sm">
                  {dogData.name || 'Unnamed Dog'}
                </p>
                <Badge variant="info" size="sm" className="mt-2">
                  {dogData.status.toUpperCase()}
                </Badge>
              </div>
              
              <div className="flex flex-col space-y-2">
                <Button
                  onClick={() => handleDownload(dogData)}
                  size="sm"
                  icon={Download}
                  className="w-full"
                >
                  Download
                </Button>
                
                <div className="flex space-x-2">
                  <Button
                    onClick={() => copyQRUrl(dogData)}
                    variant="outline"
                    size="sm"
                    icon={Copy}
                    className="flex-1"
                  >
                    Copy URL
                  </Button>
                  
                  <Button
                    onClick={() => window.open(generateQRCode(dogData.id), '_blank')}
                    variant="outline"
                    size="sm"
                    icon={ExternalLink}
                    className="flex-1"
                  >
                    View
                  </Button>
                </div>
              </div>
            </Card>
          ))}
        </div>

        {/* Instructions */}
        <Card className="bg-blue-50 dark:bg-blue-900/20 border-blue-200 dark:border-blue-800 p-6">
          <h4 className="font-medium text-blue-800 dark:text-blue-200 mb-3">
            How to Use QR Codes
          </h4>
          <div className="space-y-2 text-blue-700 dark:text-blue-300 text-sm">
            <p>• <strong>Print the QR codes</strong> and attach them to dog collars</p>
            <p>• <strong>Laminate or waterproof</strong> the codes for durability</p>
            <p>• <strong>Community members</strong> can scan codes to view dog profiles</p>
            <p>• <strong>Each scan</strong> provides access to health records, vaccination status, and reporting</p>
            <p>• <strong>URLs are permanent</strong> and will always redirect to the latest dog information</p>
          </div>
        </Card>

        {/* Close Button */}
        <div className="flex justify-end">
          <Button onClick={onClose} variant="outline">
            Close
          </Button>
        </div>
      </div>
    </Modal>
  );
};