import { S3Client, PutObjectCommand } from "@aws-sdk/client-s3";

interface UploadResponse {
    success: boolean;
    url?: string;
    error?: string;
}

export const uploadToCloud = async (file: Blob, filename: string): Promise<UploadResponse> => {
    const REGION = import.meta.env.VITE_S3_REGION || 'us-east-1';
    const BUCKET = import.meta.env.VITE_S3_BUCKET_NAME;
    const ACCESS_KEY = import.meta.env.VITE_S3_ACCESS_KEY_ID;
    const SECRET_KEY = import.meta.env.VITE_S3_SECRET_ACCESS_KEY;

    if (!ACCESS_KEY || !SECRET_KEY || !BUCKET) {
        console.warn('S3 Storage: Missing credentials or bucket name. Skipping cloud upload.');
        return { success: false, error: 'S3 configuration missing' };
    }

    const s3Client = new S3Client({
        region: REGION,
        credentials: {
            accessKeyId: ACCESS_KEY,
            secretAccessKey: SECRET_KEY,
        },
    });

    try {
        const arrayBuffer = await file.arrayBuffer();
        const command = new PutObjectCommand({
            Bucket: BUCKET,
            Key: filename,
            Body: new Uint8Array(arrayBuffer),
            ContentType: 'application/pdf',
        });

        await s3Client.send(command);
        console.log('File uploaded to S3:', filename);

        const url = `https://${BUCKET}.s3.${REGION}.amazonaws.com/${filename}`;

        return {
            success: true,
            url: url
        };
    } catch (error: any) {
        console.error('S3 upload error:', error);
        return {
            success: false,
            error: error.message || 'S3 Upload failed'
        };
    }
};
