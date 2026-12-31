import React, { useEffect, useRef, useState } from 'react';
import { CheckCircle2, ChevronDown, Copy, Mail, MessageCircle } from 'lucide-react';
import { siteContent } from '@/src/data/content';
import { cn } from '@/src/lib/utils';

type Channel = 'whatsapp' | 'email';
type Field = 'name' | 'business' | 'email' | 'website' | 'service' | 'timeline' | 'details';
type Values = Record<Field, string>;
type Errors = Partial<Record<Field, string>>;

const { email: ourEmail, whatsapp, messageHints, defaultHint, timelines } = siteContent.contact;
const services = siteContent.services.modules;
const NOT_SURE = 'Not sure yet';

const label = 'block font-bold mb-2';
const input =
  'w-full scroll-mt-40 bg-surface-light border border-overlay/15 rounded-2xl px-5 py-4 placeholder:text-neutral-400 focus:outline-none focus:border-foreground focus:ring-1 focus:ring-foreground transition-colors aria-invalid:border-red-400';
const primaryButton =
  'flex-1 bg-primary text-on-primary px-6 py-4 rounded-full font-bold text-lg flex items-center justify-center gap-3 hover:brightness-90 transition focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent';
const secondaryButton =
  'flex-1 border border-overlay/20 px-6 py-4 rounded-full font-bold text-lg flex items-center justify-center gap-3 hover:bg-overlay/5 transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent';

function validate(values: Values): Errors {
  const errors: Errors = {};
  if (!values.name.trim()) errors.name = 'Please enter your name.';
  if (values.email.trim() && !/^\S+@\S+\.\S+$/.test(values.email.trim())) {
    errors.email = 'This email looks incomplete. Check it, or leave it empty.';
  }
  if (!values.details.trim()) errors.details = 'Please tell us a little about what you need.';
  return errors;
}

function buildMessage(values: Values) {
  const service = services.find((s) => s.id === values.service)?.title ?? NOT_SURE;
  // Optional answers are left out of the message when they are empty.
  const lines = [
    ['Name', values.name],
    ['Business', values.business],
    ['Email', values.email],
    ['Website or social page', values.website],
    ['Service', service],
    ['When', values.timeline],
  ]
    .filter(([, value]) => value.trim())
    .map(([title, value]) => `${title}: ${value.trim()}`);
  return {
    subject: `Website enquiry: ${service}`,
    body: ['Hello Browsi,', '', ...lines, '', values.details.trim()].join('\n'),
  };
}

function buildLink(channel: Channel, { subject, body }: ReturnType<typeof buildMessage>) {
  return channel === 'whatsapp'
    ? `https://wa.me/${whatsapp}?text=${encodeURIComponent(body)}`
    : `mailto:${ourEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body.replace(/\r?\n/g, '\r\n'))}`;
}

function Optional() {
  return <span className="font-normal text-neutral-400"> (optional)</span>;
}

const ContactForm: React.FC<{ initialService?: string }> = ({ initialService = '' }) => {
  const [values, setValues] = useState<Values>({
    name: '',
    business: '',
    email: '',
    website: '',
    service: services.some((s) => s.id === initialService) ? initialService : '',
    timeline: '',
    details: '',
  });
  const [errors, setErrors] = useState<Errors>({});
  const [openedIn, setOpenedIn] = useState<Channel | null>(null);
  const [copyState, setCopyState] = useState<'idle' | 'copied' | 'failed'>('idle');
  const resultRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    if (!openedIn) return;
    resultRef.current?.focus({ preventScroll: true });
    resultRef.current?.scrollIntoView({ block: 'center' });
  }, [openedIn]);

  const message = buildMessage(values);

  const update = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const field = e.target.name as Field;
    setValues((current) => ({ ...current, [field]: e.target.value }));
    setErrors((current) => ({ ...current, [field]: undefined }));
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const found = validate(values);
    setErrors(found);
    const firstInvalid = Object.keys(found)[0];
    if (firstInvalid) {
      (e.currentTarget.elements.namedItem(firstInvalid) as HTMLElement).focus();
      return;
    }

    const submitter = (e.nativeEvent as SubmitEvent).submitter as HTMLButtonElement | null;
    const channel: Channel = whatsapp && submitter?.value !== 'email' ? 'whatsapp' : 'email';
    const link = buildLink(channel, message);
    if (channel === 'whatsapp') {
      window.open(link, '_blank', 'noopener');
    } else {
      window.location.href = link;
    }
    setCopyState('idle');
    setOpenedIn(channel);
  };

  const copyMessage = async () => {
    try {
      await navigator.clipboard.writeText(message.body);
      setCopyState('copied');
    } catch {
      setCopyState('failed');
    }
  };

  if (openedIn) {
    const app = openedIn === 'whatsapp' ? 'WhatsApp' : 'your email app';
    return (
      <div>
        <CheckCircle2 className="w-10 h-10 text-primary mb-6" />
        <h2 ref={resultRef} tabIndex={-1} className="text-3xl font-extrabold tracking-tight mb-3 focus:outline-none">
          One last step: press send in {app}
        </h2>
        <p className="text-lg text-neutral-400 leading-relaxed mb-8">
          Your message is written and waiting there. We only receive it after you press send.
        </p>
        <p className="whitespace-pre-wrap break-words bg-surface-light rounded-2xl p-5 text-neutral-300 max-h-72 overflow-y-auto mb-8">
          {message.body}
        </p>
        <p className="font-bold mb-4">Did nothing open?</p>
        <div className="flex flex-col sm:flex-row gap-4 mb-4">
          <a
            href={buildLink(openedIn, message)}
            {...(openedIn === 'whatsapp' && { target: '_blank', rel: 'noopener noreferrer' })}
            className={primaryButton}
          >
            Open {openedIn === 'whatsapp' ? 'WhatsApp' : 'email'} again
          </a>
          <button type="button" onClick={copyMessage} className={secondaryButton}>
            <Copy className="w-5 h-5" />
            {copyState === 'copied' ? 'Copied' : 'Copy message'}
          </button>
        </div>
        <p role="status" className="text-neutral-400 mb-6">
          {copyState === 'copied' && `Message copied. Paste it into an email to ${ourEmail}.`}
          {copyState === 'failed' && `We could not copy it. Select the text above and email it to ${ourEmail}.`}
        </p>
        <button type="button" onClick={() => setOpenedIn(null)} className="font-bold text-accent hover:underline">
          Change my message
        </button>
      </div>
    );
  }

  const errorProps = (field: Field) => ({
    'aria-invalid': Boolean(errors[field]),
    'aria-describedby': errors[field] ? `${field}-error` : undefined,
  });
  const errorText = (field: Field) =>
    errors[field] && (
      <p id={`${field}-error`} className="text-red-400 mt-2">
        {errors[field]}
      </p>
    );

  return (
    <form noValidate onSubmit={handleSubmit} className="space-y-8">
      <fieldset>
        <legend className="font-bold mb-3">What do you need help with?</legend>
        <div className="flex flex-wrap gap-3">
          {[...services, { id: '', title: NOT_SURE }].map((service) => (
            <label
              key={service.id}
              className={cn(
                'cursor-pointer rounded-full border px-5 py-3 text-sm font-bold transition-colors has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-accent',
                values.service === service.id
                  ? 'bg-primary border-primary text-on-primary'
                  : 'border-overlay/20 text-neutral-300 hover:bg-overlay/5',
              )}
            >
              <input
                type="radio"
                name="service"
                value={service.id}
                checked={values.service === service.id}
                onChange={update}
                className="sr-only"
              />
              {service.title}
            </label>
          ))}
        </div>
      </fieldset>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-8">
        <div>
          <label htmlFor="name" className={label}>Your name</label>
          <input id="name" name="name" autoComplete="name" maxLength={100} required value={values.name} onChange={update} className={input} {...errorProps('name')} />
          {errorText('name')}
        </div>
        <div>
          <label htmlFor="business" className={label}>Business name<Optional /></label>
          <input id="business" name="business" autoComplete="organization" maxLength={100} value={values.business} onChange={update} className={input} />
        </div>
        <div>
          <label htmlFor="email" className={label}>Email<Optional /></label>
          <input id="email" name="email" type="email" autoComplete="email" maxLength={200} value={values.email} onChange={update} className={input} {...errorProps('email')} />
          {errorText('email')}
        </div>
        <div>
          <label htmlFor="website" className={label}>Website or social page<Optional /></label>
          <input id="website" name="website" inputMode="url" autoCapitalize="none" maxLength={200} value={values.website} onChange={update} className={input} />
        </div>
      </div>

      <div>
        <label htmlFor="details" className={label}>Your message</label>
        <p id="details-hint" className="text-neutral-400 mb-3">{messageHints[values.service] ?? defaultHint}</p>
        <textarea
          id="details"
          name="details"
          rows={5}
          maxLength={1500}
          required
          value={values.details}
          onChange={update}
          className={cn(input, 'resize-y')}
          {...errorProps('details')}
          aria-describedby={errors.details ? 'details-hint details-error' : 'details-hint'}
        />
        {errorText('details')}
      </div>

      <div>
        <label htmlFor="timeline" className={label}>When do you need it?<Optional /></label>
        <div className="relative">
          <select id="timeline" name="timeline" value={values.timeline} onChange={update} className={cn(input, 'appearance-none pr-14')}>
            <option value="">No date in mind</option>
            {timelines.map((timeline) => (
              <option key={timeline}>{timeline}</option>
            ))}
          </select>
          <ChevronDown className="pointer-events-none absolute right-5 top-1/2 -translate-y-1/2 w-5 h-5 text-neutral-400" />
        </div>
      </div>

      <div>
        <div className="flex flex-col sm:flex-row gap-4">
          {whatsapp && (
            <button type="submit" value="whatsapp" className={primaryButton}>
              <MessageCircle className="w-5 h-5" />
              Send on WhatsApp
            </button>
          )}
          <button type="submit" value="email" className={whatsapp ? secondaryButton : primaryButton}>
            <Mail className="w-5 h-5" />
            Send by email
          </button>
        </div>
        <p className="text-neutral-400 mt-4">
          This opens your own {whatsapp ? 'WhatsApp or email' : 'email'} with the message filled in, so you can check it before you send. This website does not store what you type.
        </p>
      </div>
    </form>
  );
};

export default ContactForm;
