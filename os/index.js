import os from 'os';
import dotenv from 'dotenv';

dotenv.config();

export function getOsInfo() {
    console.log('Платформа:', os.platform());
    console.log('Свободная память (байт):', os.freemem());
    console.log('Главная директория:', os.homedir());
    console.log('Имя хоста:', os.hostname());
    console.log('Сетевые интерфейсы:', Object.keys(os.networkInterfaces()));
}

export function checkFreeMemory() {
    const fourGbInBytes = 4 * 1024 * 1024 * 1024;
    const isEnough = os.freemem() > fourGbInBytes;
    console.log('Свободной памяти больше 4 ГБ:', isEnough);
    return isEnough;
}

export function runOsInfoWithAccess() {
    if (process.env.MODE === 'admin') {
        getOsInfo();
    } else {
        console.log('Доступ запрещен. Текущий режим:', process.env.MODE);
    }
}
