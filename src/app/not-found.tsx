import Link from "next/link";

export default function NotFound() {
  return (
    <div className="flex min-h-screen w-full flex-col items-center justify-center space-y-6 px-6 text-center">
      <div className="space-y-2">
        <h1 className="text-primary text-7xl font-bold">404</h1>
        <h2 className="text-2xl font-semibold">Page Not Found</h2>
        <p className="text-muted-foreground max-w-md text-sm">
          Sorry, the page you&apos;re looking for is unavailable or has been moved.
        </p>
      </div>

      <Link
        href="/"
        className="bg-primary text-primary-foreground hover:bg-primary/90 inline-flex h-10 items-center justify-center rounded-md px-4 text-sm font-medium transition-colors"
      >
        Back to Homepage
      </Link>
    </div>
  );
}
