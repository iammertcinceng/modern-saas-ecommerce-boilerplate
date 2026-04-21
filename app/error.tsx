"use client";

import { useEffect } from "react";
import { AlertTriangle, Home, RefreshCw } from "lucide-react";
import { Button } from "@/app/components/ui/button";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    // Log to external observability service if needed
    console.error("Critical System Exception:", error);
  }, [error]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-background px-4">
      <div className="text-center max-w-2xl bg-card border border-border p-12 rounded-[2rem] shadow-2xl backdrop-blur-md">
        <div className="mb-8 flex justify-center">
          <div className="relative">
            <div className="w-24 h-24 bg-primary/10 rounded-2xl flex items-center justify-center">
              <AlertTriangle className="w-12 h-12 text-primary" />
            </div>
          </div>
        </div>

        <h1 className="text-4xl font-extrabold text-foreground mb-4 tracking-tight">
          System Exception Occurred
        </h1>
        <p className="text-muted-foreground mb-8 text-lg">
          We've encountered an unexpected issue. Our automated monitoring system has been notified and we're looking into it.
        </p>
        
        <div className="bg-muted/50 rounded-xl p-4 mb-8 text-left border border-border/50">
          <p className="text-xs font-mono text-muted-foreground uppercase tracking-widest mb-2">Error Diagnostic Code</p>
          <code className="text-sm font-mono text-primary break-all">
            {error.digest || "ERR_UNKNOWN_SYSTEM_CRASH"}
          </code>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button
            onClick={reset}
            className="rounded-full px-8 h-12 text-base gap-2"
          >
            <RefreshCw className="w-4 h-4" />
            Retry System
          </Button>
          <Button
            onClick={() => (window.location.href = "/")}
            variant="outline"
            className="rounded-full px-8 h-12 text-base gap-2"
          >
            <Home className="w-4 h-4" />
            Back to Dashboard
          </Button>
        </div>

        <div className="mt-12 pt-8 border-t border-border">
          <p className="text-sm text-muted-foreground">
            Still having trouble? Check our{" "}
            <a href="/status" className="text-primary hover:underline font-medium">
              System Status
            </a>{" "}
            or contact{" "}
            <a href="mailto:mertcin0@outlook.com" className="text-primary hover:underline font-medium">
              Engineering Support
            </a>
          </p>
        </div>
      </div>
    </div>
  );
}
