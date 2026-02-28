import { useState, useRef } from 'react';
import { IconUpload, IconX, IconPhoto } from '@tabler/icons-react';

export default function ReferenceImageUpload({ images = [], onChange, maxImages = 5 }) {
  const fileInputRef = useRef();

  const handleFileSelect = (e) => {
    const files = Array.from(e.target.files);
    const newImages = [];

    files.forEach(file => {
      if (images.length + newImages.length >= maxImages) return;
      const reader = new FileReader();
      reader.onload = () => {
        newImages.push(reader.result);
        if (newImages.length === files.length || images.length + newImages.length >= maxImages) {
          onChange([...images, ...newImages]);
        }
      };
      reader.readAsDataURL(file);
    });
  };

  const removeImage = (index) => {
    onChange(images.filter((_, i) => i !== index));
  };

  return (
    <div>
      <label className="block text-sm font-medium text-surface-300 mb-1.5">
        Reference Images ({images.length}/{maxImages})
      </label>

      <div className="flex flex-wrap gap-2">
        {images.map((img, i) => (
          <div key={i} className="relative w-20 h-20 rounded-lg overflow-hidden group">
            <img src={img} alt="" className="w-full h-full object-cover" />
            <button
              onClick={() => removeImage(i)}
              className="absolute top-1 right-1 w-5 h-5 bg-red-600 text-white rounded-full opacity-0 group-hover:opacity-100 transition-opacity border-none cursor-pointer flex items-center justify-center"
            >
              <IconX size={10} />
            </button>
          </div>
        ))}

        {images.length < maxImages && (
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="w-20 h-20 border border-dashed border-surface-600 rounded-lg flex flex-col items-center justify-center text-surface-500 hover:text-white hover:border-surface-400 bg-transparent cursor-pointer transition-colors"
          >
            <IconUpload size={16} />
            <span className="text-[9px] mt-1">Upload</span>
          </button>
        )}
      </div>

      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        multiple
        onChange={handleFileSelect}
        className="hidden"
      />
    </div>
  );
}
