import { Container } from "@/components/layout/Section";
import { ButtonLink } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <Container className="flex min-h-[70svh] flex-col items-start justify-center py-16">
      <p className="font-mono text-cyan">404</p>
      <h1 className="mt-3 text-[2rem] font-semibold md:text-5xl">This page does not exist</h1>
      <p className="mt-4 text-secondary">The address may have changed, or it was never published.</p>
      <div className="mt-8 w-full sm:w-auto">
        <ButtonLink href="/">Back to home</ButtonLink>
      </div>
    </Container>
  );
}
