export const setupLoomcaPreview = (root: HTMLElement) => {
  const viewport = root.querySelector<HTMLElement>('[data-preview-viewport]')!;
  const frameHost = root.querySelector<HTMLElement>('[data-preview-frame]')!;
  const status = root.querySelector<HTMLElement>('[data-preview-status]')!;
  let frame: HTMLIFrameElement | null = null;
  let timeout: ReturnType<typeof setTimeout> | undefined;

  const showImage = (message = '') => {
    clearTimeout(timeout);
    frame = null;
    frameHost.replaceChildren();
    frameHost.hidden = true;
    root.setAttribute('data-state', 'image');
    viewport.setAttribute('aria-busy', 'false');
    status.textContent = message;
  };

  const start = () => {
    if (frame) return;
    const nextFrame = root.ownerDocument.createElement('iframe');
    frame = nextFrame;
    nextFrame.title = 'Loomca live desktop preview';
    nextFrame.width = '1280';
    nextFrame.height = '720';
    nextFrame.setAttribute('sandbox', 'allow-scripts allow-same-origin');
    nextFrame.referrerPolicy = 'no-referrer';
    nextFrame.src = 'https://loomca.com/';
    root.setAttribute('data-state', 'loading');
    viewport.setAttribute('aria-busy', 'true');
    status.textContent = 'Loading live preview…';
    // shortcut: cross-origin load can fire for blocked pages; add a child readiness signal if Loomca can be changed.
    nextFrame.addEventListener(
      'load',
      () => {
        if (frame !== nextFrame) return;
        clearTimeout(timeout);
        root.setAttribute('data-state', 'live');
        frameHost.hidden = false;
        viewport.setAttribute('aria-busy', 'false');
        status.textContent = 'Live website · desktop view';
      },
      { once: true },
    );
    nextFrame.addEventListener(
      'error',
      () => {
        if (frame === nextFrame)
          showImage('Preview unavailable. Showing the image.');
      },
      { once: true },
    );
    timeout = setTimeout(() => {
      showImage('Preview did not load within 5 seconds. Showing the image.');
    }, 5000);
    frameHost.append(nextFrame);
  };

  const resize = () => {
    viewport.style.setProperty(
      '--desktop-scale',
      String(viewport.clientWidth / 1280),
    );
  };
  const observer = new ResizeObserver(resize);
  observer.observe(viewport);
  resize();
  showImage();
  start();

  return () => {
    showImage();
    observer.disconnect();
  };
};
