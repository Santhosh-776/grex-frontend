import { Button } from "@/components/ui/button";
interface TeamFilesPaginationProps {
  totalFiles: number;
  currentPage: number;
  pageSize: number;
  onPageChange: (page: number) => void;
}

export function TeamFilesPagination({ totalFiles, currentPage, pageSize, onPageChange }: TeamFilesPaginationProps) {
  const startRange = Math.min((currentPage - 1) * pageSize + 1, totalFiles);
  const endRange = Math.min(currentPage * pageSize, totalFiles);
  const totalPages = Math.ceil(totalFiles / pageSize);

  if (totalFiles === 0) return null;

  return (
    <div className="p-md border-t border-outline-variant bg-surface-bright rounded-b-xl flex justify-between items-center text-on-surface-variant font-body-sm text-body-sm">
      <span>Showing {startRange}-{endRange} of {totalFiles} files</span>
      <div className="flex space-x-2">
        <Button variant="unstyled" size="none" 
          disabled={currentPage === 1}
          onClick={() => onPageChange(currentPage - 1)}
          className="p-1 hover:bg-surface-container-low rounded disabled:opacity-50 cursor-pointer text-on-surface"
        >
          <span className="material-symbols-outlined text-sm">chevron_left</span>
        </Button>
        <Button variant="unstyled" size="none" 
          disabled={currentPage >= totalPages}
          onClick={() => onPageChange(currentPage + 1)}
          className="p-1 hover:bg-surface-container-low rounded disabled:opacity-50 cursor-pointer text-on-surface"
        >
          <span className="material-symbols-outlined text-sm">chevron_right</span>
        </Button>
      </div>
    </div>
  );
}
