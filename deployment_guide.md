# Deployment Guide: tt-form

This guide provides instructions on how to deploy the Model Release Form application.

## Prerequisites
- AWS S3 Bucket (already configured as `tt-form-releases`)
- AWS IAM User with `PutObject` permissions for that bucket.

## Deployment Options

### Option 1: Vercel (Recommended)
1. **Push your code to GitHub/GitLab/Bitbucket**.
2. **Connect your repository to Vercel**:
    - Go to [vercel.com](https://vercel.com) and create a new project.
    - Select your repository.
3. **Configure Environment Variables**:
   In the Vercel project settings, add the following variables exactly as they appear in your `.env`:
   - `VITE_S3_ACCESS_KEY_ID`
   - `VITE_S3_SECRET_ACCESS_KEY`
   - `VITE_S3_REGION`
   - `VITE_S3_BUCKET_NAME`
4. **Deploy**: Vercel will automatically detect Vite and run `npm run build`.

### Option 2: Netlify
1. **Push your code to a Git provider**.
2. **Create a new site from Git** on [netlify.com](https://netlify.com).
3. **Site Settings**:
   - Build Command: `npm run build`
   - Publish directory: `dist`
4. **Environment Variables**:
   Add the same variables listed above in the "Site configuration" -> "Environment variables" section.

## Security Note
The `.env` file is now ignored by Git. Never commit your AWS keys to a public repository. Always use the deployment platform's environment variable management tool.

## Verification
Once deployed, test a submission to ensure:
1. The PDF downloads to your computer.
2. The PDF is successfully uploaded to the `tt-form-releases` S3 bucket.
