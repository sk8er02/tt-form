import React, { useState } from 'react';
import SignaturePad from './SignaturePad.tsx';
import CameraCapture from './CameraCapture.tsx';
import { generatePDF } from '../utils/PDFGenerator.ts';
import { uploadToCloud } from '../utils/CloudStorage.ts';

const ReleaseForm: React.FC = () => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        date: new Date().toISOString().split('T')[0],
        guardianName: '',
    });
    const [signature, setSignature] = useState<string | null>(null);
    const [snapshot, setSnapshot] = useState<string | null>(null);
    const [isSubmitting, setIsSubmitting] = useState(false);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        if (!signature || signature.trim() === '') {
            alert('Please provide a signature.');
            return;
        }
        if (!snapshot) {
            alert('Please provide a model snapshot.');
            return;
        }

        setIsSubmitting(true);
        try {
            const pdfBlob = await generatePDF({
                ...formData,
                signature,
                snapshot,
            });

            // Attempt cloud upload
            const filename = `Release_${formData.name.replace(/\s+/g, '_')}_${formData.date}.pdf`;
            const uploadResult = await uploadToCloud(pdfBlob, filename);

            if (uploadResult.success) {
                alert(`Form submitted, PDF generated, and archived to Cloud!`);
                // Optional: reset form
            } else {
                alert('Form submitted and PDF generated locally, but cloud archive failed. Check console for details.');
            }
        } catch (error) {
            console.error('PDF Generation failed:', error);
            alert('There was an error generating the PDF.');
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <div className="card glass">
            <div className="legal-text">
                <p>I have been informed and understand that thunder::tech is producing a piece of media as an agent of Transport Services, Inc. and that my name, likeness, image and/or performance is being recorded or photographed and will be made a part of that production (“Product”).</p>
                <p>I hereby grant thunder::tech (Producer), Transport Services, Inc., it’s employees, officers, agents, predecessors and designees the right to use my name, likeness, image, voice, appearance and performance as part of a final produced “Product” whether recorded on or later transferred to videotape, digital format, film, slides, photographs, audio tapes, or other media, now known or later developed. This includes, without limitation, the right to edit, mix, duplicate or otherwise reuse my likeness, in full or in part, in any way the Producer and Client may elect.</p>
                <p>I agree that the Producer, Client and it’s designees have the right to publish, broadcast, exhibit, market, sell and otherwise distribute the Product, in full or part, commercially or non-commercially, through any media including, but not limited to, video tape, digital video disk, broadcast television, world wide web or any other media currently known or later developed. This includes the right of the Producer to use the Product for promoting or publicizing their services (use in portfolio). The Client or its designees shall have complete ownership of the Product in which I appear, including copyright interests, and I acknowledge that I have no interest or ownership in the Product or its copyright.</p>
                <p>I hereby waive any right to inspect or approve the finished Product before it is published or used in any manner.</p>
                <p>I expressly release and indemnify the Producer, Client and it’s employees, officers, agents, predecessors and designees from any and all claims known and unknown arising out of or in any way connected with the above granted uses and representations.</p>
                <p>I certify that I am entering in this Agreement at will and that I am not restricted by any commitments to their parties, and that the Producer and its designees have no financial commitment or obligations to me as a result of this Agreement. The rights granted to the Producer herein are perpetual and worldwide.</p>
                <p>In consideration of all the above, I hereby acknowledge receipt of reasonable and fair consideration from the Producer.</p>
                <p>I have read the foregoing and understand its terms and stipulations and agree to all of them:</p>
            </div>

            <form onSubmit={handleSubmit}>
                <div className="form-group">
                    <label className="label">Name*</label>
                    <input
                        type="text"
                        required
                        value={formData.name}
                        onChange={e => setFormData({ ...formData, name: e.target.value })}
                        placeholder="Full Name"
                    />
                </div>

                <div className="form-group">
                    <label className="label">Email*</label>
                    <input
                        type="email"
                        required
                        value={formData.email}
                        onChange={e => setFormData({ ...formData, email: e.target.value })}
                        placeholder="email@example.com"
                    />
                </div>

                <div className="form-group">
                    <label className="label">Guardian Name (If applicable)</label>
                    <input
                        type="text"
                        value={formData.guardianName}
                        onChange={e => setFormData({ ...formData, guardianName: e.target.value })}
                        placeholder="Guardian Name"
                    />
                </div>

                <div className="form-group">
                    <label className="label">Date</label>
                    <input
                        type="date"
                        value={formData.date}
                        onChange={e => setFormData({ ...formData, date: e.target.value })}
                    />
                </div>

                <div className="form-group">
                    <label className="label">Signature*</label>
                    <SignaturePad onSave={setSignature} />
                </div>

                <div className="form-group">
                    <label className="label">Model Snapshot*</label>
                    <CameraCapture onCapture={setSnapshot} />
                </div>

                <div style={{ marginTop: '3rem' }}>
                    <button
                        type="submit"
                        disabled={isSubmitting}
                        style={{ width: '100%', padding: '1.5rem' }}
                    >
                        {isSubmitting ? 'Processing...' : 'Submit & Generate PDF'}
                    </button>
                </div>
            </form>
        </div>
    );
};

export default ReleaseForm;
