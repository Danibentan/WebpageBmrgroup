import type { Metadata } from 'next';
import Link from 'next/link';

import { ProfessionalHeader } from '@/components/layout/ProfessionalHeader';
import { PartnerSignupForm } from './PartnerSignupForm';

export const metadata: Metadata = {
  title: 'Programa de Arquitectos · BMR Group',
  description: 'Sumá tu estudio al canal exclusivo de BMR Group para arquitectos: referí obras, acompañamos el proyecto y cobrá una comisión por cada obra concretada.'
};

const steps = [
  {
    number: '01',
    title: 'Registrate',
    text: 'Completá el alta con tus datos profesionales. Validamos la matrícula, la zona de trabajo y el perfil de tu estudio.'
  },
  {
    number: '02',
    title: 'Referí tu obra',
    text: 'Cuando tengas una obra con necesidad de aberturas, derivás el contacto y BMR acompaña la especificación técnica y comercial.'
  },
  {
    number: '03',
    title: 'Cobrá tu comisión',
    text: 'Si el proyecto se concreta con BMR, liquidamos la comisión acordada en la activación privada de tu cuenta partner.'
  }
];

export default function ArquitectosPage() {
  return (
    <>
      <ProfessionalHeader />
      <main className="bg-[#F4EEDE] text-[#14223D]">
        <section className="relative overflow-hidden px-6 py-16 md:py-24">
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(184,146,74,0.18),transparent_34%),radial-gradient(circle_at_bottom_left,rgba(181,101,29,0.14),transparent_38%)]" />
          <div className="relative mx-auto grid max-w-7xl gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.34em] text-[#B5651D]">PROGRAMA DE ARQUITECTOS</p>
              <h1 className="mt-5 max-w-[11ch] font-editorial text-5xl font-semibold leading-[0.95] text-[#14223D] md:text-7xl">
                Sumá tu estudio y ganá por cada obra que referís
              </h1>
              <p className="mt-6 max-w-2xl text-lg leading-8 text-[#6B6655] md:text-xl">
                Creamos un canal exclusivo para arquitectos y estudios que especifican aberturas premium. Vos acercás la obra, BMR acompaña con asesoramiento técnico, cotización y seguimiento comercial.
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <Link
                  href="#alta-partner"
                  className="inline-flex items-center justify-center rounded-full bg-[#14223D] px-7 py-3 text-sm font-bold uppercase tracking-[0.18em] text-[#F4EEDE] transition hover:bg-[#1d3158] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#B8924A]/40"
                >
                  Darme de alta
                </Link>
                <Link
                  href="#como-funciona"
                  className="inline-flex items-center justify-center rounded-full border border-[#B8924A] px-7 py-3 text-sm font-bold uppercase tracking-[0.18em] text-[#14223D] transition hover:bg-[#FFFDF8] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#B8924A]/30"
                >
                  Cómo funciona
                </Link>
              </div>
            </div>

            <aside className="rounded-[2rem] border border-[#E5DCC4] bg-[#FFFDF8]/90 p-7 shadow-[0_24px_70px_rgba(20,34,61,0.10)] md:p-9">
              <p className="text-xs font-bold uppercase tracking-[0.28em] text-[#B5651D]">Canal partner BMR</p>
              <h2 className="mt-4 font-editorial text-4xl font-semibold leading-none text-[#14223D] md:text-5xl">Beneficios para tu estudio</h2>
              <ul className="mt-7 space-y-4 text-[#6B6655]">
                <li className="flex gap-3"><span className="mt-2 h-2 w-2 rounded-full bg-[#B8924A]" aria-hidden="true" /> Atención comercial prioritaria para obras derivadas.</li>
                <li className="flex gap-3"><span className="mt-2 h-2 w-2 rounded-full bg-[#B8924A]" aria-hidden="true" /> Soporte técnico para especificar aberturas y resolver medidas.</li>
                <li className="flex gap-3"><span className="mt-2 h-2 w-2 rounded-full bg-[#B8924A]" aria-hidden="true" /> Seguimiento del proyecto desde la consulta hasta la concreción.</li>
                <li className="flex gap-3"><span className="mt-2 h-2 w-2 rounded-full bg-[#B8924A]" aria-hidden="true" /> Condiciones privadas de comisión al activar tu cuenta partner.</li>
              </ul>
            </aside>
          </div>
        </section>

        <section id="como-funciona" className="mx-auto max-w-7xl px-6 py-10 md:py-16">
          <div className="mb-8 max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-[0.3em] text-[#B5651D]">Cómo funciona</p>
            <h2 className="mt-3 font-editorial text-4xl font-semibold leading-none text-[#14223D] md:text-6xl">Tres pasos simples para empezar</h2>
          </div>

          <div className="grid gap-5 md:grid-cols-3">
            {steps.map((step) => (
              <article key={step.number} className="rounded-[1.6rem] border border-[#E5DCC4] bg-[#FFFDF8] p-6 shadow-[0_14px_34px_rgba(20,34,61,0.06)]">
                <p className="font-editorial text-6xl font-semibold italic leading-none text-[#B8924A]">{step.number}</p>
                <h3 className="mt-5 font-editorial text-3xl font-semibold text-[#14223D]">{step.title}</h3>
                <p className="mt-3 leading-7 text-[#6B6655]">{step.text}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="mx-auto grid max-w-7xl gap-8 px-6 py-10 md:py-16 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
          <div className="rounded-[2rem] bg-[#14223D] p-7 text-[#F4EEDE] shadow-[0_24px_70px_rgba(20,34,61,0.18)] md:p-9">
            <p className="text-xs font-bold uppercase tracking-[0.28em] text-[#B8924A]">Comisión por obra referida</p>
            <h2 className="mt-4 font-editorial text-4xl font-semibold leading-none md:text-5xl">Te pagamos por cada proyecto que derives y se concrete con BMR</h2>
            <p className="mt-5 leading-8 text-[#F4EEDE]/82">
              El porcentaje se acuerda en privado durante la activación del partner, según el tipo de obra y las condiciones comerciales del proyecto.
            </p>
          </div>

          <PartnerSignupForm />
        </section>
      </main>
    </>
  );
}
