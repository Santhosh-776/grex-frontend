import { useRef, useState } from "react";
import { useUploadFile } from "@/hooks/use-files";
import { Button } from "@/components/ui/button";
import axios from "axios";

interface TeamFilesToolbarProps {
  teamId: string;
  searchQuery: string;
  onSearchChange: (query: string) => void;
}

export function TeamFilesToolbar({ teamId, searchQuery, onSearchChange }: TeamFilesToolbarProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const uploadMutation = useUploadFile();
  const [isUploading, setIsUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState<number | null>(null);

  const handleUploadClick = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const cloudName = process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME;
    const uploadPreset = process.env.NEXT_PUBLIC_CLOUDINARY_UPLOAD_PRESET;

    if (!cloudName || !uploadPreset) {
      alert("Please configure Cloudinary credentials in your .env.local file first (NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME and NEXT_PUBLIC_CLOUDINARY_UPLOAD_PRESET)");
      return;
    }

    try {
      setIsUploading(true);
      setUploadProgress(0);

      const formData = new FormData();
      formData.append("file", file);
      formData.append("upload_preset", uploadPreset);

      // Explicitly route images to '/image/upload' and PDFs/Docs to '/raw/upload'
      const isImage = file.type.startsWith("image/");
      const uploadType = isImage ? "image" : "raw";

      // IMPORTANT: No explicit Content-Type header. Let Axios auto-generate the multipart boundary.
      const response = await axios.post(
        `https://api.cloudinary.com/v1_1/${cloudName}/${uploadType}/upload`,
        formData,
        {
          onUploadProgress: (progressEvent) => {
            if (progressEvent.total) {
              const percentCompleted = Math.round(
                (progressEvent.loaded * 100) / progressEvent.total
              );
              setUploadProgress(percentCompleted);
            }
          },
        }
      );

      const uploadData = response.data;
      console.log(uploadData)
      const cloudinaryUrl = uploadData.secure_url;

      await uploadMutation.mutateAsync({
        teamId,
        file: {
          name: file.name,
          type: file.type || "application/octet-stream",
          size: file.size,
          url: cloudinaryUrl,
        },
      });

    } catch (err: any) {
      console.error(err);
      alert("Upload failed: " + (err.response?.data?.error?.message || err.message));
    } finally {
      setIsUploading(false);
      setUploadProgress(null);
      if (fileInputRef.current) {
        fileInputRef.current.value = "";
      }
    }
  };

  const pending = uploadMutation.isPending || isUploading;

  return (
    <div className="relative p-md border-b border-outline-variant flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
      {/* Search */}
      <div className="relative w-full sm:w-80">
        <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-on-surface-variant text-sm">
          search
        </span>
        <input
          className="w-full pl-10 pr-4 py-2 bg-surface-container-low border border-transparent rounded-lg font-body-sm text-body-sm text-on-surface focus:outline-none focus:bg-surface focus:border-primary focus:ring-1 focus:ring-primary transition-all"
          placeholder="Search files..."
          type="text"
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
        />
      </div>

      {/* Actions */}
      <div className="flex items-center space-x-3 w-full sm:w-auto">
        <Button variant="default" size="none"
          onClick={handleUploadClick}
          disabled={pending}
          className="flex-1 sm:flex-none px-4 py-2 rounded-lg font-label-md flex items-center justify-center space-x-2 cursor-pointer disabled:opacity-50"
        >
          <span className="material-symbols-outlined text-[20px]">
            {pending ? "hourglass_empty" : "upload"}
          </span>
          <span>
            {isUploading && uploadProgress !== null
              ? `Uploading ${uploadProgress}%`
              : uploadMutation.isPending
                ? "Saving..."
                : "Upload"}
          </span>
        </Button>

        {/* Hidden File Picker */}
        <input
          type="file"
          ref={fileInputRef}
          onChange={handleFileChange}
          className="hidden"
        />
      </div>

      {isUploading && uploadProgress !== null && (
        <div className="absolute bottom-0 left-0 right-0 h-[3px] bg-primary/20">
          <div
            className="h-full bg-primary transition-all duration-150 ease-out"
            style={{ width: `${uploadProgress}%` }}
          />
        </div>
      )}
    </div>
  );
}