// import { X } from 'lucide-react';

// export default function ImagePreviewModal({ src, alt, onClose }) {
//   if (!src) return null;

//   return (
//     <div
//       style={{
//         position: 'fixed',
//         inset: 0,
//         background: 'rgba(15, 10, 30, 0.8)',
//         display: 'flex',
//         alignItems: 'center',
//         justifyContent: 'center',
//         zIndex: 200,
//         padding: 24,
//       }}
//       onClick={onClose}
//     >
//       <button
//         onClick={onClose}
//         aria-label="Close preview"
//         style={{
//           position: 'absolute',
//           top: 20,
//           right: 20,
//           background: 'rgba(255,255,255,0.15)',
//           border: 'none',
//           borderRadius: '50%',
//           width: 36,
//           height: 36,
//           display: 'flex',
//           alignItems: 'center',
//           justifyContent: 'center',
//           cursor: 'pointer',
//         }}
//       >
//         <X size={20} color="#fff" />
//       </button>

//       <img
//         src={src}
//         alt={alt}
//         onClick={(e) => e.stopPropagation()}
//         style={{
//           maxWidth: '100%',
//           maxHeight: '100%',
//           borderRadius: 12,
//           objectFit: 'contain',
//           boxShadow: '0 20px 60px rgba(0,0,0,0.4)',
//         }}
//       />
//     </div>
//   );
// }




import { X, FileText, Download } from 'lucide-react';


function isRemoteUrl(url) {
  return typeof url === 'string' && /^https?:\/\//i.test(url);
}

export default function ImagePreviewModal({ src, alt, kind = 'image', fileName, onClose }) {
  if (!src) return null;

  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        background: 'rgba(15, 10, 30, 0.8)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        zIndex: 200,
        padding: 24,
      }}
      onClick={onClose}
    >
      <button
        onClick={onClose}
        aria-label="Close preview"
        style={{
          position: 'absolute',
          top: 20,
          right: 20,
          background: 'rgba(255,255,255,0.15)',
          border: 'none',
          borderRadius: '50%',
          width: 36,
          height: 36,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          cursor: 'pointer',
        }}
      >
        <X size={20} color="#fff" />
      </button>

      <div
        onClick={(e) => e.stopPropagation()}
        style={{
          width: '90vw',
          maxWidth: 900,
          height: '85vh',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        {kind === 'image' && (
          <img
            src={src}
            alt={alt}
            style={{
              maxWidth: '100%',
              maxHeight: '100%',
              borderRadius: 12,
              objectFit: 'contain',
              boxShadow: '0 20px 60px rgba(0,0,0,0.4)',
            }}
          />
        )}

        {kind === 'pdf' && (
          isRemoteUrl(src) ? (
            <iframe
              src={`https://docs.google.com/viewer?url=${encodeURIComponent(src)}&embedded=true`}
              title={fileName || 'PDF preview'}
              style={{
                width: '100%',
                height: '100%',
                border: 'none',
                borderRadius: 12,
                background: '#fff',
              }}
            />
          ) : (
            <div
              style={{
                background: '#fff',
                borderRadius: 12,
                padding: 32,
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: 12,
                maxWidth: 320,
                textAlign: 'center',
              }}
            >
              <FileText size={40} color="var(--color-primary, #2F00AC)" />
              <div style={{ fontWeight: 600, wordBreak: 'break-all' }}>{fileName || 'PDF'}</div>
              <div style={{ fontSize: 13, color: 'var(--color-ink-soft, #666)' }}>
                Preview will be available after this file is uploaded.
              </div>
              <a
                href={src}
                target="_blank"
                rel="noreferrer"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 6,
                  marginTop: 8,
                  padding: '8px 16px',
                  borderRadius: 8,
                  background: 'var(--color-primary, #2F00AC)',
                  color: '#fff',
                  textDecoration: 'none',
                  fontSize: 13,
                  fontWeight: 600,
                }}
              >
                <Download size={14} /> Open
              </a>
            </div>
          )
        )}

      

        {kind === 'other' && (
          <div
            style={{
              background: '#fff',
              borderRadius: 12,
              padding: 32,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: 12,
              maxWidth: 320,
              textAlign: 'center',
            }}
          >
            <FileText size={40} color="var(--color-primary, #2F00AC)" />
            <div style={{ fontWeight: 600, wordBreak: 'break-all' }}>{fileName || 'File'}</div>
            <div style={{ fontSize: 13, color: 'var(--color-ink-soft, #666)' }}>
              Preview isn't available for this file type.
            </div>
            <a
              href={src}
              download={fileName}
              target="_blank"
              rel="noreferrer"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 6,
                marginTop: 8,
                padding: '8px 16px',
                borderRadius: 8,
                background: 'var(--color-primary, #2F00AC)',
                color: '#fff',
                textDecoration: 'none',
                fontSize: 13,
                fontWeight: 600,
              }}
            >
              <Download size={14} /> Download / Open
            </a>
          </div>
        )}
      </div>
    </div>
  );
}