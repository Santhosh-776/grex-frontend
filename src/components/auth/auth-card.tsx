"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

import { useAuth } from "@/hooks/use-auth";

interface AuthCardProps {
  initialMode: "login" | "signup";
}

export function AuthCard({ initialMode }: AuthCardProps) {
  const router = useRouter();
  const [mode, setMode] = useState<"login" | "signup">(initialMode);

  const { user, login, register, isLoggingIn, isRegistering } = useAuth();

  const searchParams = useSearchParams();
  const returnTo = searchParams?.get("returnTo") || "/dashboard";

  useEffect(() => {
    if (user) {
      router.replace(returnTo);
    }
  }, [user, router, returnTo]);

  // Field values
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [rememberMe, setRememberMe] = useState(false);

  const loading = isLoggingIn || isRegistering;

  // Validation states
  const [errors, setErrors] = useState<{
    firstName?: string;
    lastName?: string;
    email?: string;
    password?: string;
    submit?: string;
  }>({});
  const [touched, setTouched] = useState<{
    firstName?: boolean;
    lastName?: boolean;
    email?: boolean;
    password?: boolean;
  }>({});

  // Sync mode with route if the user navigates directly
  useEffect(() => {
    setMode(initialMode);
    setErrors({});
    setTouched({});
  }, [initialMode]);

  const validateField = (name: string, value: string, currentMode = mode) => {
    let error = "";
    if (currentMode === "signup") {
      if (name === "firstName") {
        if (!value.trim()) {
          error = "First name is required";
        } else if (value.trim().length < 2) {
          error = "First name must be at least 2 characters";
        }
      } else if (name === "lastName") {
        if (!value.trim()) {
          error = "Last name is required";
        } else if (value.trim().length < 2) {
          error = "Last name must be at least 2 characters";
        }
      }
    }

    if (name === "email") {
      if (!value.trim()) {
        error = "Email address is required";
      } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
        error = "Please enter a valid email (e.g. name@company.com)";
      }
    } else if (name === "password") {
      if (!value) {
        error = "Password is required";
      } else if (value.length < 8) {
        error = "Password must be at least 8 characters";
      }
    }

    setErrors((prev) => ({ ...prev, [name]: error }));
    return error;
  };

  const handleBlur = (name: string, value: string) => {
    setTouched((prev) => ({ ...prev, [name]: true }));
    validateField(name, value);
  };

  const handleChange = (name: string, value: string) => {
    if (name === "firstName") setFirstName(value);
    else if (name === "lastName") setLastName(value);
    else if (name === "email") setEmail(value);
    else if (name === "password") setPassword(value);

    if (touched[name as keyof typeof touched]) {
      validateField(name, value);
    }
  };

  const handleTabChange = (newMode: "login" | "signup") => {
    setMode(newMode);
    setErrors({});
    setTouched({});
    // Sync browser address bar URL smoothly without fully reloading/routing the page shell
    const newUrl = newMode === "login" ? "/login" : "/signup";
    window.history.pushState(null, "", newUrl);
  };

  const handleSubmit = async (e: React.SubmitEvent) => {
    e.preventDefault();
    setErrors((prev) => ({ ...prev, submit: undefined }));

    // Mark all relevant fields as touched
    const newTouched = mode === "signup"
      ? { firstName: true, lastName: true, email: true, password: true }
      : { email: true, password: true };
    setTouched(newTouched);

    // Validate fields
    const emailErr = validateField("email", email);
    const passwordErr = validateField("password", password);
    const fNameErr = mode === "signup" ? validateField("firstName", firstName) : "";
    const lNameErr = mode === "signup" ? validateField("lastName", lastName) : "";

    if (emailErr || passwordErr || fNameErr || lNameErr) {
      return;
    }

    try {
      if (mode === "signup") {
        await register({
          name: `${firstName.trim()} ${lastName.trim()}`,
          email: email.trim(),
          password,
        });

        // Backend register doesn't automatically login or set cookie by default in standard flows.
        // If it doesn't, we can automatically attempt login or redirect to login mode.
        // Let's attempt automatic login here:
        await login({ email: email.trim(), password });
        router.push(returnTo);
      } else {
        await login({ email: email.trim(), password, rememberMe });
        router.push(returnTo);
      }
    } catch (error: any) {
      const errorMsg = error.response?.data?.message || "Authentication failed. Please try again.";
      setErrors((prev) => ({ ...prev, submit: errorMsg }));
    }
  };

  return (
    <div className="w-full max-w-[420px] transition-all duration-300">
      {/* Welcome / Header Section */}
      <div className="mb-xl text-center lg:text-left min-h-[80px] flex flex-col justify-end">
        <h1 className="text-headline-lg-mobile md:text-headline-lg text-primary font-bold mb-xs transition-all duration-300">
          {mode === "login" ? "Welcome back" : "Create Account"}
        </h1>
        <p className="text-body-md text-on-surface-variant font-sans transition-all duration-300">
          {mode === "login"
            ? "Please enter your details to access your workspace."
            : "Please enter your details to set up your collaborative workspace."}
        </p>
      </div>

      {/* State-Driven Tabs */}
      <div className="flex border-b border-outline-variant mb-lg relative">
        <Button variant="unstyled" size="none"
          type="button"
          onClick={() => handleTabChange("login")}
          className={`flex-1 pb-sm font-sans text-label-md text-center cursor-pointer transition-colors duration-200 relative z-10 ${mode === "login" ? "text-primary font-semibold" : "text-on-surface-variant hover:text-primary"
            }`}
        >
          Sign In
        </Button>
        <Button variant="unstyled" size="none"
          type="button"
          onClick={() => handleTabChange("signup")}
          className={`flex-1 pb-sm font-sans text-label-md text-center cursor-pointer transition-colors duration-200 relative z-10 ${mode === "signup" ? "text-primary font-semibold" : "text-on-surface-variant hover:text-primary"
            }`}
        >
          Create Account
        </Button>
        {/* Sliding Indicator Bar */}
        <div
          className="absolute bottom-0 h-[2px] bg-primary transition-all duration-300 ease-in-out"
          style={{
            width: "50%",
            left: mode === "login" ? "0%" : "50%",
          }}
        />
      </div>

      {errors.submit && (
        <div className="mb-md p-3 rounded-lg bg-destructive/10 border border-destructive/20 text-destructive text-body-sm font-medium animate-in fade-in">
          {errors.submit}
        </div>
      )}

      {/* Main Authentication Form */}
      <form onSubmit={handleSubmit} className="space-y-md" noValidate>
        {/* First & Last Name row: accordions smoothly based on mode */}
        <div
          className={`grid grid-cols-2 gap-sm transition-all duration-300 ease-in-out overflow-hidden ${mode === "signup"
            ? "max-h-[120px] opacity-100 mb-md pointer-events-auto"
            : "max-h-0 opacity-0 mb-0 pointer-events-none"
            }`}
        >
          <div>
            <Label htmlFor="fname" className="block text-label-sm text-on-surface mb-xs">
              First Name
            </Label>
            <Input
              id="fname"
              type="text"
              placeholder="Jane"
              value={firstName}
              onChange={(e) => handleChange("firstName", e.target.value)}
              onBlur={(e) => handleBlur("firstName", e.target.value)}
              tabIndex={mode === "signup" ? 0 : -1}
              className={`w-full h-11 px-sm rounded-lg border bg-surface-container-lowest text-on-surface placeholder:text-outline focus-visible:ring-2 text-body-sm shadow-sm transition-all duration-200 ${touched.firstName && errors.firstName
                ? "border-destructive focus-visible:ring-destructive focus-visible:border-destructive"
                : "border-outline-variant focus-visible:ring-primary focus-visible:border-primary"
                }`}
            />
            {touched.firstName && errors.firstName && (
              <p className="text-body-sm text-destructive mt-1 text-left w-full block transition-all duration-200 animate-in fade-in slide-in-from-top-1">
                {errors.firstName}
              </p>
            )}
          </div>
          <div>
            <Label htmlFor="lname" className="block text-label-sm text-on-surface mb-xs">
              Last Name
            </Label>
            <Input
              id="lname"
              type="text"
              placeholder="Doe"
              value={lastName}
              onChange={(e) => handleChange("lastName", e.target.value)}
              onBlur={(e) => handleBlur("lastName", e.target.value)}
              tabIndex={mode === "signup" ? 0 : -1}
              className={`w-full h-11 px-sm rounded-lg border bg-surface-container-lowest text-on-surface placeholder:text-outline focus-visible:ring-2 text-body-sm shadow-sm transition-all duration-200 
                ${touched.lastName && errors.lastName
                  ? "border-destructive focus-visible:ring-destructive focus-visible:border-destructive"
                  : "border-outline-variant focus-visible:ring-primary focus-visible:border-primary"
                }`}
            />
            {touched.lastName && errors.lastName && (
              <p className="text-body-sm text-destructive mt-1 text-left w-full block transition-all duration-200 animate-in fade-in slide-in-from-top-1">
                {errors.lastName}
              </p>
            )}
          </div>
        </div>

        {/* Email Input */}
        <div>
          <Label htmlFor="email" className="block text-label-sm text-on-surface mb-xs">
            Work Email
          </Label>
          <Input
            id="email"
            type="email"
            placeholder="name@company.com"
            value={email}
            onChange={(e) => handleChange("email", e.target.value)}
            onBlur={(e) => handleBlur("email", e.target.value)}
            className={`w-full h-11 px-sm rounded-lg border bg-surface-container-lowest text-on-surface placeholder:text-outline focus-visible:ring-2 text-body-sm shadow-sm transition-all duration-200 
              ${touched.email && errors.email
                ? "border-destructive focus-visible:ring-destructive focus-visible:border-destructive"
                : "border-outline-variant focus-visible:ring-primary focus-visible:border-primary"
              }`}
          />
          {touched.email && errors.email && (
            <p className="text-body-sm text-destructive mt-1 text-left w-full block transition-all duration-200 animate-in fade-in slide-in-from-top-1">
              {errors.email}
            </p>
          )}
        </div>

        {/* Password Input */}
        <div>
          <div className="flex justify-between items-center mb-xs">
            <Label htmlFor="password" className="block text-label-sm text-on-surface">
              Password
            </Label>
            {mode === "login" && (
              <Link
                href="/forgot-password"
                className="text-label-sm text-secondary hover:text-primary transition-colors font-sans"
              >
                Forgot password?
              </Link>
            )}
          </div>
          <Input
            id="password"
            type="password"
            placeholder="••••••••"
            value={password}
            onChange={(e) => handleChange("password", e.target.value)}
            onBlur={(e) => handleBlur("password", e.target.value)}
            className={`w-full h-11 px-sm rounded-lg border bg-surface-container-lowest text-on-surface placeholder:text-outline focus-visible:ring-2 text-body-sm shadow-sm transition-all duration-200 
              ${touched.password && errors.password
                ? "border-destructive focus-visible:ring-destructive focus-visible:border-destructive"
                : "border-outline-variant focus-visible:ring-primary focus-visible:border-primary"
              }`}
          />
          {touched.password && errors.password ? (
            <p className="text-body-sm text-destructive mt-1 text-left w-full block transition-all duration-200 animate-in fade-in slide-in-from-top-1">
              {errors.password}
            </p>
          ) : (
            mode === "signup" && (
              <p className="font-sans text-outline mt-1 text-[11px]">Must be at least 8 characters.</p>
            )
          )}
        </div>

        {/* Remember me (login only) */}
        <div
          className={`transition-all duration-300 ease-in-out overflow-hidden ${mode === "login"
            ? "max-h-[40px] opacity-100 pt-xs pointer-events-auto"
            : "max-h-0 opacity-0 pointer-events-none"
            }`}
        >
          <div className="flex items-center gap-xs">
            <input
              id="remember"
              type="checkbox"
              checked={rememberMe}
              onChange={(e) => setRememberMe(e.target.checked)}
              className="w-4 h-4 rounded text-primary border-outline-variant focus:ring-primary bg-surface-container-lowest cursor-pointer"
            />
            <Label
              htmlFor="remember"
              className="text-body-sm text-on-surface-variant cursor-pointer select-none font-sans"
            >
              Remember for 30 days
            </Label>
          </div>
        </div>

        {/* Terms of Service (signup only) */}
        <div
          className={`transition-all duration-300 ease-in-out overflow-hidden ${mode === "signup"
            ? "max-h-[60px] opacity-100 pt-xs pointer-events-auto"
            : "max-h-0 opacity-0 pointer-events-none"
            }`}
        >
          <p className="font-sans text-on-surface-variant text-center text-[12px] leading-relaxed">
            By signing up, you agree to our{" "}
            <a
              className="text-secondary hover:text-primary underline decoration-outline-variant underline-offset-2"
              href="#"
            >
              Terms
            </a>{" "}
            and{" "}
            <a
              className="text-secondary hover:text-primary underline decoration-outline-variant underline-offset-2"
              href="#"
            >
              Privacy Policy
            </a>
            .
          </p>
        </div>

        {/* Main Action Button */}
        <Button
          type="submit"
          disabled={loading}
          className="w-full h-11 mt-sm transition-colors cursor-pointer"
        >
          {mode === "login"
            ? loading ? "Signing In..." : "Sign In"
            : loading ? "Creating..." : "Create Account"}
          {mode === "login" && !loading && (
            <span className="material-symbols-outlined text-[18px]">arrow_forward</span>
          )}
        </Button>
      </form>

      {/* Divider */}
      <div className="my-xl flex items-center">
        <div className="flex-grow border-t border-outline-variant"></div>
        <span className="mx-md font-sans text-body-sm text-on-surface-variant bg-surface px-2">
          Or continue with
        </span>
        <div className="flex-grow border-t border-outline-variant"></div>
      </div>

      {/* Social Logins */}
      <div className="space-y-sm">
        <Button
          variant="outline"
          onClick={() => window.location.replace("http://localhost:3001/api/v1/auth/google")}
          className="w-full h-11 flex items-center justify-center gap-sm border border-outline-variant rounded-lg bg-surface-container-lowest text-on-surface hover:bg-surface-container-low transition-colors shadow-sm cursor-pointer"
        >
          <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
            <path
              d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
              fill="#4285F4"
            />
            <path
              d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
              fill="#34A853"
            />
            <path
              d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
              fill="#FBBC05"
            />
            <path
              d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
              fill="#EA4335"
            />
          </svg>
          Google
        </Button>
        <Button
          variant="outline"
          onClick={() => window.location.replace("http://localhost:3001/api/v1/auth/github")}
          className="w-full h-11 flex items-center justify-center gap-sm border border-outline-variant rounded-lg bg-surface-container-lowest text-on-surface hover:bg-surface-container-low transition-colors shadow-sm cursor-pointer"
        >
          <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
            <path
              clipRule="evenodd"
              d="M12 2C6.477 2 2 6.477 2 12c0 4.42 2.865 8.166 6.839 9.489.5.092.682-.217.682-.482 0-.237-.008-.866-.013-1.7-2.782.604-3.369-1.34-3.369-1.34-.454-1.156-1.11-1.464-1.11-1.464-.908-.62.069-.608.069-.608 1.003.07 1.531 1.03 1.531 1.03.892 1.529 2.341 1.087 2.91.831.092-.646.35-1.086.636-1.336-2.22-.253-4.555-1.11-4.555-4.943 0-1.091.39-1.984 1.029-2.683-.103-.253-.446-1.27.098-2.647 0 0 .84-.269 2.75 1.025A9.564 9.564 0 0112 6.844c.85.004 1.705.114 2.504.336 1.909-1.294 2.747-1.025 2.747-1.025.546 1.377.203 2.394.1 2.647.64.699 1.028 1.592 1.028 2.683 0 3.842-2.339 4.687-4.566 4.935.359.309.678.919.678 1.852 0 1.336-.012 2.415-.012 2.743 0 .267.18.578.688.48C19.138 20.161 22 16.418 22 12c0-5.523-4.477-10-10-10z"
              fillRule="evenodd"
            />
          </svg>
          GitHub
        </Button>
      </div>
    </div>
  );
}
