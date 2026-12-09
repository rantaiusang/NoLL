
import { Container } from "@/components/layout/Section";
import { ButtonLink } from "@/components/ui/Button";
import { NetworkArt } from "@/components/ui/NetworkArt";
import { Reveal } from "@/components/ui/Reveal";

export function ContactCta({ id }: { id?: string }) {
  return (
    <section
      id={id}
      className="border-t border-line py-14 md:py-20"
    >
      <Container>
        <Reveal>
          <div className="relative overflow-hidden rounded-lg border border-line bg-raised p-6 md:p-12">
            <NetworkArt
              className="absolute -right-20 bottom-0 h-48 w-[26rem] opacity-30 md:right-0 md:opacity-60"
            />

            <div className="relative max-w-xl">
              <p className="font-mono text-xs uppercase tracking-[0.18em] text-cyan">
                Start a conversation
              </p>

              <h2 className="mt-4 text-2xl font-semibold tracking-tight md:text-[2rem] md:leading-10">
                Have a project or an idea worth exploring?
              </h2>

              <p className="mt-4 text-secondary">
                Whether you need a website, a digital platform or want to
                discuss emerging technology, NoL welcomes thoughtful
                conversations and potential collaborations.
              </p>

              <div className="mt-8">
                <ButtonLink href="/contact">
                  Contact NoL
                </ButtonLink>
              </div>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
