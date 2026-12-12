import type { CSSProperties, ElementType, FocusEvent } from 'react';
import { resolveMedia, useEditor } from './editor';

/* ---------- Texto editable ---------- */

interface TxtProps {
  k: string;
  as?: ElementType;
  className?: string;
  style?: CSSProperties;
  href?: string;
}

export function Txt({ k, as: Tag = 'span', ...rest }: TxtProps) {
  const { texts, editing, setText } = useEditor();
  return (
    <Tag
      {...rest}
      data-text-key={k}
      contentEditable={editing}
      suppressContentEditableWarning
      onBlur={(e: FocusEvent<HTMLElement>) => {
        if (editing) setText(k, e.currentTarget.innerText.trim());
      }}
    >
      {texts[k] ?? ''}
    </Tag>
  );
}

/* ---------- Foto polaroid ---------- */

interface PhotoSlotProps {
  slot: string;
  label: string;
  defaultSrc?: string;
  rotate?: number;
  emptyAspect?: string;
}

export function PhotoSlot({ slot, label, defaultSrc, rotate = 0, emptyAspect = '4/3' }: PhotoSlotProps) {
  const { photos, editing, pickPhoto, removePhoto, openLightbox } = useEditor();
  const src = resolveMedia(photos, slot, defaultSrc);

  return (
    <div
      className="polaroid-frame"
      data-photo-slot={slot}
      data-label={label}
      style={{ transform: `rotate(${rotate}deg)` }}
    >
      <div className="polaroid-tape" aria-hidden="true" />
      <div className="polaroid-inner" style={src ? undefined : { aspectRatio: emptyAspect }}>
        {src ? (
          <img
            src={src}
            alt={label}
            referrerPolicy="no-referrer"
            onClick={() => {
              if (!editing) openLightbox(src, label);
            }}
          />
        ) : (
          <div className="empty-slot-box">
            <span className="handwritten-label">{label}</span>
          </div>
        )}
      </div>
      <div className="edit-media-actions">
        <button type="button" className="btn-upload-photo" onClick={() => pickPhoto(slot)}>
          {src ? 'Cambiar foto' : 'Subir foto'}
        </button>
        {src && (
          <button type="button" className="btn-remove-media" onClick={() => removePhoto(slot)}>
            Quitar
          </button>
        )}
      </div>
    </div>
  );
}

/* ---------- Video ---------- */

interface VideoSlotProps {
  slot: string;
  label: string;
  defaultSrc?: string;
}

const isFileVideo = (src: string) =>
  /\.(mp4|webm|ogg)(\?|#|$)/i.test(src) || src.startsWith('data:video') || src.startsWith('blob:');

export function VideoSlot({ slot, label, defaultSrc }: VideoSlotProps) {
  const { videos, askVideo, removeVideo } = useEditor();
  const src = resolveMedia(videos, slot, defaultSrc);

  return (
    <div className="video-box" data-video-slot={slot} data-label={label}>
      {!src && (
        <div className="empty-video-box">
          <span className="handwritten-label">{label}</span>
          <span className="empty-sub">Video 16:9 (Google Drive o archivo)</span>
        </div>
      )}
      {src && isFileVideo(src) && <video key={src} src={src} controls playsInline />}
      {src && !isFileVideo(src) && <iframe key={src} src={src} title={label} allowFullScreen />}
      <div className="edit-media-actions video-edit-actions">
        <button type="button" className="btn-upload-video" onClick={() => askVideo(slot)}>
          {src ? 'Cambiar video' : 'Subir video'}
        </button>
        {src && (
          <button type="button" className="btn-remove-media" onClick={() => removeVideo(slot)}>
            Quitar
          </button>
        )}
      </div>
    </div>
  );
}

/* ---------- Lightbox ---------- */

export function Lightbox() {
  const { lightbox, closeLightbox } = useEditor();
  return (
    <div
      id="standalone-lightbox"
      className={lightbox ? 'is-open' : ''}
      aria-hidden={!lightbox}
      onClick={closeLightbox}
    >
      <button type="button" id="standalone-lightbox-close" aria-label="Cerrar imagen" onClick={closeLightbox}>
        &times;
      </button>
      <div className="polaroid-frame" onClick={(e) => e.stopPropagation()}>
        <div className="polaroid-tape" aria-hidden="true" />
        {lightbox && <img src={lightbox.src} alt={lightbox.label} />}
        <p
          id="standalone-lightbox-label"
          className="handwritten"
          style={{ margin: '0.6rem 0 0', textAlign: 'center', color: '#0A0A0A' }}
        >
          {lightbox?.label}
        </p>
      </div>
    </div>
  );
}
