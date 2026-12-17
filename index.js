import dotenv from 'dotenv';
import { checkFreeMemory, runOsInfoWithAccess } from './os/index.js';
import { createDir, writeFile, readFile, cleanFileNoise, copyFile, getAllProjectFiles, removeDir } from './modules/fsModule.js';
import { runBcryptTest } from './modules/bcryptTest.js';

dotenv.config();

console.log('ТЕКУЩИЙ РЕЖИМ ПРИЛОЖЕНИЯ:', process.env.MODE);

console.log('\nДАННЫЕ СТУДЕНТА');
console.log('Имя:', process.env.FIRST_NAME);
console.log('Фамилия:', process.env.LAST_NAME);
console.log('Группа:', process.env.GROUP_NUMBER);
console.log('Номер по списку:', process.env.LIST_NUMBER);

console.log('\nИНФОРМАЦИЯ О СИСТЕМЕ');
checkFreeMemory();
runOsInfoWithAccess();

console.log('\nТЕСТ ФАЙЛОВОЙ СИСТЕМЫ');
createDir('test_folder');
writeFile('test_folder/sample.txt', 'HeLLo 123 WoRLd 456!');
console.log('До очистки шума:', readFile('test_folder/sample.txt'));
cleanFileNoise('test_folder/sample.txt');
console.log('После очистки шума:', readFile('test_folder/sample.txt'));
copyFile('test_folder/sample.txt', 'test_folder/copy.txt');
console.log('Файлы проекта:', getAllProjectFiles());
removeDir('test_folder');

await runBcryptTest();
