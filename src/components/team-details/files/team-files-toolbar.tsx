import { useRef } from "react";
import { useUploadFile } from "@/hooks/use-files";
import { Button } from "@/components/ui/button";

interface TeamFilesToolbarProps {
  teamId: string;
  searchQuery: string;
  onSearchChange: (query: string) => void;
}

export function TeamFilesToolbar({ teamId, searchQuery, onSearchChange }: TeamFilesToolbarProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const uploadMutation = useUploadFile();

  const handleUploadClick = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      uploadMutation.mutate({ teamId, file });
    }
    // Reset input so the same file can be uploaded again if needed
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  return (
    <div className="p-md border-b border-outline-variant flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
      {/* Search */}
      <div className="relative w-full sm:w-80">
        <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-on-surface-variant text-sm">
          search
        </span>
        <input
          className="w-full pl-10 pr-4 py-2 bg-surface-container-low border border-transparent rounded-lg font-body-sm text-body-sm text-on-surface focus:outline-none focus:bg-surface focus:border-primary focus:ring-1 focus:ring-primary transition-all"
          placeholder="Search files, folders..."
          type="text"
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
        />
      </div>

      {/* Actions */}
      <div className="flex items-center space-x-3 w-full sm:w-auto">
        <Button variant="unstyled" size="none" className="flex-1 sm:flex-none px-4 py-2 border border-outline-variant text-on-surface-variant rounded-lg font-label-md text-label-md hover:bg-surface-container-low hover:text-on-surface transition-colors flex items-center justify-center space-x-2 cursor-pointer">
          <span className="material-symbols-outlined text-[20px]">create_new_folder</span>
          <span>New Folder</span>
        </Button>
        
        <Button variant="unstyled" size="none" 
          onClick={handleUploadClick}
          disabled={uploadMutation.isPending}
          className="flex-1 sm:flex-none px-4 py-2 bg-primary text-on-primary rounded-lg font-label-md text-label-md hover:opacity-90 shadow-sm transition-opacity flex items-center justify-center space-x-2 cursor-pointer disabled:opacity-50"
        >
          <span className="material-symbols-outlined text-[20px]">
            {uploadMutation.isPending ? "hourglass_empty" : "upload"}
          </span>
          <span>{uploadMutation.isPending ? "Uploading..." : "Upload"}</span>
        </Button>

        {/* Hidden File Picker */}
        <input 
          type="file" 
          ref={fileInputRef} 
          onChange={handleFileChange} 
          className="hidden" 
        />
      </div>
    </div>
  );
}
