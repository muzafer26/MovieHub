export function createTrailerModal(videoKey) {
  const overlay = document.createElement('div');
  overlay.style.position = 'fixed';
  overlay.style.inset = '0';
  overlay.style.backgroundColor = 'rgba(0,0,0,0.9)';
  overlay.style.zIndex = '10000';
  overlay.style.display = 'flex';
  overlay.style.alignItems = 'center';
  overlay.style.justifyContent = 'center';

  const modalContent = document.createElement('div');
  modalContent.style.position = 'relative';
  modalContent.style.width = '90%';
  modalContent.style.maxWidth = '1000px';
  modalContent.style.aspectRatio = '16 / 9';
  modalContent.style.backgroundColor = '#000';
  modalContent.style.borderRadius = 'var(--border-radius-md)';
  modalContent.style.boxShadow = '0 25px 50px -12px rgba(0,0,0,0.5)';

  const iframe = document.createElement('iframe');
  iframe.src = `https://www.youtube.com/embed/${videoKey}?autoplay=1`;
  iframe.style.width = '100%';
  iframe.style.height = '100%';
  iframe.style.border = 'none';
  iframe.style.borderRadius = 'var(--border-radius-md)';
  iframe.allow = 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture';
  iframe.allowFullscreen = true;

  const closeBtn = document.createElement('button');
  closeBtn.innerHTML = '&times;';
  closeBtn.style.position = 'absolute';
  closeBtn.style.top = '-40px';
  closeBtn.style.right = '0';
  closeBtn.style.fontSize = '32px';
  closeBtn.style.color = '#fff';
  closeBtn.style.background = 'transparent';
  closeBtn.style.border = 'none';
  closeBtn.style.cursor = 'pointer';

  modalContent.appendChild(iframe);
  modalContent.appendChild(closeBtn);
  overlay.appendChild(modalContent);

  const close = () => {
    document.body.removeChild(overlay);
  };

  closeBtn.addEventListener('click', close);
  overlay.addEventListener('click', (e) => {
    if (e.target === overlay) close();
  });

  document.body.appendChild(overlay);
}
