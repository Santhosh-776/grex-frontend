"use client";

import { use, useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/hooks/use-auth";
import { useInviteDetails, useAcceptInviteLink } from "@/hooks/use-people";
import { Button } from "@/components/ui/button";

export default function InviteAcceptancePage({ params }: { params: Promise<{ token: string }> }) {
  const { token } = use(params);
  const router = useRouter();

  // 1. Check Auth
  const { user, isLoading: isAuthLoading } = useAuth();

  // 2. Fetch Invite Details
  const { data: invite, isLoading: isInviteLoading, isError: isInviteError, error: inviteError } = useInviteDetails(token);

  // 3. Accept Mutation
  const acceptMutation = useAcceptInviteLink();

  // Redirect if not authenticated
  useEffect(() => {
    if (!isAuthLoading && !user) {
      router.push(`/login?returnTo=/teams/invite/${token}`);
    }
  }, [user, isAuthLoading, router, token]);

  const handleAccept = () => {
    acceptMutation.mutate(token, {
      onSuccess: (data) => {
        router.push(`/teams/${data.teamId}`);
      }
    });
  };

  const handleDecline = () => {
    router.push("/dashboard");
  };

  if (isAuthLoading || (user && isInviteLoading)) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-surface">
        <div className="animate-pulse flex flex-col items-center">
          <div className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin"></div>
          <p className="mt-4 text-on-surface-variant font-body-md">Loading invitation...</p>
        </div>
      </div>
    );
  }

  // If not authenticated, we're redirecting, so show empty/loading state
  if (!user) {
    return null;
  }

  if (isInviteError || !invite) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-surface p-4">
        <div className="bg-surface-container-lowest w-1/2 p-8 rounded-xl shadow-md border border-error/20 text-center">
          <span className="material-symbols-outlined text-[48px] text-error mb-4">error</span>
          <h2 className="text-headline-md font-bold text-on-surface mb-2">Invalid Invitation</h2>
          <p className="text-body-md text-on-surface-variant mb-6">
            {(inviteError as any)?.response?.data?.message || "This invitation link is invalid or has expired."}
          </p>
          <Button onClick={() => router.push("/dashboard")} className="w-full h-11">
            Return to Dashboard
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full md:w-4/5 md:h-2/3 m-auto bg-background flex flex-col items-center justify-center p-4 relative overflow-hidden font-body-md antialiased text-on-background rounded-2xl border border-outline-variant">
      {/* Decorative Background Elements */}
      <div className="absolute inset-0 z-0 opacity-50" style={{ backgroundImage: 'radial-gradient(var(--tw-colors-surface-variant) 1px, transparent 1px)', backgroundSize: '24px 24px' }}></div>
      <div className="absolute -top-[20%] -right-[10%] w-[600px] h-[600px] rounded-full bg-primary-fixed opacity-20 blur-[100px] z-0 pointer-events-none"></div>
      <div className="absolute -bottom-[20%] -left-[10%] w-[500px] h-[500px] rounded-full bg-secondary-container opacity-30 blur-[100px] z-0 pointer-events-none"></div>

      {/* Main Content Canvas */}
      <div className="bg-surface-container-lowest w-1/2 rounded-xl shadow-[0_4px_24px_-4px_rgba(26,48,43,0.08)] border border-outline-variant overflow-hidden flex flex-col z-10 relative">
        {/* Header Brand */}
        <div className="px-lg pt-lg pb-sm text-center">
          <h1 className="font-headline-md text-headline-md font-black text-primary">Grex</h1>
        </div>

        {/* Content Body */}
        <div className="p-lg flex flex-col items-center text-center">
          {/* Inviter Info */}
          <div className="flex items-center gap-sm mb-lg">
            <div className="w-10 h-10 rounded-full bg-primary-container text-on-primary-container flex items-center justify-center shadow-sm">
              <span className="material-symbols-outlined text-[20px]">person</span>
            </div>
            <div className="text-left">
              <p className="font-body-sm text-body-sm text-on-surface-variant leading-tight">Invited to</p>
              <p className="font-label-md text-label-md text-on-surface leading-tight">Join Team</p>
            </div>
          </div>

          {/* Team Icon */}
          <div className="w-20 h-20 bg-primary-container text-on-primary-container rounded-xl flex items-center justify-center shadow-inner mb-md transform rotate-3 hover:rotate-0 transition-transform duration-300 ease-out">
            <span className="material-symbols-outlined text-[40px]" style={{ fontVariationSettings: "'FILL' 1" }}>architecture</span>
          </div>

          {/* Invitation Details */}
          <h2 className="font-headline-md md:font-headline-lg text-on-surface mb-xs leading-tight">
            You've been invited to join<br />
            <span className="text-primary font-bold">{invite.team.name}</span>
          </h2>

          <p className="font-body-md text-body-md text-on-surface-variant mb-xl">
            {invite.team.description || "Collaborate, share files, and manage projects with your new team."}
          </p>

          {/* Action Buttons */}
          <div className="w-full space-y-sm">
            <Button
              variant="default"
              onClick={handleAccept}
              disabled={acceptMutation.isPending}
              className="w-2/3 h-11"
            >
              <span>{acceptMutation.isPending ? "Joining..." : "Join Team"}</span>
              {!acceptMutation.isPending && (
                <span className="material-symbols-outlined text-[18px] group-hover:translate-x-1 transition-transform duration-200">arrow_forward</span>
              )}
            </Button>
            <Button
              variant="outline"
              onClick={handleDecline}
              disabled={acceptMutation.isPending}
              className="w-2/3 h-11 bg-surface-container-lowest hover:bg-surface-container-low text-on-surface-variant border border-outline-variant font-label-md text-label-md rounded-lg transition-colors duration-200 cursor-pointer"
            >
              Decline
            </Button>
          </div>

          {/* Error Message */}
          {acceptMutation.isError && (
            <p className="mt-4 text-error text-body-sm animate-in fade-in">
              {(acceptMutation.error as any)?.response?.data?.message || "Failed to join team. Please try again."}
            </p>
          )}
        </div>

        {/* Footer / Meta */}
        <div className="bg-surface-container-low px-lg py-md text-center border-t border-outline-variant">
          <p className="font-body-sm text-body-sm text-on-surface-variant flex items-center justify-center gap-2">
            <span className="material-symbols-outlined text-[16px]">info</span>
            <span>You are logged in as {user.email}</span>
          </p>
        </div>
      </div>
    </div>
  );
}
