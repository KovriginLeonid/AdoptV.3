const imagesList = document.getElementById('images');

window.addEventListener('message', (event) => {
  if (event.data.action === 'getImagesList') {
    const imgs = Array.from(document.querySelectorAll('#images img')).map(img => img.src);
    event.source.postMessage({ action: 'imagesList', images: imgs }, event.origin);
  }
});

document.getElementById('images').addEventListener('click', (event) => {
  if (event.target.tagName === 'IMG') {
    const src = event.target.src;
    parent.postMessage({ action: 'showImage', src }, '*');
  }
});