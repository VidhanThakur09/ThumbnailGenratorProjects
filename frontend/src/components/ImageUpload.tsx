import React, { useState, useCallback } from "react";
import { Upload, Image as ImageIcon, CheckCircle, FileType } from "lucide-react";

interface ImageUploadProps {
  onImageUpload: (file: File) => void;
}

const ImageUpload: React.FC<ImageUploadProps> = ({ onImageUpload }) => {
  const [dragActive, setDragActive] = useState(false);
  const [uploadedFile, setUploadedFile] = useState<File | null>(null);
  const [filePreviewUrl, setFilePreviewUrl] = useState<string | null>(null);
  const [isDisabled, setIsDisabled] = useState(false);

  const getFileExtension = (filename: string) => {
    return filename.slice(((filename.lastIndexOf(".") - 1) >>> 0) + 2).toUpperCase();
  };

  const handleDrag = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  }, []);

  const handleFile = useCallback((file: File) => {
    setUploadedFile(file);
    onImageUpload(file);
    setIsDisabled(true);
    const fileUrl = URL.createObjectURL(file);
    setFilePreviewUrl(fileUrl);
  }, [onImageUpload]);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);

    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFile(e.dataTransfer.files[0]);
    }
  }, [handleFile]);

  const handleChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    e.preventDefault();
    if (e.target.files && e.target.files[0]) {
      handleFile(e.target.files[0]);
    }
  }, [handleFile]);

  const removeFile=()=>{
    setUploadedFile(null);
    onImageUpload(null);
    setIsDisabled(false);
    setFilePreviewUrl(null);
  }

  return (
    <div className="space-y-6">
      <h3 className="text-xl font-semibold text-white flex items-center justify-between">
        <div className="inline-flex items-center">
          <ImageIcon className="w-6 h-6 mr-3 text-purple-600" />
          Upload Image
        </div>
        <div>
          <button className="right-0 inline-flex items-center px-4 py-2 bg-gradient-to-r from-purple-500 to-coral-500 text-white rounded-full text-sm font-medium shadow-lg" onClick={removeFile}>
            Remove Uploaded
          </button>
        </div>
      </h3>

      <div
        className={`relative border-2 border-dashed rounded-xl p-8 transition-all duration-300 cursor-pointer ${
          dragActive
            ? "border-purple-400 bg-purple-50/50 scale-105"
            : "border-purple-300 hover:border-purple-400 hover:bg-purple-50/30"
        } ${isDisabled ? "pointer-events-none opacity-50" : ""}`}
        onDragEnter={handleDrag}
        onDragOver={handleDrag}
        onDragLeave={handleDrag}
        onDrop={handleDrop}
      >
        <input
          type="file"
          className="absolute inset-0 opacity-0 cursor-pointer z-10"
          onChange={handleChange}
          accept="image/*"
        />

        <div className="flex flex-col items-center justify-center py-12 px-6">
          {filePreviewUrl ? (
            <div className="text-center animate-fadeIn ">
              <img
                src={filePreviewUrl}
                alt="Uploaded"
                className="max-h-48 mx-auto rounded-lg shadow-lg mb-4 transform hover:scale-105 transition-transform duration-300"
              />
              <div className="inline-flex items-center px-4 py-2 bg-gradient-to-r from-purple-500 to-coral-500 text-white rounded-full text-sm font-medium shadow-lg">
                <FileType className="w-4 h-4 mr-2" />
                {getFileExtension(uploadedFile?.name || "")} uploaded
              </div>
            </div>
          ) : (
            <>
              <Upload className="mx-auto h-12 w-12 text-purple-400 mb-4" />
              <p className="text-sm font-medium text-gray-700 mb-2">
                Drop your image here or click to browse
              </p>
              <p className="text-xs text-gray-500">
                Supports JPG, PNG, SVG, GIF and more
              </p>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default ImageUpload;
