"use client";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <html lang="en">
      <body>
        <main className="flex min-h-screen items-center justify-center px-6 text-center">
          <div className="space-y-4">
            <h1 className="text-3xl font-bold">Something went wrong</h1>
            <p className="text-muted-foreground max-w-md text-sm">
              {error.message || "An unexpected error occurred."}
            </p>
            <button
              type="button"
              onClick={() => reset()}
              className="bg-primary text-primary-foreground hover:bg-primary/90 inline-flex h-10 items-center justify-center rounded-md px-4 text-sm font-medium transition-colors"
            >
              Try again
            </button>
          </div>
        </main>
      </body>
    </html>
  );
}
