import { v2 as cloudinary } from 'cloudinary';
import { CloudinaryStorage } from 'multer-storage-cloudinary';
import streamifier from 'streamifier';
import 'dotenv/config';

 cloudinary.config({
    cloud_name:process.env.CLOUD_NAME,
    api_key:process.env.CLOUD_API_KEY,
    api_secret:process.env.CLOUD_API_SECRET
 });

   const storage = new CloudinaryStorage({
    cloudinary: cloudinary,
    params: {
      folder: 'genAi',
      allowedFormats: ['jpeg', 'png', 'jpg'],
    },
  });

    const uploadBuffer = (buffer) => {
    return new Promise((resolve, reject) => {
      const cld_upload_stream = cloudinary.uploader.upload_stream(
        { folder: 'genAi' },
        (error, result) => {
          if (result) {
            resolve(result);
          } else {
            reject(error);
          }
        }
      );
      streamifier.createReadStream(buffer).pipe(cld_upload_stream);
    });
  };

   export { cloudinary, storage, uploadBuffer }