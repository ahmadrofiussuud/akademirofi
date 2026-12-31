import { ArrowUpRight, BookOpen } from 'lucide-react';
import './free-materials.css';

const materials = [
  {
    id: 'cara-menemukan-ide-bisnis',
    title: 'Cara Menemukan Ide Bisnis',
    categories: ['BPC', 'BMC'],
    description: 'Temukan masalah nyata dan ubah menjadi peluang ide bisnis yang relevan dan inovatif.',
    pages: 9,
  },
  {
    id: 'strategi-menaklukkan-final',
    title: 'Strategi Menaklukkan Final',
    categories: ['Essay', 'BPC'],
    description: 'Persiapkan presentasi yang meyakinkan, jawaban Q&A yang tepat, dan mental menghadapi final kompetisi.',
    pages: 8,
  },
];

export function FreeMaterials({ category = 'Semua', landing = false }: { category?: string; landing?: boolean }) {
  const visible = materials.filter(item => category === 'Semua' || item.categories.includes(category));
  if (!visible.length) return null;
  return (
    <section id={landing ? 'materi-gratis' : undefined} className={`free-materials ${landing ? 'free-materials-landing' : 'free-materials-studio'}`} aria-label="Materi gratis PDF">
      <div className="free-materials-heading">
        <h2>Materi gratis</h2>
        <p>Baca materi langsung tanpa login.</p>
      </div>
      <div className="free-materials-grid">
        {visible.map(item => (
          <article key={item.id} className="free-material-card">
            <img src={`/materi/${item.id}.jpg`} alt={`Sampul ${item.title}`} width={1000} height={563} loading="lazy" />
            <div className="free-material-content">
              <div className="free-material-meta"><span>{item.categories.join(' · ')}</span><span>PDF · {item.pages} slide</span></div>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
              <a className="free-material-read" href={`/materi/${item.id}.pdf`} target="_blank" rel="noopener noreferrer" aria-label={`Baca PDF ${item.title}`}>
                <BookOpen size={17} aria-hidden="true" /> Baca PDF gratis <ArrowUpRight size={17} aria-hidden="true" />
              </a>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
