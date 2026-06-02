'use client';

import { useMemo, useState } from 'react';

type PartnerFormValues = {
  nombreApellido: string;
  matricula: string;
  estudio: string;
  zona: string;
  email: string;
  telefono: string;
  consentimiento: boolean;
  website: string;
};

type PartnerFormErrors = Partial<Record<keyof Omit<PartnerFormValues, 'website'>, string>>;

type SubmitState = 'idle' | 'loading' | 'success' | 'error';

const initialValues: PartnerFormValues = {
  nombreApellido: '',
  matricula: '',
  estudio: '',
  zona: '',
  email: '',
  telefono: '',
  consentimiento: false,
  website: ''
};

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validate(values: PartnerFormValues): PartnerFormErrors {
  const errors: PartnerFormErrors = {};

  if (!values.nombreApellido.trim()) {
    errors.nombreApellido = 'Ingresá tu nombre y apellido.';
  }

  if (!values.matricula.trim()) {
    errors.matricula = 'Ingresá tu matrícula profesional.';
  }

  if (!values.zona.trim()) {
    errors.zona = 'Indicá tu localidad o zona de trabajo.';
  }

  if (!values.email.trim()) {
    errors.email = 'Ingresá tu email.';
  } else if (!emailPattern.test(values.email.trim())) {
    errors.email = 'Ingresá un email válido.';
  }

  if (!values.telefono.trim()) {
    errors.telefono = 'Ingresá tu teléfono o WhatsApp.';
  }

  if (!values.consentimiento) {
    errors.consentimiento = 'Necesitamos tu consentimiento para contactarte.';
  }

  return errors;
}

const fieldClass = (hasError: boolean) =>
  `mt-2 w-full rounded-2xl border bg-[#FFFDF8] px-4 py-3 text-[#14223D] shadow-[0_12px_28px_rgba(20,34,61,0.05)] outline-none transition placeholder:text-[#6B6655]/60 focus:border-[#B8924A] focus:ring-4 focus:ring-[#B8924A]/15 ${
    hasError ? 'border-red-400' : 'border-[#E5DCC4]'
  }`;

export function PartnerSignupForm() {
  const [values, setValues] = useState<PartnerFormValues>(initialValues);
  const [touched, setTouched] = useState<Partial<Record<keyof PartnerFormValues, boolean>>>({});
  const [submitState, setSubmitState] = useState<SubmitState>('idle');
  const [submitError, setSubmitError] = useState('');

  const errors = useMemo(() => validate(values), [values]);
  const isValid = Object.keys(errors).length === 0 && values.website.trim().length === 0;
  const isLoading = submitState === 'loading';

  const updateValue = <Field extends keyof PartnerFormValues>(field: Field, value: PartnerFormValues[Field]) => {
    setValues((current) => ({ ...current, [field]: value }));
    if (submitState === 'success' || submitState === 'error') {
      setSubmitState('idle');
      setSubmitError('');
    }
  };

  const markTouched = (field: keyof PartnerFormValues) => {
    setTouched((current) => ({ ...current, [field]: true }));
  };

  const errorFor = (field: keyof PartnerFormErrors) => (touched[field] ? errors[field] : undefined);

  const handleSubmit = async () => {
    setTouched({
      nombreApellido: true,
      matricula: true,
      estudio: true,
      zona: true,
      email: true,
      telefono: true,
      consentimiento: true
    });

    const currentErrors = validate(values);
    if (Object.keys(currentErrors).length > 0 || values.website.trim()) {
      return;
    }

    setSubmitState('loading');
    setSubmitError('');

    try {
      const response = await fetch('/api/partners', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(values)
      });

      if (!response.ok) {
        const data = (await response.json().catch(() => null)) as { error?: string } | null;
        throw new Error(data?.error || 'No pudimos enviar tu solicitud.');
      }

      setSubmitState('success');
      setValues(initialValues);
      setTouched({});
    } catch (error) {
      setSubmitState('error');
      setSubmitError(error instanceof Error ? error.message : 'No pudimos enviar tu solicitud.');
    }
  };

  return (
    <section id="alta-partner" className="rounded-[2rem] border border-[#E5DCC4] bg-[#FFFDF8] p-6 shadow-[0_24px_60px_rgba(20,34,61,0.08)] md:p-8">
      <div className="mb-8">
        <p className="text-xs font-semibold uppercase tracking-[0.28em] text-[#B5651D]">Alta de partner</p>
        <h2 className="mt-3 font-editorial text-4xl font-semibold leading-none text-[#14223D] md:text-5xl">Registrá tu estudio</h2>
        <p className="mt-4 text-sm leading-6 text-[#6B6655]">
          Dejanos tus datos profesionales y un asesor de BMR te contacta para validar la cuenta, explicar las condiciones y activar el canal.
        </p>
      </div>

      <div className="grid gap-5" aria-live="polite">
        <input
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={values.website}
          onChange={(event) => updateValue('website', event.target.value)}
          className="hidden"
          aria-hidden="true"
          aria-label="No completar"
        />

        <label className="block text-sm font-semibold text-[#14223D]" htmlFor="partner-nombre">
          Nombre y apellido *
          <input
            id="partner-nombre"
            type="text"
            autoComplete="name"
            value={values.nombreApellido}
            onBlur={() => markTouched('nombreApellido')}
            onChange={(event) => updateValue('nombreApellido', event.target.value)}
            className={fieldClass(Boolean(errorFor('nombreApellido')))}
            aria-invalid={Boolean(errorFor('nombreApellido'))}
            aria-describedby={errorFor('nombreApellido') ? 'partner-nombre-error' : undefined}
            placeholder="Ej. Ana Martínez"
          />
        </label>
        {errorFor('nombreApellido') ? <p id="partner-nombre-error" className="-mt-3 text-sm text-red-600">{errorFor('nombreApellido')}</p> : null}

        <label className="block text-sm font-semibold text-[#14223D]" htmlFor="partner-matricula">
          Matrícula profesional *
          <input
            id="partner-matricula"
            type="text"
            value={values.matricula}
            onBlur={() => markTouched('matricula')}
            onChange={(event) => updateValue('matricula', event.target.value)}
            className={fieldClass(Boolean(errorFor('matricula')))}
            aria-invalid={Boolean(errorFor('matricula'))}
            aria-describedby={errorFor('matricula') ? 'partner-matricula-error' : undefined}
            placeholder="Ej. CPAU / CAPBA / matrícula local"
          />
        </label>
        {errorFor('matricula') ? <p id="partner-matricula-error" className="-mt-3 text-sm text-red-600">{errorFor('matricula')}</p> : null}

        <label className="block text-sm font-semibold text-[#14223D]" htmlFor="partner-estudio">
          Estudio / empresa <span className="font-normal text-[#6B6655]">(opcional)</span>
          <input
            id="partner-estudio"
            type="text"
            autoComplete="organization"
            value={values.estudio}
            onBlur={() => markTouched('estudio')}
            onChange={(event) => updateValue('estudio', event.target.value)}
            className={fieldClass(false)}
            placeholder="Nombre del estudio"
          />
        </label>

        <label className="block text-sm font-semibold text-[#14223D]" htmlFor="partner-zona">
          Localidad / zona *
          <input
            id="partner-zona"
            type="text"
            autoComplete="address-level2"
            value={values.zona}
            onBlur={() => markTouched('zona')}
            onChange={(event) => updateValue('zona', event.target.value)}
            className={fieldClass(Boolean(errorFor('zona')))}
            aria-invalid={Boolean(errorFor('zona'))}
            aria-describedby={errorFor('zona') ? 'partner-zona-error' : undefined}
            placeholder="Ej. CABA, Zona Norte, La Plata"
          />
        </label>
        {errorFor('zona') ? <p id="partner-zona-error" className="-mt-3 text-sm text-red-600">{errorFor('zona')}</p> : null}

        <div className="grid gap-5 md:grid-cols-2">
          <div>
            <label className="block text-sm font-semibold text-[#14223D]" htmlFor="partner-email">
              Email *
              <input
                id="partner-email"
                type="email"
                autoComplete="email"
                value={values.email}
                onBlur={() => markTouched('email')}
                onChange={(event) => updateValue('email', event.target.value)}
                className={fieldClass(Boolean(errorFor('email')))}
                aria-invalid={Boolean(errorFor('email'))}
                aria-describedby={errorFor('email') ? 'partner-email-error' : undefined}
                placeholder="nombre@estudio.com"
              />
            </label>
            {errorFor('email') ? <p id="partner-email-error" className="mt-2 text-sm text-red-600">{errorFor('email')}</p> : null}
          </div>

          <div>
            <label className="block text-sm font-semibold text-[#14223D]" htmlFor="partner-telefono">
              Teléfono / WhatsApp *
              <input
                id="partner-telefono"
                type="tel"
                autoComplete="tel"
                value={values.telefono}
                onBlur={() => markTouched('telefono')}
                onChange={(event) => updateValue('telefono', event.target.value)}
                className={fieldClass(Boolean(errorFor('telefono')))}
                aria-invalid={Boolean(errorFor('telefono'))}
                aria-describedby={errorFor('telefono') ? 'partner-telefono-error' : undefined}
                placeholder="+54 9 11 0000-0000"
              />
            </label>
            {errorFor('telefono') ? <p id="partner-telefono-error" className="mt-2 text-sm text-red-600">{errorFor('telefono')}</p> : null}
          </div>
        </div>

        <div className="rounded-2xl border border-[#E5DCC4] bg-[#F4EEDE] p-4">
          <label className="flex items-start gap-3 text-sm leading-6 text-[#14223D]" htmlFor="partner-consentimiento">
            <input
              id="partner-consentimiento"
              type="checkbox"
              checked={values.consentimiento}
              onBlur={() => markTouched('consentimiento')}
              onChange={(event) => updateValue('consentimiento', event.target.checked)}
              className="mt-1 h-4 w-4 rounded border-[#B8924A] text-[#14223D] focus:ring-[#B8924A]"
              aria-invalid={Boolean(errorFor('consentimiento'))}
              aria-describedby={errorFor('consentimiento') ? 'partner-consentimiento-error' : undefined}
            />
            <span>Acepto que BMR Group me contacte para activar mi cuenta de partner y coordinar las condiciones del programa.</span>
          </label>
          {errorFor('consentimiento') ? <p id="partner-consentimiento-error" className="mt-2 text-sm text-red-600">{errorFor('consentimiento')}</p> : null}
        </div>

        <button
          type="button"
          onClick={handleSubmit}
          disabled={!isValid || isLoading}
          className="inline-flex w-full items-center justify-center rounded-full bg-[#14223D] px-7 py-4 text-sm font-bold uppercase tracking-[0.18em] text-[#F4EEDE] transition hover:bg-[#1d3158] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#B8924A]/40 disabled:cursor-not-allowed disabled:opacity-50 md:w-auto"
        >
          {isLoading ? 'Enviando solicitud...' : 'Solicitar alta'}
        </button>

        {submitState === 'success' ? (
          <p className="rounded-2xl bg-emerald-50 px-4 py-3 text-sm font-semibold text-emerald-800">
            ¡Listo! Un asesor de BMR te contacta para activar tu cuenta de partner.
          </p>
        ) : null}
        {submitState === 'error' ? <p className="rounded-2xl bg-red-50 px-4 py-3 text-sm font-semibold text-red-700">{submitError}</p> : null}
      </div>
    </section>
  );
}
