import { Mail, Phone, MapPin } from 'lucide-react';
import emailjs from '@emailjs/browser';
import { useRef, useState } from 'react';
import { useLanguage } from '../context/LanguageContext';

type SendStatus = 'idle' | 'sending' | 'success' | 'error';

const Contact = () => {
  const formRef = useRef<HTMLFormElement | null>(null);
  const [status, setStatus] = useState<SendStatus>('idle');
  const { t } = useLanguage();

  const sendEmail = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = formRef.current;
    if (!form || status === 'sending') return;

    // Honeypot: real users never see this field; bots tend to fill it in.
    const honeypot = form.querySelector<HTMLInputElement>('input[name="website"]');
    if (honeypot?.value) {
      form.reset();
      setStatus('success');
      return;
    }

    // Agregar timestamp automáticamente al campo hidden "time"
    const timeInput = form.querySelector<HTMLInputElement>('input[name="time"]');
    if (timeInput) timeInput.value = new Date().toLocaleString();

    setStatus('sending');
    try {
      await emailjs.sendForm('service_xc9ycdz', 'template_4xnrtut', form, '5eFWMauzBYWcn7_6e');
      form.reset();
      setStatus('success');
    } catch (error) {
      console.error(error);
      setStatus('error');
    }
  };

  return (
    <section id="contact" className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl font-bold text-center mb-12">{t.contact.title}</h2>
        <div className="max-w-4xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div>
              <h3 className="text-xl font-semibold mb-4">{t.contact.infoTitle}</h3>
              <div className="space-y-4">
                <div className="flex items-center">
                  <Mail className="w-5 h-5 text-TealText mr-3" aria-hidden="true" />
                  <a href="mailto:lucasgut3001@gmail.com" className="text-gray-600 hover:text-gray-900">
                    lucasgut3001@gmail.com
                  </a>
                </div>
                <div className="flex items-center">
                  <Phone className="w-5 h-5 text-TealText mr-3" aria-hidden="true" />
                  <a href="tel:+5493541575357" className="text-gray-600 hover:text-gray-900">
                    +54 9 (3541) 57-5357
                  </a>
                </div>
                <div className="flex items-center">
                  <MapPin className="w-5 h-5 text-TealText mr-3" aria-hidden="true" />
                  <span className="text-gray-600">{t.contact.location}</span>
                </div>
              </div>
            </div>
            <div>
              <form ref={formRef} onSubmit={sendEmail} className="space-y-4">
                <div>
                  <label htmlFor="title" className="block text-sm font-medium text-gray-700 mb-1">
                    {t.contact.form.subject}
                  </label>
                  <input
                    type="text"
                    id="title"
                    name="title"
                    className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
                    required
                  />
                </div>
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">
                    {t.contact.form.name}
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
                    required
                  />
                </div>
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">
                    {t.contact.form.email}
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
                    required
                  />
                </div>
                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-1">
                    {t.contact.form.message}
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={4}
                    className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
                    required
                  ></textarea>
                </div>

                {/* Campo oculto para agregar la hora automáticamente */}
                <input type="hidden" name="time" />

                {/* Honeypot anti-spam (invisible para personas) */}
                <input
                  type="text"
                  name="website"
                  tabIndex={-1}
                  autoComplete="off"
                  aria-hidden="true"
                  className="absolute left-[-9999px] h-0 w-0 opacity-0"
                />

                <button
                  type="submit"
                  disabled={status === 'sending'}
                  className="w-full bg-teal-700 text-white px-6 py-3 rounded-md hover:bg-teal-800 transition-colors disabled:opacity-70 disabled:cursor-not-allowed"
                >
                  {status === 'sending' ? t.contact.status.sending : t.contact.form.submit}
                </button>

                <p
                  role="status"
                  aria-live="polite"
                  className={`text-sm ${status === 'error' ? 'text-red-700' : 'text-teal-800'}`}
                >
                  {status === 'success' && t.contact.status.success}
                  {status === 'error' && t.contact.status.error}
                </p>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;


// bg-blue-600