export default function convertPNG() {
  function resizeImage(file, maxWidth, maxHeight, callback) {
    const reader = new FileReader();
    reader.onload = function (event) {
      const img = new Image();
      img.onload = function () {
        const canvas = document.createElement("canvas");
        let width = img.naturalWidth;
        let height = img.naturalHeight;

        if (width > height) {
          if (width > maxWidth) {
            height *= maxWidth / width;
            width = maxWidth;
          }
        } else {
          if (height > maxHeight) {
            width *= maxHeight / height;
            height = maxHeight;
          }
        }
        canvas.width = width;
        canvas.height = height;

        const ctx = canvas.getContext("2d");
        ctx.drawImage(img, 0, 0, width, height);

        // Get the image data as a Blob (preferred over Data URL)
        canvas.toBlob(callback, "image/png");
      };
      img.src = event.target.result;
    };
    reader.readAsDataURL(file);
  }

  // Example usage with a file input:
  document
    .querySelector('input[type="file"]')
    .addEventListener("change", function (event) {
      const file = event.target.files[0];
      resizeImage(file, 800, 600, function (compressedBlob) {
        // You can now upload the 'compressedBlob' to your server
        console.log(
          "Original size: ",
          file.size,
          " Compressed size: ",
          compressedBlob.size
        );
      });
    });
}
