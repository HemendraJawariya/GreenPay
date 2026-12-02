import Link from "next/link";

export default function ErrorPage({ statusCode }: { statusCode?: number }) {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center px-6 text-center">
      <div className="space-y-3">
        <h1 className="text-4xl font-bold">{statusCode ?? 500}</h1>
        <p className="text-muted-foreground">An unexpected error occurred.</p>
      </div>
      <Link href="/" className="mt-6 text-sm font-medium underline underline-offset-4">
        Go home
      </Link>
    </main>
  );
}
