import QRCode from 'qrcode';

/**
 * QR-Code Generator Utility
 * Generiert QR-Codes für Produktpässe und shareable Links
 * Nutzt das 'qrcode' npm-Paket (nicht qrcode.react)
 */

// ✅ Generiere QR-Code als Data URL
export const generateQRCode = async (text, options = {}) => {
  try {
    const defaultOptions = {
      errorCorrectionLevel: 'H',
      type: 'image/png',
      width: 300,
      margin: 1,
      color: {
        dark: '#000000',
        light: '#FFFFFF',
      },
      ...options,
    };

    const qrCodeDataUrl = await QRCode.toDataURL(text, defaultOptions);
    return qrCodeDataUrl;
  } catch (error) {
    console.error('Fehler beim Generieren des QR-Codes:', error);
    return null;
  }
};

// ✅ Generiere QR-Code als Canvas
export const generateQRCodeCanvas = async (text, canvasId, options = {}) => {
  try {
    const canvas = document.getElementById(canvasId);
    if (!canvas) {
      console.error(`Canvas mit ID ${canvasId} nicht gefunden`);
      return false;
    }

    const defaultOptions = {
      errorCorrectionLevel: 'H',
      width: 300,
      margin: 1,
      color: {
        dark: '#000000',
        light: '#FFFFFF',
      },
      ...options,
    };

    await QRCode.toCanvas(canvas, text, defaultOptions);
    return true;
  } catch (error) {
    console.error('Fehler beim Generieren des QR-Codes in Canvas:', error);
    return false;
  }
};

// ✅ Generiere QR-Code für Produktpass-URL
export const generateProductPassQR = async (productId) => {
  const productPassUrl = `${window.location.origin}/product-pass/${productId}`;
  return generateQRCode(productPassUrl);
};

// ✅ Download QR-Code als Bild
export const downloadQRCode = async (text, filename = 'qrcode.png') => {
  try {
    const qrCodeDataUrl = await generateQRCode(text);

    if (!qrCodeDataUrl) {
      throw new Error('QR-Code konnte nicht generiert werden');
    }

    const link = document.createElement('a');
    link.href = qrCodeDataUrl;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    return true;
  } catch (error) {
    console.error('Fehler beim Download des QR-Codes:', error);
    return false;
  }
};
