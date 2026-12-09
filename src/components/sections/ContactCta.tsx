import { Container } from "@/components/layout/Section";
import { ButtonLink } from "@/components/ui/Button";
import { NetworkArt } from "@/components/ui/NetworkArt";
import { Reveal } from "@/components/ui/Reveal";

export function ContactCta({ id }: { id?: string }) {
  return (
    <section id={id} className="border-t border-line py-14 md:py-20">
      <Container>
        <Reveal>
          <div className="relative overflow-hidden rounded-lg border border-line bg-raised p-6 md:p-12">
            <NetworkArt className="absolute -right-20 bottom-0 h-48 w-[26rem] opacity-30 md:right-0 md:opacity-60" />
            <div className="relative max-w-xl">
              <h2 className="text-2xl font-semibold tracking-tight md:text-[2rem] md:leading-10">Interested in the work?</h2>
              <p className="mt-4 text-secondary">
                Questions, corrections and conversations about technology are welcome.
              </p>
              <div className="mt-8">
                <ButtonLink href="/contact">Get in touch</ButtonLink>
              </div>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
