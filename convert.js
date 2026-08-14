const sharp = require('sharp');
const path = require('path');

const inputPath = path.join(__dirname, '../public/images/service-banner.png');
const outputPath = path.join(__dirname, '../public/images/service-banner.webp');

sharp(inputPath)
  .webp({ quality: 80 })
  .toFile(outputPath)
  .then(info => {
    console.log('Conversion successful:', info);
  })
  .catch(err => {
    console.error('Error during conversion:', err);
  });
