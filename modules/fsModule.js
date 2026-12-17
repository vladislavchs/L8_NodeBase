import fs from 'fs';
import path from 'path';

export function writeFile(filePath, data) {
    fs.writeFileSync(filePath, data, 'utf-8');
}

export function readFile(filePath) {
    return fs.readFileSync(filePath, 'utf-8');
}

export function updateFile(filePath, newData) {
    fs.writeFileSync(filePath, newData, 'utf-8');
}

export function clearFile(filePath) {
    fs.writeFileSync(filePath, '', 'utf-8');
}

export function cleanFileNoise(filePath) {
    const content = fs.readFileSync(filePath, 'utf-8');
    const cleaned = content.replace(/[0-9]/g, '').toLowerCase();
    fs.writeFileSync(filePath, cleaned, 'utf-8');
}

export function copyFile(srcPath, destPath) {
    fs.copyFileSync(srcPath, destPath);
}

export function createDir(dirPath) {
    if (!fs.existsSync(dirPath)) {
        fs.mkdirSync(dirPath, { recursive: true });
    }
}

export function removeDir(dirPath) {
    if (fs.existsSync(dirPath)) {
        fs.rmSync(dirPath, { recursive: true, force: true });
    }
}

const IGNORED_ITEMS = ['node_modules', '.git', '.env', '.env.production', '.env.development', '.env.domain', '.gitignore', 'package.json', 'package-lock.json'];

export function getAllProjectFiles(dirPath = process.cwd(), filesList = []) {
    const items = fs.readdirSync(dirPath);

    for (const item of items) {
        if (IGNORED_ITEMS.includes(item)) continue;

        const fullPath = path.join(dirPath, item);
        if (fs.statSync(fullPath).isDirectory()) {
            getAllProjectFiles(fullPath, filesList);
        } else {
            filesList.push(fullPath);
        }
    }
    return filesList;
}

export function cleanProject(dirPath = process.cwd()) {
    const items = fs.readdirSync(dirPath);

    for (const item of items) {
        if (IGNORED_ITEMS.includes(item)) continue;

        const fullPath = path.join(dirPath, item);
        fs.rmSync(fullPath, { recursive: true, force: true });
    }
}
