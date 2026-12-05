// Cloudinary Image URLs Configuration
// Environment variables are loaded from .env file

const CLOUDINARY_CLOUD_NAME = import.meta.env.VITE_CLOUDINARY_CLOUD_NAME;

// Build base URL
const CLOUDINARY_BASE = `https://res.cloudinary.com/${CLOUDINARY_CLOUD_NAME}/image/upload`;

// Helper function to build image URLs with public ID
const buildImageUrl = (publicId) => {
  return `${CLOUDINARY_BASE}/f_auto,q_auto/${publicId}`;
};

export const images = {
  // Profile Photo
  profile: buildImageUrl('Photo_ephamz'),
  
  // Project Thumbnails
  crimelens: buildImageUrl('Crimelens_ndd7wc'),
  printbridge: buildImageUrl('PrintBridge_dwogyl'),
  jobportal: buildImageUrl('JobPortal_a3zzd3'),
};

// Cloudinary configuration (if needed for uploads)
export const cloudinaryConfig = {
  cloudName: CLOUDINARY_CLOUD_NAME,
  apiKey: import.meta.env.VITE_CLOUDINARY_API_KEY,
  uploadPreset: import.meta.env.VITE_CLOUDINARY_UPLOAD_PRESET,
};

export default images;
