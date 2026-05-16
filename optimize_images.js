const sharp = require('sharp');
const fs = require('fs');
const path = require('path');

const dir = path.join(__dirname, 'public');

async function processDirectory(directory) {
    const files = fs.readdirSync(directory);
    for (const file of files) {
        const fullPath = path.join(directory, file);
        if (fs.statSync(fullPath).isDirectory()) {
            await processDirectory(fullPath);
        } else if (/\.(jpg|jpeg)$/i.test(fullPath)) {
            console.log('Optimizing JPEG:', fullPath);
            const tempPath = fullPath + '.tmp';
            try {
                await sharp(fullPath)
                    .resize(1920, 1920, { fit: 'inside', withoutEnlargement: true })
                    .jpeg({ quality: 70, progressive: true }) 
                    .toFile(tempPath);
                fs.renameSync(tempPath, fullPath);
            } catch (err) {
                console.error('Error processing:', fullPath, err.message);
                if (fs.existsSync(tempPath)) fs.unlinkSync(tempPath);
            }
        } else if (/\.png$/i.test(fullPath)) {
            console.log('Optimizing PNG:', fullPath);
            const tempPath = fullPath + '.tmp';
            try {
                await sharp(fullPath)
                    .resize(1920, 1920, { fit: 'inside', withoutEnlargement: true })
                    .png({ quality: 70, compressionLevel: 9 }) 
                    .toFile(tempPath);
                fs.renameSync(tempPath, fullPath);
            } catch (err) {
                console.error('Error processing:', fullPath, err.message);
                if (fs.existsSync(tempPath)) fs.unlinkSync(tempPath);
            }
        }
    }
}

processDirectory(dir).then(() => {
    console.log('Finished optimizing all images.');
}).catch(err => {
    console.error('Optimization failed:', err);
});
