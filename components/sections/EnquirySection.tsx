import { Reveal } from "@/components/animations/Reveal";
import { EnquiryForm } from "@/components/forms/EnquiryForm";

export function EnquirySection() {
  return (
    <section className="mx-auto max-w-xl px-6 py-24">
      <Reveal>
        <h2 className="mb-8 text-3xl font-extrabold md:text-4xl">Tell us what you need</h2>
        <EnquiryForm />
      </Reveal>
    </section>
  );
}
