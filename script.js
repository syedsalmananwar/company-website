function openModal(img) {
  const modal = document.getElementById('productModal');
  const modalImg = document.getElementById('modalImage');
  modal.style.display = 'flex';
  modalImg.src = img.src;
}

function closeModal() {
  document.getElementById('productModal').style.display = 'none';
}

function showMore() {
  document.querySelector('.more-details').classList.toggle('hidden');
}

document.addEventListener('DOMContentLoaded', () => {
  const fileUpload = document.getElementById('fileUpload');
  const previewArea = document.getElementById('previewArea');
  if (fileUpload) {
    fileUpload.addEventListener('change', () => {
      previewArea.innerHTML = '';
      Array.from(fileUpload.files).forEach(file => {
        const reader = new FileReader();
        reader.onload = e => {
          const el = file.type.startsWith('video') ? document.createElement('video') : document.createElement('img');
          el.src = e.target.result;
          if (el.tagName === 'VIDEO') el.controls = true;
          previewArea.appendChild(el);
        };
        reader.readAsDataURL(file);
      });
    });
  }
});