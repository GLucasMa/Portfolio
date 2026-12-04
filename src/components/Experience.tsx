import { Briefcase, GraduationCap } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

const Experience = () => {
  const { t } = useLanguage();
  const { education } = t.experience;

  return (
    <section id="experience" className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl font-bold text-center mb-12">{t.experience.title}</h2>
        <div className="max-w-3xl mx-auto space-y-6">
          {t.experience.items.map((item) => (
            <article
              key={`${item.role}-${item.period}`}
              className="bg-white rounded-lg shadow-sm p-6"
            >
              <div className="flex items-start gap-4">
                <Briefcase className="w-6 h-6 text-TealText mt-1 shrink-0" aria-hidden="true" />
                <div className="min-w-0">
                  <h3 className="text-xl font-semibold text-gray-900">{item.role}</h3>
                  <p className="text-TealText font-medium">{item.company}</p>
                  <p className="text-sm text-gray-500 mb-4">
                    {item.period} · {item.location}
                  </p>
                  <ul className="list-disc pl-5 space-y-1 text-gray-600 mb-4">
                    {item.bullets.map((bullet) => (
                      <li key={bullet}>{bullet}</li>
                    ))}
                  </ul>
                  <div className="flex flex-wrap gap-2">
                    {item.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-3 py-1 bg-gray-100 text-gray-600 text-sm rounded-full"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </article>
          ))}
          <p className="text-center text-gray-600">{t.experience.note}</p>
        </div>

        <h2 className="text-3xl font-bold text-center mt-16 mb-12">{t.experience.educationTitle}</h2>
        <div className="max-w-3xl mx-auto">
          <article className="bg-white rounded-lg shadow-sm p-6">
            <div className="flex items-start gap-4">
              <GraduationCap className="w-6 h-6 text-TealText mt-1 shrink-0" aria-hidden="true" />
              <div className="min-w-0">
                <h3 className="text-xl font-semibold text-gray-900">{education.degree}</h3>
                <p className="text-TealText font-medium">{education.institution}</p>
                <p className="text-sm text-gray-500 mb-4">
                  {education.period} · {education.status}
                </p>
                <ul className="list-disc pl-5 space-y-1 text-gray-600">
                  {education.details.map((detail) => (
                    <li key={detail}>{detail}</li>
                  ))}
                </ul>
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
};

export default Experience;
