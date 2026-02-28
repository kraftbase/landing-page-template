"use client";

import Link from "next/link";
import { useEffect } from "react";
import Container from "@/components/common/container";
import { Button } from "@/components/ui/button";

type Props = {
  error: Error & { digest?: string };
  reset: () => void;
};

export default function ErrorPage({ error, reset }: Props) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <Container className="min-h-screen flex items-center justify-center">
      <section>
        <header className="text-center space-y-4">
          <h2 className="font-display text-4xl font-bold tracking-tight">
            Something went wrong
          </h2>
          <p className="text-muted-foreground text-lg max-w-md mx-auto">
            An unexpected error occurred. You can try again or return to the
            home page.
          </p>
        </header>

        <div className="flex items-center justify-center gap-4 mt-8">
          <Button onClick={reset}>Try again</Button>
          <Button render={<Link href="/" />} variant="outline">
            Go home
          </Button>
        </div>
      </section>
    </Container>
  );
}
