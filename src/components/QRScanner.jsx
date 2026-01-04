import { useEffect, useRef, useState } from 'react';
import { Html5QrcodeScanner } from 'html5-qrcode';
import { Camera, X } from 'lucide-react';
import Button from './Button';

/**
 * QR Code Scanner Component
 * @param {Object} props
 * @param {Function} props.onScan - Callback when QR is scanned successfully
 * @param {Function} props.onError - Callback when scan fails
 */
const QRScanner = ({ onScan, onError }) => {
  const scannerRef = useRef(null);
  const [scanning, setScanning] = useState(false);
  const [scanner, setScanner] = useState(null);

  useEffect(() => {
    if (scanning && scannerRef.current) {
      const html5QrCodeScanner = new Html5QrcodeScanner(
        'qr-reader',
        {
          fps: 10,
          qrbox: { width: 250, height: 250 },
          aspectRatio: 1.0,
        },
        false
      );

      html5QrCodeScanner.render(
        (decodedText) => {
          // Success callback
          try {
            const data = JSON.parse(decodedText);
            onScan(data);
            html5QrCodeScanner.clear();
            setScanning(false);
          } catch (error) {
            // If not JSON, treat as plain text (productId)
            onScan({ productId: decodedText });
            html5QrCodeScanner.clear();
            setScanning(false);
          }
        },
        (error) => {
          // Error callback (most are just "no QR found" which we ignore)
          if (error && !error.includes('NotFoundException')) {
            console.error('QR Scan Error:', error);
          }
        }
      );

      setScanner(html5QrCodeScanner);

      return () => {
        if (html5QrCodeScanner) {
          html5QrCodeScanner.clear().catch(console.error);
        }
      };
    }
  }, [scanning, onScan]);

  const startScanning = () => {
    setScanning(true);
  };

  const stopScanning = () => {
    if (scanner) {
      scanner.clear().catch(console.error);
    }
    setScanning(false);
  };

  return (
    <div className="w-full max-w-md mx-auto">
      {!scanning ? (
        <div className="text-center">
          <div className="mb-6 flex justify-center">
            <div className="w-32 h-32 bg-teal-50 rounded-full flex items-center justify-center">
              <Camera className="h-16 w-16 text-teal-500" />
            </div>
          </div>
          <h3 className="text-xl font-semibold text-gray-900 mb-2">
            Scan Product QR Code
          </h3>
          <p className="text-gray-600 mb-6">
            Position the QR code within the camera frame to verify the product
          </p>
          <Button onClick={startScanning} variant="primary" size="lg">
            <Camera className="h-5 w-5 mr-2" />
            Start Scanning
          </Button>
        </div>
      ) : (
        <div>
          <div
            id="qr-reader"
            ref={scannerRef}
            className="rounded-lg overflow-hidden shadow-card"
          ></div>
          <div className="mt-4 text-center">
            <Button onClick={stopScanning} variant="outline">
              <X className="h-5 w-5 mr-2" />
              Cancel Scan
            </Button>
          </div>
        </div>
      )}
    </div>
  );
};

export default QRScanner;
