"use client";

import {
  useState,
  useRef,
  useId,
  type ReactNode,
  type FormEvent,
} from "react";

import {
  FiX,
  FiEye,
  FiEyeOff,
  FiArrowRight,
  FiArrowLeft,
} from "react-icons/fi";

import { toast, Toaster } from "sonner";

// Demo Data
const accessData = {
  secretCode: "DEMO2026",
};

// Component Props
type AccessGateProps = {
  children: ReactNode;
  url: string;
  title?: string;
  download?: boolean;
};

// Reusable Styles
const inputClass =
  "h-10 w-full rounded-md border border-border bg-background px-3 text-sm outline-none transition-colors placeholder:text-muted-foreground focus:border-primary focus:ring-2 focus:ring-primary/10";

const labelClass =
  "block space-y-1.5 text-sm font-medium";

const buttonClass =
  "inline-flex h-10 w-full cursor-pointer items-center justify-center gap-2 rounded-md bg-primary px-4 text-sm font-medium text-primary-foreground transition-all hover:opacity-90 active:scale-[0.98]";

export default function AccessGate({
  children,
  url,
  title = "Protected resource",
  download = false,
}: AccessGateProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const inputId = useId();
  const toasterId = useId();

  const [mode, setMode] = useState<"code" | "request">("code");
  const [code, setCode] = useState("");
  const [showCode, setShowCode] = useState(false);

  // Open Dialog
  const openModal = () => {
    if (!dialogRef.current?.open) {
      dialogRef.current?.showModal();
    }
  };

  // Close Dialog
  const closeModal = () => {
    dialogRef.current?.close();
  };

  // Reset Dialog
  const resetModal = () => {
    setMode("code");
    setCode("");
    setShowCode(false);
  };

  // Change Form
  const changeMode = (value: "code" | "request") => {
    setMode(value);
    setShowCode(false);
  };

  // Verify Access Code
  const handleVerify = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    // Invalid Code
    if (code.trim() !== accessData.secretCode) {
      toast.error("Invalid access code", {
        toasterId,
        description: "Please check your code and try again.",
      });

      return;
    }

    // Resource Unavailable
    if (!url.trim()) {
      toast.warning("Resource unavailable", {
        toasterId,
        description: "This resource is not available yet.",
      });

      return;
    }

    closeModal();

    // Download CV
    if (download) {
      const link = document.createElement("a");

      link.href = url;
      link.download = "Mohammad-Ridwan-CV.pdf";

      document.body.appendChild(link);
      link.click();
      link.remove();

      toast.success("Download started", {
        toasterId: "global",
        description: "Your access code has been verified.",
      });

      return;
    }

    // Open Project
    window.open(url, "_blank", "noopener,noreferrer");

    toast.success("Access granted", {
      toasterId: "global",
      description: "Your access code has been verified.",
    });
  };

  // Request Access
  const handleRequest = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const form = e.currentTarget;
    const formData = new FormData(form);

    try {
      const request = {
        id: crypto.randomUUID(),
        name: formData.get("name"),
        email: formData.get("email"),
        company: formData.get("company"),
        reason: formData.get("reason"),
        resource: title,
        url,
        status: "PENDING",
        createdAt: new Date().toISOString(),
      };

      const requests = JSON.parse(
        localStorage.getItem("accessRequests") || "[]",
      );

      localStorage.setItem(
        "accessRequests",
        JSON.stringify([...requests, request]),
      );

      form.reset();
      closeModal();

 toast.success("Request submitted", {
  toasterId: "global",
  description: "Your request is pending review.",
});



    } catch {
      toast.error("Request failed", {
        toasterId,
        description: "Something went wrong. Please try again.",
      });
    }
  };

  return (
    <>
      {/* Trigger */}
      <span className="contents" onClick={openModal}>
        {children}
      </span>

      {/* Dialog */}
      <dialog
        ref={dialogRef}
        onClose={resetModal}
        aria-label="Resource access"
        onClick={(e) => {
          if (e.target === e.currentTarget) {
            closeModal();
          }
        }}
        className="
          fixed inset-0 m-auto
          w-[calc(100%-2rem)]
          max-w-[380px]
          max-h-[90dvh]
          overflow-y-auto
          rounded-lg
          border border-border
          bg-background
          p-0
          text-foreground
          shadow-xl
          backdrop:bg-black/50
          backdrop:backdrop-blur-[2px]
          open:animate-in
          open:fade-in-0
          open:zoom-in-95
          duration-200
        "
      >
        {/* Dialog Toast */}
        <Toaster
          id={toasterId}
          position="top-center"
          richColors
          closeButton
          duration={3500}
        />

        <div className="relative space-y-5 p-5 sm:p-6">

          {/* Close Button */}
          <button
            type="button"
            onClick={closeModal}
            aria-label="Close dialog"
            className="absolute right-4 top-4 flex size-7 cursor-pointer items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-hover hover:text-foreground"
          >
            <FiX size={17} />
          </button>

          {/* Header */}
          <div className="space-y-2 pr-5">
            <h2 className="text-lg font-semibold tracking-tight">
              {mode === "code"
                ? "Access required"
                : "Request access"}
            </h2>

            <p className="text-xs font-medium text-foreground">
              {title}
            </p>

            <p className="text-xs leading-relaxed text-muted-foreground">
              {mode === "code"
                ? "Enter your access code to continue."
                : "Fill in your details to request an access code."}
            </p>
          </div>

          <div className="border-t border-border" />

          {/* Access Code Form */}
          {mode === "code" ? (
            <form
              onSubmit={handleVerify}
              className="space-y-4"
            >
              <div className="space-y-1.5">
                <label
                  htmlFor={inputId}
                  className="text-sm font-medium"
                >
                  Access code
                </label>

                <div className="relative">
                  <input
                    id={inputId}
                    type={showCode ? "text" : "password"}
                    value={code}
                    onChange={(e) => setCode(e.target.value)}
                    placeholder="Enter access code"
                    className={`${inputClass} pr-10`}
                    autoComplete="off"
                    required
                  />

                  <button
                    type="button"
                    onClick={() => setShowCode(!showCode)}
                    aria-label={
                      showCode ? "Hide code" : "Show code"
                    }
                    className="absolute inset-y-0 right-0 flex w-10 cursor-pointer items-center justify-center text-muted-foreground transition-colors hover:text-foreground"
                  >
                    {showCode ? (
                      <FiEyeOff size={16} />
                    ) : (
                      <FiEye size={16} />
                    )}
                  </button>
                </div>
              </div>

              {/* Continue Button */}
              <button
                type="submit"
                className={buttonClass}
              >
                Continue
                <FiArrowRight size={16} />
              </button>

              {/* Request Access Link */}
              <p className="text-center text-xs text-muted-foreground">
                Don&apos;t have a code?{" "}

                <button
                  type="button"
                  onClick={() => changeMode("request")}
                  className="cursor-pointer font-medium text-primary underline-offset-4 hover:underline"
                >
                  Request access
                </button>
              </p>
            </form>
          ) : (
            /* Request Access Form */
            <form
              onSubmit={handleRequest}
              className="space-y-3.5"
            >
              {/* Full Name */}
              <label className={labelClass}>
                <span>Full name</span>

                <input
                  name="name"
                  placeholder="Your name"
                  autoComplete="name"
                  className={inputClass}
                  required
                />
              </label>

              {/* Email Address */}
              <label className={labelClass}>
                <span>Email address</span>

                <input
                  name="email"
                  type="email"
                  placeholder="you@example.com"
                  autoComplete="email"
                  className={inputClass}
                  required
                />
              </label>

              {/* Company */}
              <label className={labelClass}>
                <span>
                  Company{" "}
                  <span className="text-xs font-normal text-muted-foreground">
                    (optional)
                  </span>
                </span>

                <input
                  name="company"
                  placeholder="Company name"
                  autoComplete="organization"
                  className={inputClass}
                />
              </label>

              {/* Reason */}
              <label className={labelClass}>
                <span>Reason for access</span>

                <textarea
                  name="reason"
                  rows={3}
                  placeholder="Why do you need access?"
                  className={`${inputClass} h-auto resize-none py-2.5`}
                  required
                />
              </label>

              {/* Submit Request */}
              <button
                type="submit"
                className={buttonClass}
              >
                Submit request
                <FiArrowRight size={16} />
              </button>

              {/* Back Button */}
              <button
                type="button"
                onClick={() => changeMode("code")}
                className="flex w-full cursor-pointer items-center justify-center gap-1.5 text-xs text-muted-foreground transition-colors hover:text-foreground"
              >
                <FiArrowLeft size={14} />
                Back to access code
              </button>
            </form>
          )}

        </div>
      </dialog>
    </>
  );
}