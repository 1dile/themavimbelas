const API = "http://192.168.10.203";

// Local storage for message
const STORAGE_KEY = "heartfelt-message";

// Initialize
document.addEventListener('DOMContentLoaded', () => {
  loadPhotos();
  loadMessage();
  setupDragAndDrop();
  setupFileInput();
});

// Message Management
function loadMessage() {
  const saved = localStorage.getItem(STORAGE_KEY);
  if (saved) {
    document.getElementById('userMessage').textContent = saved;
  }
}

function editMessage() {
  const messageText = document.getElementById('userMessage');
  const editControls = document.querySelector('.edit-controls');
  const messageInput = document.getElementById('messageInput');
  
  messageInput.value = messageText.textContent;
  editControls.classList.remove('hidden');
  messageInput.focus();
}

function saveMessage() {
  const messageInput = document.getElementById('messageInput');
  const messageText = document.getElementById('userMessage');
  const editControls = document.querySelector('.edit-controls');
  
  const message = messageInput.value.trim();
  if (message) {
    messageText.textContent = message;
    localStorage.setItem(STORAGE_KEY, message);
    editControls.classList.add('hidden');
  } else {
    alert('Please write something from your heart! 💕');
  }
}

function cancelEdit() {
  document.querySelector('.edit-controls').classList.add('hidden');
}

// Allow Enter+Ctrl to save
document.addEventListener('keydown', (e) => {
  if (e.key === 'Enter' && e.ctrlKey) {
    const editControls = document.querySelector('.edit-controls');
    if (!editControls.classList.contains('hidden')) {
      saveMessage();
    }
  }
});

// Proposal Answer
function answer(isYes) {
  const responseDiv = document.getElementById('response');
  
  if (isYes) {
    responseDiv.innerHTML = `
      <h3>YES!!! 🎉💕</h3>
      <p>I Love You So Much!</p>
    `;
    responseDiv.style.color = '#4a9d6f';
    
    // Confetti effect
    createConfetti();
  } else {
    responseDiv.innerHTML = `
      <p>AOWA?! </p>
    `;
    responseDiv.style.color = '#b8b8b8';
  }
}

function createConfetti() {
  const colors = ['#d4a574', '#e8b4a8', '#daa520', '#4a9d6f'];
  
  for (let i = 0; i < 30; i++) {
    const confetti = document.createElement('div');
    confetti.style.position = 'fixed';
    confetti.style.left = Math.random() * window.innerWidth + 'px';
    confetti.style.top = '-10px';
    confetti.style.width = '10px';
    confetti.style.height = '10px';
    confetti.style.background = colors[Math.floor(Math.random() * colors.length)];
    confetti.style.borderRadius = '50%';
    confetti.style.pointerEvents = 'none';
    confetti.style.zIndex = '9999';
    
    document.body.appendChild(confetti);
    
    const duration = 2 + Math.random() * 1;
    const keyframes = `
      @keyframes fall-${i} {
        0% { transform: translateY(0) rotate(0deg); opacity: 1; }
        100% { transform: translateY(${window.innerHeight}px) rotate(360deg); opacity: 0; }
      }
    `;
    
    const style = document.createElement('style');
    style.textContent = keyframes;
    document.head.appendChild(style);
    
    confetti.style.animation = `fall-${i} ${duration}s linear`;
    
    setTimeout(() => confetti.remove(), duration * 1000);
  }
}

// File Upload Management
function setupFileInput() {
  const fileInput = document.getElementById('fileInput');
  fileInput.addEventListener('change', handleFileSelect);
}

function setupDragAndDrop() {
  const uploadArea = document.getElementById('uploadArea');
  
  uploadArea.addEventListener('click', () => {
    document.getElementById('fileInput').click();
  });
  
  uploadArea.addEventListener('dragover', (e) => {
    e.preventDefault();
    uploadArea.classList.add('drag-over');
  });
  
  uploadArea.addEventListener('dragleave', () => {
    uploadArea.classList.remove('drag-over');
  });
  
  uploadArea.addEventListener('drop', (e) => {
    e.preventDefault();
    uploadArea.classList.remove('drag-over');
    
    const files = e.dataTransfer.files;
    handleFiles(files);
  });
}

function handleFileSelect(e) {
  const files = e.target.files;
  handleFiles(files);
}

function handleFiles(files) {
  if (files.length === 0) return;
  
  let uploaded = 0;
  
  for (let file of files) {
    if (!file.type.startsWith('image/')) {
      alert('Please upload image files only! 📸');
      continue;
    }
    
    if (file.size > 5 * 1024 * 1024) {
      alert(`File "${file.name}" is too large (max 5MB)`);
      continue;
    }
    
    uploadPhoto(file, () => {
      uploaded++;
      if (uploaded === files.length) {
        document.getElementById('fileInput').value = '';
      }
    });
  }
}

async function uploadPhoto(file, callback) {
  const formData = new FormData();
  formData.append("photo", file);
  
  try {
    const response = await fetch(`${API}/upload`, {
      method: "POST",
      body: formData
    });
    
    if (response.ok) {
      await loadPhotos();
      callback();
    } else {
      alert('Upload failed. Please try again.');
    }
  } catch (error) {
    console.error('Upload error:', error);
    alert('Failed to upload. Make sure the server is running!');
  }
}

async function loadPhotos() {
  try {
    const res = await fetch(`${API}/photos`);
    const photos = await res.json();
    
    const gallery = document.getElementById('gallery');
    gallery.innerHTML = "";
    
    if (photos.length === 0) {
      gallery.innerHTML = '<div class="gallery-empty"><p>No photos yet. Upload some memories! 📸</p></div>';
      return;
    }
    
    photos.forEach(photo => {
      const item = document.createElement('div');
      item.className = 'gallery-item';
      
      const img = document.createElement('img');
      img.src = `${API}/uploads/${photo}`;
      img.alt = 'Memory';
      img.onerror = () => {
        img.src = 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="100" height="100"%3E%3Crect fill="%23333" width="100" height="100"/%3E%3Ctext x="50" y="50" text-anchor="middle" dy=".3em" fill="%23999" font-size="40" font-family="Arial"%3E📷%3C/text%3E%3C/svg%3E';
      };
      
      const deleteBtn = document.createElement('button');
      deleteBtn.className = 'delete-btn';
      deleteBtn.innerHTML = '×';
      deleteBtn.onclick = (e) => {
        e.stopPropagation();
        deletePhoto(photo);
      };
      
      item.appendChild(img);
      item.appendChild(deleteBtn);
      gallery.appendChild(item);
    });
  } catch (error) {
    console.error('Load photos error:', error);
  }
}

async function deletePhoto(filename) {
  if (!confirm('Delete this photo?')) return;
  
  try {
    const response = await fetch(`${API}/delete/${filename}`, {
      method: "DELETE"
    });
    
    if (response.ok) {
      await loadPhotos();
    }
  } catch (error) {
    console.error('Delete error:', error);
  }
}