import { useEffect, useRef, useState } from 'react';
import QRCode from 'qrcode';
import { Download, Copy, Check } from 'lucide-react';
import Button from './Button';
import { copyToClipboard } from '../utils/helpers';

/**
 * QR Code Generator Component
 * @param {Object} props
 * @param {Object} props.data - Data to encode in QR (productId, hash, signature)
 * @param {string} props.size - QR code size in pixels
 */
const QRCodeGenerator = ({ data, size = 300 }) => {
  const canvasRef = useRef(null);
  const [copied, setCopied] = useState(false);
  const [qrDataUrl, setQrDataUrl] = useState('');

  useEffect(() => {
    if (canvasRef.current && data) {
      // Encode data as JSON string
      const qrData = JSON.stringify(data);
      
      QRCode.toCanvas(
        canvasRef.current,
        qrData,
        {
          width: size,
          margin: 2,
          color: {
            dark: '#000000',
            light: '#FFFFFF',
          },
        },
        (error) => {
          if (error) console.error('QR Code generation error:', error);
        }
      );

      // Also generate data URL for download
      QRCode.toDataURL(qrData, { width: size }, (error, url) => {
        if (!error) setQrDataUrl(url);
      });
    }
  }, [data, size]);

  const handleDownload = () => {
    if (qrDataUrl) {
      const link = document.createElement('a');
      link.href = qrDataUrl;
      link.download = `product-${data.productId}-qr.png`;
      link.click();
    }
  };

  const handleCopy = async () => {
    const success = await copyToClipboard(JSON.stringify(data, null, 2));
    if (success) {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <div className="flex flex-col items-center space-y-4">
      <div className="bg-white p-4 rounded-lg shadow-card">
        <canvas ref={canvasRef}></canvas>
      </div>
      
      <div className="flex space-x-3">
        <Button onClick={handleDownload} variant="primary" size="sm">
          <Download className="h-4 w-4 mr-2" />
          Download QR
        </Button>
        <Button onClick={handleCopy} variant="outline" size="sm">
          {copied ? (
            <Check className="h-4 w-4 mr-2" />
          ) : (
            <Copy className="h-4 w-4 mr-2" />
          )}
          {copied ? 'Copied!' : 'Copy Data'}
        </Button>
      </div>
    </div>
  );
};

export default QRCodeGenerator;
