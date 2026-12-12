import { useEffect, useState, type CSSProperties } from 'react';
import { assets } from './assets';
import { EditorProvider, resolveMedia, useEditor } from './editor';
import { Lightbox, PhotoSlot, Txt, VideoSlot } from './components';

const NAV = [
  { href: '#documental', label: 'Árbol y videos' },
  { href: '#sinopsis', label: 'Sinopsis' },
  { href: '#galeria', label: 'Galería' },
  { href: '#proceso', label: 'Su proceso' },
  { href: '#carta', label: 'Carta' },
  { href: '#contacto', label: 'Contacto' },
];

const GALLERY = assets.gallery.map((src, i) => ({
  slot: `gallery_${i + 1}`,
  label: `Foto ${i + 1}`,
  src,
  rotate: i % 2 === 0 ? -1 : 1,
}));

const TEACHINGS = [
  { n: 1, label: 'El cariño', src: assets.gallery[8], rotate: -1 },
  { n: 2, label: 'La alegría', src: assets.gallery[9], rotate: 1 },
  { n: 3, label: 'El cuidado', src: assets.teaching3, rotate: -1 },
];

const ILLNESS = [
  { n: 1, label: 'Etapa 1 · Octubre 2022', src: assets.illness[0], rotate: -1 },
  { n: 2, label: 'Etapa 2 · Posoperatorio', src: assets.illness[1], rotate: 1 },
  { n: 3, label: 'Etapa 3 · Agosto / Septiembre 2025', src: assets.illness[2], rotate: -1 },
  { n: 4, label: 'Etapa 4 · En la azotea', src: assets.illness[3], rotate: 1 },
];

const FESTIVALS = [1, 2, 3];

const nameTag: CSSProperties = {
  background: '#FACC15',
  color: '#000000',
  padding: '2px 12px',
  letterSpacing: '0.16em',
  fontWeight: 600,
  fontSize: '0.9rem',
  display: 'inline-block',
};

function Page() {
  const { editing, authorEnabled, toggleEditing, photos } = useEditor();
  const [notebookOpen, setNotebookOpen] = useState(false);

  // Al entrar en modo edición se abre el cuaderno para poder editar la carta
  useEffect(() => {
    if (editing) setNotebookOpen(true);
  }, [editing]);

  const coverSrc = resolveMedia(photos, 'cover', assets.cover);

  const appClass = ['app', editing && 'is-editing', authorEnabled && 'author-enabled'].filter(Boolean).join(' ');

  return (
    <div className={appClass}>
      <header className="topbar">
        <div className="topbar-inner">
          <Txt as="a" href="#portada" className="brand" k="brandTitle" />
          <nav className="nav-links">
            {NAV.map((l) => (
              <a key={l.href} href={l.href}>
                {l.label}
              </a>
            ))}
          </nav>
        </div>
      </header>

      <main>
        <div className="container">
          {/* PORTADA */}
          <section id="portada" className="cover-wrapper" data-photo-slot="cover">
            {coverSrc ? (
              <img className="cover-img" src={coverSrc} alt="Portada" referrerPolicy="no-referrer" />
            ) : (
              <div className="cover-empty">
                <span className="handwritten">Portada</span>
              </div>
            )}
            <div className="cover-scrim" />
            <CoverActions hasImage={!!coverSrc} />
            <div className="cover-content">
              <Txt as="span" className="handwritten" style={{ color: '#FACC15' }} k="coverLabel" />
              <Txt as="h1" k="coverTitle" />
              <Txt as="p" k="coverSubtitle" />
              <Txt as="a" href="#documental" className="cover-cta" k="coverCta" />
            </div>
          </section>

          {/* DOCUMENTAL + TESTIMONIOS */}
          <section id="documental" className="sheet sheet-cream">
            <Txt as="span" className="handwritten center" k="docKicker" />
            <Txt as="h2" className="section-title center" k="docTitle" />

            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
              <div style={{ width: 220 }}>
                <PhotoSlot slot="portrait" label="Retrato de Graciela" defaultSrc={assets.portrait} rotate={-2} />
              </div>
              <div className="center" style={{ marginTop: '1rem' }}>
                <Txt
                  as="h3"
                  className="serif"
                  style={{ margin: 0, fontSize: '1.65rem', fontWeight: 600 }}
                  k="treeRootTitle"
                />
                <Txt
                  as="p"
                  style={{
                    margin: '0.25rem 0 0',
                    fontSize: '0.78rem',
                    letterSpacing: '0.14em',
                    textTransform: 'uppercase',
                    color: 'rgba(10,10,10,0.7)',
                  }}
                  k="treeRootSubtitle"
                />
              </div>
              <div className="tree-trunk" aria-hidden="true">
                <span className="tree-dot" />
                <span className="tree-line-v" />
                <span className="tree-dot" />
              </div>
            </div>

            <div style={{ maxWidth: 760, margin: '0 auto' }}>
              <div className="tree-video-frame">
                <VideoSlot slot="documentary" label="Documental — Lo que queda después" defaultSrc="https://drive.google.com/file/d/1Qua2EBIRkv0u5uvcBabqjlkKTvuHdG8Z/preview"/>
              </div>
              <div className="meta-duration">
                <Txt k="docDuration" /> · <Txt k="treeDocSubtitle" />
              </div>
            </div>

            <div className="tree-trunk" aria-hidden="true" style={{ marginBottom: 0 }}>
              <span className="tree-dot" />
              <span className="tree-line-v" />
            </div>
            <div className="tree-branch-bar" aria-hidden="true">
              <span className="dot-l" />
              <span className="dot-r" />
            </div>

            <div id="testimonios" className="center" style={{ margin: '1rem 0 1.5rem' }}>
              <Txt as="span" className="handwritten center" k="testimonialsKicker" />
              <Txt
                as="h3"
                className="serif"
                style={{ margin: 0, fontSize: '1.85rem', fontWeight: 600 }}
                k="testimonialsTitle"
              />
            </div>

            <div className="grid-2">
              <div>
                <div className="tree-video-frame">
                  <VideoSlot slot="testimonial_1" label="Testimonio de Rosabelth" defaultSrc={assets.testimonial1} />
                </div>
                <p className="center" style={{ marginTop: '0.85rem' }}>
                  <Txt style={nameTag} k="testimonial1Name" />
                </p>
              </div>
              <div>
                <div className="tree-video-frame">
                  <VideoSlot slot="testimonial_2" label="Testimonio de Rosembert" defaultSrc={assets.cortos[0]} />
                </div>
                <p className="center" style={{ marginTop: '0.85rem' }}>
                  <Txt style={nameTag} k="testimonial2Name" />
                </p>
              </div>
            </div>
          </section>

          {/* SINOPSIS */}
          <section id="sinopsis" className="sheet sheet-warm">
            <Txt as="span" className="handwritten center" k="synopsisKicker" />
            <Txt as="h2" className="section-title center" k="synopsisTitle" />
            <div className="synopsis-wrap">
              <Txt as="p" k="synopsisP1" />
              <Txt as="p" k="synopsisP2" />
            </div>
            <div className="quote-box">
              <Txt as="blockquote" k="synopsisQuote" />
              <Txt as="cite" k="synopsisQuoteAuthor" />
            </div>
          </section>

          {/* GALERÍA */}
          <section id="galeria" className="sheet sheet-cream">
            <Txt as="span" className="handwritten" k="galleryKicker" />
            <Txt as="h2" className="section-title" k="galleryTitle" />
            <div className="moments-collage">
              {GALLERY.map((g) => (
                <div key={g.slot} className="moments-collage-item">
                  <PhotoSlot slot={g.slot} label={g.label} defaultSrc={g.src} rotate={g.rotate} />
                </div>
              ))}
            </div>
          </section>

          {/* ENSEÑANZAS */}
          <section className="sheet sheet-warm">
            <Txt as="span" className="handwritten" k="teachingsKicker" />
            <Txt as="h2" className="section-title" k="teachingsTitle" />
            <div className="grid-3">
              {TEACHINGS.map((t) => (
                <div key={t.n}>
                  <PhotoSlot slot={`teaching_${t.n}`} label={t.label} defaultSrc={t.src} rotate={t.rotate} />
                  <Txt as="h3" className="col-heading" style={{ marginTop: '1.15rem' }} k={`teaching${t.n}Title`} />
                  <Txt as="p" k={`teaching${t.n}Text`} />
                </div>
              ))}
            </div>
          </section>

          {/* PROCESO */}
          <section id="proceso" className="sheet sheet-cream">
            <Txt as="span" className="handwritten" k="illnessKicker" />
            <Txt as="h2" className="section-title" k="illnessTitle" />
            <div className="timeline-v">
              {ILLNESS.map((it) => (
                <div key={it.n} className="illness-row">
                  <div className="illness-photo">
                    <PhotoSlot slot={`illness_${it.n}`} label={it.label} defaultSrc={it.src} rotate={it.rotate} />
                  </div>
                  <div>
                    <Txt as="h3" className="col-heading" k={`illness${it.n}Title`} />
                    <Txt as="p" k={`illness${it.n}Text`} />
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* FESTIVALES */}
          <section className="sheet sheet-warm">
            <Txt as="span" className="handwritten" k="festivalsKicker" />
            <Txt as="h2" className="section-title" k="festivalsTitle" />
            <div className="grid-3">
              {FESTIVALS.map((n) => (
                <div key={n}>
                  <Txt as="h3" className="col-heading" k={`festival${n}Title`} />
                  <Txt as="p" k={`festival${n}Text`} />
                </div>
              ))}
            </div>
          </section>

          {/* CARTA */}
          <section id="carta" className={`sheet sheet-cream${notebookOpen ? ' is-notebook-open' : ''}`}>
            <div className="notebook-closed-wrap">
              <button type="button" className="notebook-cover-btn" onClick={() => setNotebookOpen(true)}>
                <div className="notebook-cover-spine" aria-hidden="true">
                  <span />
                  <span />
                  <span />
                  <span />
                  <span />
                </div>
                <div className="notebook-cover-inner">
                  <Txt as="span" className="handwritten" style={{ color: '#FACC15', fontSize: '1.45rem' }} k="letterKicker" />
                  <Txt
                    as="h2"
                    className="serif"
                    style={{ color: '#FFFFFF', fontSize: '2.1rem', margin: '0.25rem 0 0', fontWeight: 600 }}
                    k="letterTitle"
                  />
                  <div style={{ width: 48, height: 1, background: 'rgba(250,204,21,0.75)', margin: '1.15rem 0' }} />
                  <span className="notebook-cover-cta">Abrir cuadernito</span>
                </div>
              </button>
            </div>

            <div className="notebook-open-wrap">
              <div className="notebook-spread">
                <div className="notebook-left-page">
                  <div>
                    <Txt as="span" className="handwritten" k="letterKicker" />
                    <Txt
                      as="h2"
                      className="section-title"
                      style={{ marginBottom: '0.85rem', color: '#FFFFFF' }}
                      k="letterTitle"
                    />
                    <div style={{ width: 52, height: 1, background: 'rgba(250,204,21,0.8)' }} />
                  </div>
                  <div
                    style={{
                      marginTop: '2rem',
                      paddingTop: '1rem',
                      borderTop: '1px solid rgba(250,204,21,0.3)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      gap: '0.75rem',
                    }}
                  >
                    <span className="handwritten" style={{ margin: 0, fontSize: '1.15rem', color: '#FACC15' }}>
                      Lo que queda después
                    </span>
                    <button type="button" className="notebook-close-btn" onClick={() => setNotebookOpen(false)}>
                      Cerrar
                    </button>
                  </div>
                </div>
                <div className="notebook-right-page">
                  <Txt as="p" className="letter-text" k="letterBody" />
                </div>
              </div>
            </div>
          </section>

          {/* CONTACTO */}
          <section id="contacto" className="sheet sheet-warm">
            <Txt as="span" className="handwritten" k="contactKicker" />
            <Txt as="h2" className="section-title" k="contactTitle" />
            <div className="facts-grid">
              <div>
                <span className="fact-label">Correo</span>
                <Txt className="fact-val" k="contactEmail" />
              </div>
              <div>
                <span className="fact-label">Teléfono</span>
                <Txt className="fact-val" k="contactPhone" />
              </div>
            </div>
          </section>
        </div>
      </main>

      <footer>
        <Txt k="footerText" />
      </footer>

      <button type="button" id="floating-edit-btn" onClick={toggleEditing}>
        {editing ? 'Guardar y salir' : 'Editar página'}
      </button>

      <Lightbox />
    </div>
  );
}

function CoverActions({ hasImage }: { hasImage: boolean }) {
  const { pickPhoto, removePhoto } = useEditor();
  return (
    <div
      className="edit-media-actions"
      style={{ inset: 'auto', top: '1rem', right: '1rem', background: 'transparent' }}
    >
      <button type="button" className="btn-upload-photo" onClick={() => pickPhoto('cover')}>
        {hasImage ? 'Cambiar foto' : 'Subir foto'}
      </button>
      {hasImage && (
        <button type="button" className="btn-remove-media" onClick={() => removePhoto('cover')}>
          Quitar
        </button>
      )}
    </div>
  );
}

export default function App() {
  return (
    <EditorProvider>
      <Page />
    </EditorProvider>
  );
}
