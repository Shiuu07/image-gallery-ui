const fileInput = document.getElementById('fileUpload');
const gallery = document.getElementById('gallery');

fileInput.addEventListener('change', function() {
    const files = fileInput.files;
    for (let i = 0; i < files.length; i++) {
        const reader = new FileReader();
        reader.onload = function(e) {
            const img = document.createElement('img');
            img.src = e.target.result;
            gallery.appendChild(img);
        }
        reader.readAsDataURL(files[i]);
    }
});