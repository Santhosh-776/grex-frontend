"use client";

import { useState } from "react";
import { useGenerateInviteLink } from "@/hooks/use-people";
import { Button } from "@/components/ui/button";

interface InviteMemberModalProps {
  isOpen: boolean;
  onClose: () => void;
  teamId: string;
}

export function InviteMemberModal({ isOpen, onClose, teamId }: InviteMemberModalProps) {
  const [inviteLink, setInviteLink] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  const generateInviteMutation = useGenerateInviteLink();

  const handleGenerate = () => {
    generateInviteMutation.mutate(teamId, {
      onSuccess: (data) => {
        setInviteLink(data.inviteUrl);
      }
    });
  };

  const handleCopy = () => {
    if (inviteLink) {
      navigator.clipboard.writeText(inviteLink);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const handleClose = () => {
    setInviteLink(null);
    setCopied(false);
    generateInviteMutation.reset();
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-primary-container/20 backdrop-blur-[8px]"
        onClick={handleClose}
      />

      {/* Modal Container */}
      <div className="relative bg-surface-container-lowest w-[500px] rounded-xl shadow-[0_4px_24px_-4px_rgba(26,48,43,0.08)] border border-outline-variant flex flex-col overflow-hidden animate-in fade-in zoom-in-95 duration-200 z-10">

        {/* Header */}
        <div className="px-md py-sm border-b border-surface-variant flex items-center justify-between bg-surface-bright">
          <h2 className="font-headline-md text-headline-md text-on-surface">Invite Member</h2>
          <Button variant="unstyled" size="none"
            onClick={handleClose}
            className="text-on-surface-variant hover:text-on-surface transition-colors p-2 rounded-full hover:bg-surface-container-low focus:outline-none focus:ring-2 focus:ring-primary"
          >
            <span className="material-symbols-outlined">close</span>
          </Button>
        </div>

        {/* Body */}
        <div className="p-md space-y-md">
          <p className="font-body-md text-body-md text-on-surface-variant">
            Generate an invite link to share with your teammates. Anyone with this link can join your team.
          </p>

          {!inviteLink ? (
            <div className="flex justify-center py-sm">
              <Button
                variant="default" size="none"
                onClick={handleGenerate}
                disabled={generateInviteMutation.isPending}
                className="w-2/3 py-sm px-md rounded-lg shadow-sm transition-colors flex items-center justify-center space-x-2 disabled:opacity-50"
              >
                <span className="material-symbols-outlined text-[20px]">link</span>
                <span>{generateInviteMutation.isPending ? "Generating..." : "Generate Invite Link"}</span>
              </Button>
            </div>
          ) : (
            <div className="space-y-sm animate-in fade-in slide-in-from-bottom-2 duration-300">
              <label className="font-label-md text-label-md text-on-surface">Share this link</label>
              <div className="flex items-center gap-2">
                <input
                  type="text"
                  readOnly
                  value={inviteLink}
                  className="w-full bg-surface-container-low border border-outline-variant rounded-lg px-3 py-2 text-body-sm font-body-sm text-on-surface outline-none"
                />
                <Button
                  variant="default" size="none"
                  onClick={handleCopy}
                  className="shrink-0 py-2 px-4 rounded-lg shadow-sm transition-colors flex items-center justify-center gap-2"
                >
                  <span className="material-symbols-outlined text-[18px]">
                    {copied ? "check" : "content_copy"}
                  </span>
                  <span>{copied ? "Copied" : "Copy"}</span>
                </Button>
              </div>
              <p className="font-body-sm text-body-sm text-on-surface-variant flex items-center gap-1 mt-2">
                <span className="material-symbols-outlined text-[16px]">info</span>
                This link will expire in 7 days.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
