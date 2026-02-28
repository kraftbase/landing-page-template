import Link from "next/link";
import Container from "@/components/common/container";
import { Button } from "@/components/ui/button";

export default function NotFoundPage() {
  return (
    <Container className="min-h-screen flex items-center justify-center">
      <section>
        <header className="text-center space-y-4">
          <h2 className="font-display text-4xl font-bold tracking-tight">
            404 — Page not found
          </h2>
          <p className="text-muted-foreground text-lg max-w-md mx-auto">
            The page you are looking for does not exist or has been moved.
          </p>
        </header>

        <div className="flex items-center justify-center mt-8">
          <Button render={<Link href="/" />}>Go home</Button>
        </div>
      </section>
    </Container>
  );
}
