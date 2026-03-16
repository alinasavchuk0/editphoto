const sharp = require('sharp');

const images = [
    'фото.jpg', // Ваша назва фото
];

const formats = [
    { angle: 90, ext: 'jpg' },
    { angle: 180, ext: 'png' },
    { angle: 270, ext: 'webp' },
    { angle: 360, ext: 'avif' }
];

async function obrobka(index) {
    const file = images[index];
    const baseName = `result-image${index}`;

    try {
        const tasks = formats.map(f => {
            return sharp(file)
                .rotate(f.angle)
                .toFile(`${baseName}_${f.angle}.${f.ext}`);
        });

        await Promise.all(tasks);
        console.log(`✅ Фото ${file} успішно оброблено!`);
    } catch (err) {
        console.error(`❌ Помилка при обробці ${file}:`, err);
    }
}

async function main() {
    for (let i = 0; i < images.length; i++) {
        await obrobka(i);
    }
}

main();