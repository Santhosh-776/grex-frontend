import { TeamFile } from "@/services/api/files";
import { useDeleteFile, useToggleKnowledgeBase } from "@/hooks/use-files";
import { Button } from "@/components/ui/button";

interface TeamFilesTableProps {
  files: TeamFile[];
  teamId: string;
}

export function TeamFilesTable({ files, teamId }: TeamFilesTableProps) {
  const deleteMutation = useDeleteFile(teamId);
  const toggleKbMutation = useToggleKnowledgeBase(teamId);

  const handleFileClick = (file: TeamFile) => {
    if (file.url && file.url !== "#") {
      window.open(file.url, "_blank");
    } else {
      alert(`Opening ${file.name}`);
    }
  };

  const handleDelete = (e: React.MouseEvent, fileId: string) => {
    e.stopPropagation();
    if (window.confirm("Are you sure you want to delete this file?")) {
      deleteMutation.mutate(fileId);
    }
  };

  const handleToggleKb = (e: React.MouseEvent, fileId: string) => {
    e.stopPropagation();
    toggleKbMutation.mutate(fileId);
  };

  const formatSize = (bytes: number) => {
    if (bytes === undefined || bytes === null) return "--";
    if (bytes === 0) return "0 Bytes";
    const k = 1024;
    const sizes = ["Bytes", "KB", "MB", "GB", "TB"];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(1)) + " " + sizes[i];
  };

  const formatDate = (dateString: string) => {
    try {
      const date = new Date(dateString);
      return date.toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
        year: "numeric",
      });
    } catch {
      return "unknown";
    }
  };

  const getFileIconInfo = (type: string, url: string) => {
    const lowerType = type.toLowerCase();
    if (lowerType.startsWith("image/") || ["png", "jpg", "jpeg", "webp", "gif"].some(ext => lowerType.includes(ext))) {
      return { icon: "image", className: "text-primary", isImage: true, url };
    }
    if (lowerType.includes("pdf")) {
      return { icon: "picture_as_pdf", className: "text-error", isImage: false };
    }
    if (["doc", "docx", "text", "txt", "md"].some(ext => lowerType.includes(ext))) {
      return { icon: "description", className: "text-surface-tint", isImage: false };
    }
    if (["xls", "xlsx", "csv"].some(ext => lowerType.includes(ext))) {
      return { icon: "table_chart", className: "text-secondary", isImage: false };
    }
    return { icon: "insert_drive_file", className: "text-outline", isImage: false };
  };

  const getInitials = (name?: string) => {
    if (!name) return "U";
    return name
      .split(" ")
      .map((n) => n[0])
      .join("")
      .substring(0, 2)
      .toUpperCase();
  };

  if (files.length === 0) {
    return (
      <div className="w-full flex flex-col items-center justify-center py-20 text-on-surface-variant">
        <span className="material-symbols-outlined text-4xl mb-4 opacity-50">folder_open</span>
        <p className="font-body-md">No files found in this directory.</p>
      </div>
    );
  }

  return (
    <div className="w-full overflow-x-auto min-h-[350px]">
      <div className="min-w-[800px]">
        {/* Table Header */}
        <div className="grid grid-cols-12 gap-4 px-md py-3 border-b border-outline-variant bg-surface text-on-surface-variant font-label-sm text-label-sm uppercase tracking-wider">
          <div className="col-span-4">Name</div>
          <div className="col-span-2">Owner</div>
          <div className="col-span-2">Uploaded At</div>
          <div className="col-span-1">Size</div>
          <div className="col-span-2 text-center">AI Knowledge Base</div>
          <div className="col-span-1 text-right">Actions</div>
        </div>

        {/* File Rows */}
        {files.map((file) => {
          const fileInfo = getFileIconInfo(file.type, file.url);
          
          return (
            <div 
              key={file.id}
              onClick={() => handleFileClick(file)}
              className="grid grid-cols-12 gap-4 px-md py-4 border-b border-surface-container-highest hover:bg-surface-container-low transition-colors items-center group cursor-pointer"
            >
              <div className="col-span-4 flex items-center space-x-3">
                {fileInfo.isImage && fileInfo.url && fileInfo.url !== "#" ? (
                  <div className="w-8 h-8 rounded border border-outline-variant overflow-hidden flex-shrink-0">
                    <img 
                      src={fileInfo.url} 
                      alt={file.name} 
                      className="w-full h-full object-cover"
                    />
                  </div>
                ) : (
                  <div className={`opacity-80 group-hover:opacity-100 transition-opacity flex-shrink-0 ${fileInfo.className}`}>
                    <span className="material-symbols-outlined text-2xl fill">{fileInfo.icon}</span>
                  </div>
                )}
                <span className="font-body-md text-body-md text-on-surface truncate">{file.name}</span>
              </div>

              <div className="col-span-2 flex items-center space-x-2">
                {file.owner?.profileImage ? (
                  <img 
                    src={file.owner.profileImage} 
                    alt={file.owner.name} 
                    className="w-6 h-6 rounded-full object-cover border border-outline-variant shrink-0"
                  />
                ) : (
                  <div className="w-6 h-6 rounded-full bg-primary-container text-on-primary-container flex items-center justify-center font-label-sm text-[10px] font-bold shrink-0">
                    {getInitials(file.owner?.name || "Unknown")}
                  </div>
                )}
                <span className="font-body-sm text-body-sm text-on-surface-variant truncate">
                  {file.owner?.name.split(" ")[0]} {file.owner?.name.split(" ")[1]?.[0] ? `${file.owner?.name.split(" ")[1][0]}.` : ""}
                </span>
              </div>

              <div className="col-span-2 font-body-sm text-body-sm text-on-surface-variant">
                {formatDate(file.uploadedAt)}
              </div>

              <div className="col-span-1 font-body-sm text-body-sm text-on-surface-variant">
                {formatSize(file.size)}
              </div>

              <div className="col-span-2 flex justify-center">
                <button
                  type="button"
                  onClick={(e) => handleToggleKb(e, file.id)}
                  className={`w-10 h-6 flex items-center rounded-full p-1 cursor-pointer transition-colors duration-200 ease-in-out ${
                    file.addedToKnowledgeBase ? "bg-primary" : "bg-outline/50"
                  }`}
                  title={file.addedToKnowledgeBase ? "Remove from AI Knowledge Base" : "Add to AI Knowledge Base"}
                >
                  <div
                    className={`bg-on-primary w-4 h-4 rounded-full shadow-md transform transition-transform duration-200 ease-in-out ${
                      file.addedToKnowledgeBase ? "translate-x-4" : "translate-x-0"
                    }`}
                  />
                </button>
              </div>

              <div className="col-span-1 flex justify-end">
                <Button variant="unstyled" size="none" 
                  onClick={(e) => handleDelete(e, file.id)}
                  className="text-on-surface-variant hover:text-error opacity-0 group-hover:opacity-100 transition-opacity p-1 rounded-md hover:bg-surface-container-highest cursor-pointer"
                  title="Delete"
                >
                  <span className="material-symbols-outlined text-sm">delete</span>
                </Button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
