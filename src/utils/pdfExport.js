import { jsPDF } from 'jspdf';
import html2canvas from 'html2canvas';

/**
 * PDF Export Utility
 * Exportiert Produktdetails als PDF mit QR-Code und Daten
 */

// ✅ Exportiere HTML-Element als PDF
export const exportToPDF = async (elementId, filename = 'document.pdf') => {
  try {
    const element = document.getElementById(elementId);

    if (!element) {
      throw new Error(`Element mit ID ${elementId} nicht gefunden`);
    }

    // Konvertiere HTML zu Canvas
    const canvas = await html2canvas(element, {
      scale: 2,
      useCORS: true,
      logging: false,
      backgroundColor: '#ffffff',
    });

    const imgData = canvas.toDataURL('image/png');
    const pdf = new jsPDF({
      orientation: 'portrait',
      unit: 'mm',
      format: 'a4',
    });

    const imgWidth = 210; // A4 width in mm
    const imgHeight = (canvas.height * imgWidth) / canvas.width;

    pdf.addImage(imgData, 'PNG', 0, 0, imgWidth, imgHeight);
    pdf.save(filename);

    return true;
  } catch (error) {
    console.error('Fehler beim Exportieren als PDF:', error);
    return false;
  }
};

// ✅ Exportiere Produktdetails als PDF
export const exportProductToPDF = async (product, qrCodeDataUrl) => {
  try {
    const pdf = new jsPDF({
      orientation: 'portrait',
      unit: 'mm',
      format: 'a4',
    });

    const pageWidth = pdf.internal.pageSize.getWidth();
    const pageHeight = pdf.internal.pageSize.getHeight();
    const margin = 15;
    let yPosition = margin;

    // ✅ Titel
    pdf.setFontSize(24);
    pdf.setFont(undefined, 'bold');
    pdf.text('Produktpass', margin, yPosition);
    yPosition += 15;

    // ✅ Produkt-Name
    pdf.setFontSize(16);
    pdf.text(`${product.name}`, margin, yPosition);
    yPosition += 12;

    // ✅ Beschreibung
    pdf.setFontSize(11);
    pdf.setFont(undefined, 'normal');
    if (product.description) {
      const descriptionLines = pdf.splitTextToSize(product.description, pageWidth - 2 * margin);
      pdf.text(descriptionLines, margin, yPosition);
      yPosition += descriptionLines.length * 6 + 5;
    }

    // ✅ Produktdetails
    pdf.setFont(undefined, 'bold');
    pdf.text('Details:', margin, yPosition);
    yPosition += 8;

    pdf.setFont(undefined, 'normal');
    const details = [
      `SKU: ${product.sku || 'N/A'}`,
      `Kategorie: ${product.category || 'N/A'}`,
      `Preis: ${product.price ? `€${product.price.toFixed(2)}` : 'N/A'}`,
      `Lagerbestand: ${product.stock || 0}`,
      `Erstellt: ${new Date(product.created_at).toLocaleDateString('de-DE')}`,
    ];

    details.forEach((detail) => {
      pdf.text(detail, margin, yPosition);
      yPosition += 7;
    });

    yPosition += 10;

    // ✅ QR-Code
    if (qrCodeDataUrl) {
      pdf.setFont(undefined, 'bold');
      pdf.text('QR-Code für Produktpass:', margin, yPosition);
      yPosition += 8;

      const qrSize = 50;
      const qrX = pageWidth / 2 - qrSize / 2;
      pdf.addImage(qrCodeDataUrl, 'PNG', qrX, yPosition, qrSize, qrSize);
    }

    pdf.save(`${product.name}_Produktpass.pdf`);
    return true;
  } catch (error) {
    console.error('Fehler beim Exportieren des Produkts als PDF:', error);
    return false;
  }
};

// ✅ Exportiere mehrere Produkte als PDF-Liste
export const exportProductsListToPDF = async (products, title = 'Produktliste') => {
  try {
    const pdf = new jsPDF({
      orientation: 'portrait',
      unit: 'mm',
      format: 'a4',
    });

    const pageWidth = pdf.internal.pageSize.getWidth();
    const pageHeight = pdf.internal.pageSize.getHeight();
    const margin = 15;
    let yPosition = margin;

    // ✅ Titel
    pdf.setFontSize(20);
    pdf.setFont(undefined, 'bold');
    pdf.text(title, margin, yPosition);
    yPosition += 15;

    // ✅ Tabelle mit Produkten
    pdf.setFontSize(10);
    pdf.setFont(undefined, 'bold');
    
    const headers = ['Name', 'SKU', 'Preis', 'Lagerbestand'];
    const columnWidths = [80, 40, 30, 30];
    let xPosition = margin;

    // Header
    headers.forEach((header, index) => {
      pdf.text(header, xPosition, yPosition);
      xPosition += columnWidths[index];
    });

    yPosition += 10;
    pdf.setFont(undefined, 'normal');
    pdf.setFontSize(9);

    // Zeilen
    products.forEach((product) => {
      if (yPosition > pageHeight - margin - 10) {
        pdf.addPage();
        yPosition = margin;
      }

      xPosition = margin;
      const row = [
        product.name,
        product.sku || 'N/A',
        `€${product.price ? product.price.toFixed(2) : '0,00'}`,
        product.stock || 0,
      ];

      row.forEach((cell, index) => {
        pdf.text(String(cell), xPosition, yPosition);
        xPosition += columnWidths[index];
      });

      yPosition += 8;
    });

    pdf.save(`${title}_${new Date().toISOString().split('T')[0]}.pdf`);
    return true;
  } catch (error) {
    console.error('Fehler beim Exportieren der Produktliste als PDF:', error);
    return false;
  }
};
