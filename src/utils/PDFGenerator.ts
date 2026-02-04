import jsPDF from 'jspdf';

interface PDFData {
    name: string;
    email: string;
    date: string;
    guardianName?: string;
    signature: string; // Data URL or Typed Name
    snapshot: string; // Data URL
}

export const generatePDF = async (data: PDFData) => {
    const doc = new jsPDF({
        orientation: 'portrait',
        unit: 'mm',
        format: 'a4',
    });

    const pageWidth = doc.internal.pageSize.getWidth();
    const margin = 20;
    let y = 30;

    // Header
    doc.setFontSize(22);
    doc.setTextColor(40, 40, 40);
    doc.text('Model Release Form', pageWidth / 2, y, { align: 'center' });

    y += 10;
    doc.setFontSize(14);
    doc.text('Transport Services, Inc.', pageWidth / 2, y, { align: 'center' });

    y += 20;
    doc.setFontSize(10);
    doc.setTextColor(80, 80, 80);

    const legalText = `I have been informed and understand that thunder::tech is producing a piece of media as an agent of Transport Services, Inc. and that my name, likeness, image and/or performance is being recorded or photographed and will be made a part of that production (“Product”).

I hereby grant thunder::tech (Producer), Transport Services, Inc., it’s employees, officers, agents, predecessors and designees the right to use my name, likeness, image, voice, appearance and performance as part of a final produced “Product” whether recorded on or later transferred to videotape, digital format, film, slides, photographs, audio tapes, or other media, now known or later developed. This includes, without limitation, the right to edit, mix, duplicate or otherwise reuse my likeness, in full or in part, in any way the Producer and Client may elect.

I agree that the Producer, Client and it’s designees have the right to publish, broadcast, exhibit, market, sell and otherwise distribute the Product, in full or part, commercially or non-commercially, through any media including, but not limited to, video tape, digital video disk, broadcast television, world wide web or any other media currently known or later developed. This includes the right of the Producer to use the Product for promoting or publicizing their services (use in portfolio). The Client or its designees shall have complete ownership of the Product in which I appear, including copyright interests, and I acknowledge that I have no interest or ownership in the Product or its copyright.

I hereby waive any right to inspect or approve the finished Product before it is published or used in any manner.

I expressly release and indemnify the Producer, Client and it’s employees, officers, agents, predecessors and designees from any and all claims known and unknown arising out of or in any way connected with the above granted uses and representations.

I certify that I am entering in this Agreement at will and that I am not restricted by any commitments to their parties, and that the Producer and its designees have no financial commitment or obligations to me as a result of this Agreement. The rights granted to the Producer herein are perpetual and worldwide.

In consideration of all the above, I hereby acknowledge receipt of reasonable and fair consideration from the Producer.`;

    const splitText = doc.splitTextToSize(legalText, pageWidth - (margin * 2));
    doc.text(splitText, margin, y);

    y += (splitText.length * 5) + 10;

    // Details
    doc.setFontSize(12);
    doc.setTextColor(0, 0, 0);
    doc.text(`Name: ${data.name}`, margin, y); y += 8;
    doc.text(`Email: ${data.email}`, margin, y); y += 8;
    doc.text(`Date: ${data.date}`, margin, y); y += 8;
    if (data.guardianName) {
        doc.text(`Guardian Name: ${data.guardianName}`, margin, y); y += 8;
    }

    y += 10;

    // Signature
    doc.text('Signature:', margin, y);
    if (data.signature.startsWith('data:image')) {
        doc.addImage(data.signature, 'PNG', margin, y + 2, 60, 20);
        y += 30;
    } else {
        doc.setFont('courier', 'italic');
        doc.text(data.signature, margin + 5, y + 8);
        doc.setFont('helvetica', 'normal');
        y += 20;
    }

    // Snapshot on next page if needed or at bottom
    if (y > 220) {
        doc.addPage();
        y = 20;
    }

    doc.text('Model Snapshot:', margin, y);
    y += 5;
    const imgWidth = 100;
    const imgHeight = 75; // 4:3 ratio
    doc.addImage(data.snapshot, 'JPEG', margin, y, imgWidth, imgHeight);

    // Save the PDF locally
    const filename = `Release_${data.name.replace(/\s+/g, '_')}_${data.date}.pdf`;
    doc.save(filename);

    // Return the PDF as a Blob for cloud upload
    return doc.output('blob');
};
