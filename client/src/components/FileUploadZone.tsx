import { useCallback } from "react";
import { useDropzone } from "react-dropzone";
import { CloudUpload, FileSpreadsheet } from "lucide-react";

interface FileUploadZoneProps {
  onFileSelect: (file: File) => void;
  disabled?: boolean;
}

export default function FileUploadZone({ onFileSelect, disabled }: FileUploadZoneProps) {
  const onDrop = useCallback((acceptedFiles: File[]) => {
    if (acceptedFiles.length > 0) {
      onFileSelect(acceptedFiles[0]);
    }
  }, [onFileSelect]);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet': ['.xlsx'],
      'application/vnd.ms-excel': ['.xls']
    },
    multiple: false,
    disabled
  });

  return (
    <div
      {...getRootProps()}
      className={`
        min-h-64 border-2 border-dashed rounded-md
        flex flex-col items-center justify-center gap-4 p-8
        transition-colors cursor-pointer
        ${isDragActive ? 'border-primary bg-primary/5' : 'border-border hover-elevate'}
        ${disabled ? 'opacity-50 cursor-not-allowed' : ''}
      `}
      data-testid="dropzone-file-upload"
    >
      <input {...getInputProps()} />
      <div className="flex flex-col items-center gap-4">
        <CloudUpload className="h-12 w-12 text-muted-foreground" />
        <div className="text-center">
          <p className="text-base font-medium">
            {isDragActive ? "Drop Excel file here" : "Drop Excel file here or click to browse"}
          </p>
          <p className="text-sm text-muted-foreground mt-2">.xlsx files only</p>
        </div>
      </div>
    </div>
  );
}
