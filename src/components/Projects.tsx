import { ExternalLink, Github } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

const projectMeta = [
  {
    media: '/ClubDeRemo-Tablero.mp4',
    type: 'video',
    github: 'https://github.com/ClubdeRemo/Tesis',
    demo: 'https://tesis-club.vercel.app/tablero',
    tags: ['Angular', 'Node.js', 'NestJS', 'MySQL', 'TypeORM'],
  },
  {
    media: '/RANCHAR LOGO.png',
    type: 'image',
    github: 'https://github.com/GLucasMa/focacceria-card',
    demo: 'https://ranchar.com.ar/',
    tags: ['Python', 'Tkinter'],
  },
  {
    media: '/Patitas.mp4',
    type: 'video',
    github: 'https://github.com/GLucasMa/Patitas',
    demo: '',
    tags: ['Node.js', 'Angular', 'NestJS'],
  },
  {
    media: '/calculadora.png',
    type: 'image',
    github: 'https://github.com/GLucasMa/Calculadora_tkinter',
    demo: 'https://replit.com/@lucasgut3001/Calculadoratkinter',
    tags: ['Python', 'Tkinter'],
  },
] as const;

const Projects = () => {
  const { t } = useLanguage();
  const projects = projectMeta.map((meta, index) => ({
    ...meta,
    ...t.projects.items[index],
  }));

  return (
    <section id="projects" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl font-bold text-center mb-12">{t.projects.title}</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {projects.map((project) => (
            <div key={project.title} className="bg-white rounded-lg shadow-md overflow-hidden">
              {/* Renderiza imagen o video según el tipo */}
              {project.type === 'video' ? (
                <video className="w-full h-48 object-cover" controls preload="none">
                  <source src={project.media} type="video/mp4" />
                  Tu navegador no soporta el video.
                </video>
              ) : (
                <img
                src={project.media}
                alt={project.title}
                loading="lazy"
                decoding="async"
                className={`w-full h-48 ${project.title === 'Tarjeta de Foccaceria' ? 'object-contain p-6' : 'object-cover'}`}
                />
              )}

              <div className="p-6">
                <h3 className="text-xl font-semibold mb-2">{project.title}</h3>
                <p className="text-gray-600 mb-4">{project.description}</p>
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tags.map((tag) => (
                    <span 
                      key={tag}
                      className="px-3 py-1 bg-gray-100 text-gray-600 text-sm rounded-full"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                <div className="flex gap-4">
                  <a 
                    href={project.github}
                    className="flex items-center text-gray-600 hover:text-gray-900"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Github size={20} className="mr-1" />
                    {t.projects.codeLabel}
                  </a>
                  <a
                    href={project.demo}
                    className="flex items-center text-gray-600 hover:text-gray-900"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <ExternalLink size={20} className="mr-1" />
                    {t.projects.demoLabel}
                  </a>
                </div>
                {project.help && (
                  <p className="text-gray-500 text-sm mt-4">{project.help}</p>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
