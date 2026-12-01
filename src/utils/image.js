// Reads an image file, scales it down (so it fits in localStorage) and
// returns it as a JPEG data URL.
export function fileToResizedDataUrl(file, maxSize = 1920, quality = 0.82) {
    return new Promise((resolve, reject) => {
        if (!file.type.startsWith('image/')) {
            reject(new Error('Please choose an image file (JPG, PNG or WebP).'));
            return;
        }

        const url = URL.createObjectURL(file);
        const img = new Image();

        img.onload = () => {
            const scale = Math.min(1, maxSize / Math.max(img.width, img.height));
            const canvas = document.createElement('canvas');
            canvas.width = Math.round(img.width * scale);
            canvas.height = Math.round(img.height * scale);
            canvas.getContext('2d').drawImage(img, 0, 0, canvas.width, canvas.height);
            URL.revokeObjectURL(url);
            resolve(canvas.toDataURL('image/jpeg', quality));
        };

        img.onerror = () => {
            URL.revokeObjectURL(url);
            reject(new Error("That image couldn't be read. Try a JPG, PNG or WebP file."));
        };

        img.src = url;
    });
}
