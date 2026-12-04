import { useLanguage } from '../context/LanguageContext';

const About = () => {
  const { t } = useLanguage();

  return (
    <section id="about" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-8">{t.about.title}</h2>
          <div className="flex flex-col md:flex-row gap-8 items-center">
            <div className="w-full md:w-1/3">
              <img
                src="/yo.jpg"
                alt={t.about.photoAlt}
                loading="lazy"
                decoding="async"
                className="rounded-full w-48 h-48 object-cover mx-auto"
              />
            </div>
            <div className="w-full md:w-2/3">
              <p className="text-gray-600">
                {t.about.paragraph}
              </p>
              <dl className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
                {t.about.facts.map((fact) => (
                  <div key={fact.label}>
                    <dt className="text-xs font-semibold uppercase tracking-wide text-gray-500">
                      {fact.label}
                    </dt>
                    <dd className="text-gray-800">{fact.value}</dd>
                  </div>
                ))}
              </dl>

            </div>
          </div>
        </div>
      </div>
    </section>
  );
};


export default About;