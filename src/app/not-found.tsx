
import { Container } from "@/components/layout/Section";
import { ButtonLink } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <section aria-labelledby="not-found-title">
      <Container className="flex min-h-[70svh] flex-col items-start justify-center py-16">
        <p className="font-mono text-sm tracking-[0.2em] text-cyan">
          ERROR 404
        </p>

        <h1
          id="not-found-title"
          className="mt-4 max-w-2xl text-[2rem] font-semibold leading-tight tracking-tight md:text-5xl"
        >
          This page does not exist.
        </h1>

        <p className="mt-5 max-w-lg leading-7 text-secondary">
          The address may have changed, the page may have been removed,
          or the content has not been published yet.
        </p>

        <div className="mt-8 w-full sm:w-auto">
          <ButtonLink href="/">
            Back to home
          </ButtonLink>
        </div>
      </Container>
    </section>
  );
}
