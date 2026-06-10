import { useState } from "react";
import { useFiles } from "@/hooks/use-files";
import { TeamFilesToolbar } from "./team-files-toolbar";
import { TeamFilesTable } from "./team-files-table";
import { TeamFilesPagination } from "./team-files-pagination";
import { TeamFilesSkeleton } from "@/components/skeletons/team-files-skeleton";

interface TeamFilesViewProps {
  teamId: string;
}

export function TeamFilesView({ teamId }: TeamFilesViewProps) {
  const { data: files, isLoading, isError } = useFiles(teamId);
  const [searchQuery, setSearchQuery] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const pageSize = 5;

  if (isLoading) {
    return <TeamFilesSkeleton />;
  }

  if (isError || !files) {
    return (
      <div className="max-w-6xl mx-auto bg-surface-container-lowest rounded-xl border border-outline-variant shadow-sm min-h-[500px] flex items-center justify-center">
        <p className="text-error font-body-md">Failed to load files.</p>
      </div>
    );
  }

  // Filter and paginate locally since we use mocked data
  const filteredFiles = files.filter(f => f.name.toLowerCase().includes(searchQuery.toLowerCase()));
  const paginatedFiles = filteredFiles.slice((currentPage - 1) * pageSize, currentPage * pageSize);

  return (
    <div className="max-w-6xl mx-auto bg-surface-container-lowest rounded-xl border border-outline-variant shadow-sm min-h-[500px] flex flex-col">
      <TeamFilesToolbar 
        teamId={teamId}
        searchQuery={searchQuery}
        onSearchChange={(q) => {
          setSearchQuery(q);
          setCurrentPage(1); // Reset to page 1 on search
        }}
      />
      
      <div className="flex-1">
        <TeamFilesTable files={paginatedFiles} teamId={teamId} />
      </div>

      <TeamFilesPagination 
        totalFiles={filteredFiles.length}
        currentPage={currentPage}
        pageSize={pageSize}
        onPageChange={setCurrentPage}
      />
    </div>
  );
}
