import {PaperAirplaneIcon} from '@heroicons/react/outline';
import {FC, memo, useCallback, useMemo, useState} from 'react';

interface FormData {
  name: string;
  email: string;
  message: string;
}

const ContactForm: FC<{recipient: string}> = memo(({recipient}) => {
  const defaultData = useMemo(
    () => ({
      name: '',
      email: '',
      message: '',
    }),
    [],
  );

  const [data, setData] = useState<FormData>(defaultData);

  const onChange = useCallback(
    <T extends HTMLInputElement | HTMLTextAreaElement>(event: React.ChangeEvent<T>): void => {
      const {name, value} = event.target;

      const fieldData: Partial<FormData> = {[name]: value};

      setData({...data, ...fieldData});
    },
    [data],
  );

  // No backend: hand the message to the visitor's own mail app, already filled in.
  const handleSendMessage = useCallback(
    (event: React.FormEvent<HTMLFormElement>) => {
      event.preventDefault();
      const subject = encodeURIComponent(`Hello from ${data.name}`);
      const body = encodeURIComponent(`${data.message}\n\n— ${data.name} (${data.email})`);
      window.location.href = `mailto:${recipient}?subject=${subject}&body=${body}`;
    },
    [data, recipient],
  );

  const inputClasses =
    'w-full rounded-xl border border-white/10 bg-white/[0.04] px-4 py-3 text-sm text-slate-100 placeholder:text-slate-500 transition focus:border-orange-400/60 focus:bg-white/[0.06] focus:outline-none focus:ring-2 focus:ring-orange-400/20';

  return (
    <form className="flex flex-col gap-y-4" method="POST" onSubmit={handleSendMessage}>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <label className="flex flex-col gap-y-2">
          <span className="text-xs font-medium text-slate-400">Name</span>
          <input
            autoComplete="name"
            className={inputClasses}
            name="name"
            onChange={onChange}
            placeholder="Your name"
            required
            type="text"
          />
        </label>
        <label className="flex flex-col gap-y-2">
          <span className="text-xs font-medium text-slate-400">Email</span>
          <input
            autoComplete="email"
            className={inputClasses}
            name="email"
            onChange={onChange}
            placeholder="you@example.com"
            required
            type="email"
          />
        </label>
      </div>
      <label className="flex flex-col gap-y-2">
        <span className="text-xs font-medium text-slate-400">Message</span>
        <textarea
          className={`${inputClasses} resize-none`}
          maxLength={1000}
          name="message"
          onChange={onChange}
          placeholder="What would you like to talk about?"
          required
          rows={5}
        />
      </label>
      <button
        aria-label="Submit contact form"
        className="bg-accent-gradient group mt-2 inline-flex w-max items-center gap-x-2 rounded-full px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-orange-500/25 transition duration-300 hover:shadow-orange-500/40 hover:brightness-110 focus:outline-none focus-visible:ring-2 focus-visible:ring-orange-400 focus-visible:ring-offset-2 focus-visible:ring-offset-ink-900"
        type="submit">
        Send Message
        <PaperAirplaneIcon className="h-4 w-4 rotate-45 transition-transform group-hover:translate-x-0.5" />
      </button>
    </form>
  );
});

ContactForm.displayName = 'ContactForm';
export default ContactForm;
