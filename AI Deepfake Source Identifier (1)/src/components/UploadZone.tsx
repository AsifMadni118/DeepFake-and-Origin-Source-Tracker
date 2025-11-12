import { useCallback } from 'react';
import { Upload, Video, FileVideo } from 'lucide-react';
import { Card } from './ui/card';

interface UploadZoneProps {
  selectedFile: File | null;
  onFileSelect: (file: File) => void;
  analyzing: boolean;
}

export function UploadZone({ selectedFile, onFileSelect, analyzing }: UploadZoneProps) {
  const handleDrop = useCallback(
    (e: React.DragEvent<HTMLDivElement>) => {
      e.preventDefault();
      const file = e.dataTransfer.files[0];
      if (file && file.type.startsWith('video/')) {
        onFileSelect(file);
      }
    },
    [onFileSelect]
  );

  const handleFileInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      onFileSelect(file);
    }
  };

  const preventDefault = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
  };

  if (selectedFile) {
    return (
      <Card className="p-6 border-2 border-green-200 bg-green-50">
        <div className="flex items-center gap-4">
          <div className="p-3 bg-green-600 rounded-lg">
            <FileVideo className="w-6 h-6 text-white" />
          </div>
          <div className="flex-1">
            <h3 className="text-green-900">
              {selectedFile.name}
            </h3>
            <p className="text-green-700">
              {(selectedFile.size / 1024 / 1024).toFixed(2)} MB
            </p>
          </div>
          {!analyzing && (
            <label className="cursor-pointer">
              <span className="text-blue-600 hover:text-blue-700 underline">
                Change video
              </span>
              <input
                type="file"
                accept="video/*"
                onChange={handleFileInput}
                className="hidden"
              />
            </label>
          )}
        </div>
      </Card>
    );
  }

  return (
    <Card
      className="border-2 border-dashed border-slate-300 hover:border-blue-400 transition-colors cursor-pointer"
      onDrop={handleDrop}
      onDragOver={preventDefault}
      onDragEnter={preventDefault}
    >
      <label className="block p-12 cursor-pointer">
        <div className="flex flex-col items-center gap-4 text-center">
          <div className="p-4 bg-blue-100 rounded-full">
            <Upload className="w-8 h-8 text-blue-600" />
          </div>
          <div>
            <h3 className="text-slate-900 mb-2">
              Upload Video for Analysis
            </h3>
            <p className="text-slate-600">
              Drag and drop a video file here, or click to browse
            </p>
          </div>
          <div className="flex items-center gap-2 text-slate-500">
            <Video className="w-4 h-4" />
            <span>Supports MP4, MOV, AVI, WebM</span>
          </div>
        </div>
        <input
          type="file"
          accept="video/*"
          onChange={handleFileInput}
          className="hidden"
        />
      </label>
    </Card>
  );
}
