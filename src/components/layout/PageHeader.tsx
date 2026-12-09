
import { Container } from "@/components/layout/Section";
import { NetworkArt } from "@/components/ui/NetworkArt";

type PageHeaderProps = {
  eyebrow: string;
  title: string;
  intro: string;
};

export function PageHeader({
  eyebrow,
  title,
  intro,
}: PageHeaderProps) {
  return (
    <header className="relative overflow-hidden">
      <div
        aria-hidden="true"
        className="blueprint absolute inset-0"
      />

      <NetworkArt
        className="absolute -right-16 top-2 h-56 w-[28rem] opacity-40 md:right-8 md:opacity-70"
      />

      <Container className="relative pb-14 pt-16 md:pb-20 md:pt-24">
        <p className="font-mono text-sm text-cyan">
          {eyebrow}
        </p>

        <h1 className="mt-4 max-w-3xl text-[2rem] font-semibold leading-10 tracking-tight md:text-5xl md:leading-[3.5rem]">
          {title}
        </h1>

        <p className="mt-5 max-w-2xl text-lg leading-7 text-secondary">
          {intro}
        </p>
      </Container>
    </header>
  );
}
