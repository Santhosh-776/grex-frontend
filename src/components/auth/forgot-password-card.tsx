"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { authApi } from "@/services/api/auth";

export function ForgotPasswordCard() {
  const router = useRouter();
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const [email, setEmail] = useState("");
  const [code, setCode] = useState("");
  const [newPassword, setNewPassword] = useState("");

  const handleSendCode = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError("Please enter a valid email address");
      return;
    }

    setLoading(true);
    try {
      const res = await authApi.forgotPassword(email.trim());
      setSuccess(res.message || "Code sent successfully!");
      setStep(2);
    } catch (err: any) {
      setError(err.response?.data?.message || "Failed to send code. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleVerifyCode = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    if (code.length !== 6) {
      setError("Please enter a valid 6-digit code");
      return;
    }

    setLoading(true);
    try {
      await authApi.verifyResetCode({ email: email.trim(), code });
      setSuccess("Code verified successfully!");
      setStep(3);
    } catch (err: any) {
      setError(err.response?.data?.message || "Invalid or expired code");
    } finally {
      setLoading(false);
    }
  };

  const handleResetPassword = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    if (newPassword.length < 8) {
      setError("Password must be at least 8 characters");
      return;
    }

    setLoading(true);
    try {
      await authApi.resetPassword({ email: email.trim(), code, newPassword });
      setSuccess("Password reset successfully! Redirecting to login...");
      setTimeout(() => {
        router.push("/login");
      }, 2000);
    } catch (err: any) {
      setError(err.response?.data?.message || "Failed to reset password");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-full max-w-[420px] transition-all duration-300">
      <Link href="/login" className="inline-flex items-center gap-2 text-label-sm text-on-surface-variant hover:text-primary mb-lg transition-colors">
        <span className="material-symbols-outlined text-[18px]">arrow_back</span>
        Back to Login
      </Link>

      <div className="mb-xl min-h-[80px] flex flex-col justify-end">
        <h1 className="text-headline-lg-mobile md:text-headline-lg text-primary font-bold mb-xs">
          {step === 1 && "Reset Password"}
          {step === 2 && "Enter Code"}
          {step === 3 && "New Password"}
        </h1>
        <p className="text-body-md text-on-surface-variant font-sans">
          {step === 1 && "Enter your email address to receive a 6-digit security code."}
          {step === 2 && `We sent a code to ${email}.`}
          {step === 3 && "Create a new strong password for your account."}
        </p>
      </div>

      {error && (
        <div className="mb-md p-3 rounded-lg bg-destructive/10 border border-destructive/20 text-destructive text-body-sm font-medium animate-in fade-in">
          {error}
        </div>
      )}

      {success && (
        <div className="mb-md p-3 rounded-lg bg-primary/10 border border-primary/20 text-primary text-body-sm font-medium animate-in fade-in">
          {success}
        </div>
      )}

      {step === 1 && (
        <form onSubmit={handleSendCode} className="space-y-md animate-in fade-in slide-in-from-right-4">
          <div>
            <Label htmlFor="email" className="block text-label-sm text-on-surface mb-xs">
              Email Address
            </Label>
            <Input
              id="email"
              type="email"
              placeholder="name@company.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full h-11 px-sm rounded-lg border border-outline-variant bg-surface-container-lowest focus-visible:border-primary focus-visible:ring-primary shadow-sm"
              required
            />
          </div>
          <Button type="submit" disabled={loading} className="w-full h-11 mt-sm">
            {loading ? "Sending..." : "Send Reset Code"}
          </Button>
        </form>
      )}

      {step === 2 && (
        <form onSubmit={handleVerifyCode} className="space-y-md animate-in fade-in slide-in-from-right-4">
          <div>
            <Label htmlFor="code" className="block text-label-sm text-on-surface mb-xs">
              6-Digit Code
            </Label>
            <Input
              id="code"
              type="text"
              placeholder="123456"
              maxLength={6}
              value={code}
              onChange={(e) => setCode(e.target.value.replace(/\D/g, ''))}
              className="w-full h-11 px-sm rounded-lg border border-outline-variant bg-surface-container-lowest focus-visible:border-primary focus-visible:ring-primary shadow-sm text-center text-[20px] tracking-widest font-mono"
              required
            />
          </div>
          <Button type="submit" disabled={loading || code.length !== 6} className="w-full h-11 mt-sm">
            {loading ? "Verifying..." : "Verify Code"}
          </Button>
        </form>
      )}

      {step === 3 && (
        <form onSubmit={handleResetPassword} className="space-y-md animate-in fade-in slide-in-from-right-4">
          <div>
            <Label htmlFor="newPassword" className="block text-label-sm text-on-surface mb-xs">
              New Password
            </Label>
            <Input
              id="newPassword"
              type="password"
              placeholder="••••••••"
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              className="w-full h-11 px-sm rounded-lg border border-outline-variant bg-surface-container-lowest focus-visible:border-primary focus-visible:ring-primary shadow-sm"
              required
            />
            <p className="font-sans text-outline mt-1 text-[11px]">Must be at least 8 characters.</p>
          </div>
          <Button type="submit" disabled={loading || newPassword.length < 8} className="w-full h-11 mt-sm">
            {loading ? "Resetting..." : "Reset Password"}
          </Button>
        </form>
      )}
    </div>
  );
}
