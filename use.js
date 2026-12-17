import { fetchData } from './modules/fetchData.js';
import { sortStringsIgnoreSpaces } from './modules/stringSort.js';
import { createDir, writeFile } from './modules/fsModule.js';

async function main() {
    console.log('Загрузка пользователей...');
    const host = ['jsonplaceholder', 'typicode', 'com'].join('.');
    const url = 'https://' + host + '/users';
    const response = await fetchData(url);

    if (response.error) {
        console.error('Ошибка загрузки:', response.error);
        return;
    }

    const users = response.data;
    const sortedUsers = [...users].sort((a, b) => {
        const cleanA = a.name.replace(/\s+/g, '');
        const cleanB = b.name.replace(/\s+/g, '');
        return cleanA.localeCompare(cleanB);
    });

    const namesList = sortStringsIgnoreSpaces(users.map(u => u.name));
    const emailsList = sortedUsers.map(u => u.email);

    createDir('users');
    writeFile('users/names.txt', namesList.join('\n'));
    writeFile('users/emails.txt', emailsList.join('\n'));

    console.log('Готово! Файлы users/names.txt и users/emails.txt успешно созданы.');
}

main();
