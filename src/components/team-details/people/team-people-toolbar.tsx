import { useInviteMember } from "@/hooks/use-people";
import { Button } from "@/components/ui/button";

interface TeamPeopleToolbarProps {
  teamId: string;
  searchQuery: string;
  onSearchChange: (query: string) => void;
}

export function TeamPeopleToolbar({ teamId, searchQuery, onSearchChange }: TeamPeopleToolbarProps) {
  const inviteMutation = useInviteMember();

  const handleInvite = () => {
    inviteMutation.mutate(teamId);
  };

  return (
    <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-lg">
      <div className="relative w-full sm:w-80">
        <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-outline text-[20px]">
          search
        </span>
        <input
          className="w-full bg-surface-container-lowest border border-outline-variant rounded-lg pl-10 pr-4 py-2 font-body-sm text-body-sm text-on-surface focus:border-primary focus:ring-1 focus:ring-primary placeholder-outline shadow-sm transition-all"
          placeholder="Find members..."
          type="text"
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
        />
      </div>
      <div className="flex items-center gap-3 w-full sm:w-auto">
        <Button variant="unstyled" size="none" className="flex items-center justify-center gap-2 bg-surface-container-lowest border border-outline-variant text-on-surface-variant font-label-md text-label-md py-2 px-4 rounded-lg hover:bg-surface-container-low transition-colors shadow-sm cursor-pointer">
          <span className="material-symbols-outlined text-[18px]">filter_list</span>
          Filter
        </Button>
        <Button variant="unstyled" size="none"
          onClick={handleInvite}
          disabled={inviteMutation.isPending}
          className="flex items-center justify-center gap-2 bg-primary text-on-primary font-label-md text-label-md py-2 px-4 rounded-lg hover:bg-primary-container hover:text-primary-fixed shadow-sm transition-colors w-full sm:w-auto cursor-pointer disabled:opacity-50"
        >
          <span className="material-symbols-outlined text-[18px]">person_add</span>
          {inviteMutation.isPending ? "Inviting..." : "Invite Member"}
        </Button>
      </div>
    </div>
  );
}
