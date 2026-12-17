import bcrypt from 'bcrypt';

export async function runBcryptTest() {
    const passwords = Array.from({ length: 13 }, (_, i) => `password_${i + 1}`);
    const saltRounds = 10;

    console.log('\n--- ШИФРОВАНИЕ 13 ПАРОЛЕЙ ---');
    const startTotal = Date.now();

    const promises = passwords.map(async (pass, index) => {
        const start = Date.now();
        await bcrypt.hash(pass, saltRounds);
        const end = Date.now();
        console.log(`Пароль ${index + 1} зашифрован за: ${end - start} мс`);
    });

    await Promise.all(promises);
    const endTotal = Date.now();

    console.log(`Общее время: ${endTotal - startTotal} мс`);
    console.log('Вывод: Пароли шифруются параллельно, но из-за ограниченного пула потоков libuv (по умолчанию 4 потока) первые 4 задачи выполняются быстрее остальных, а остальные ждут освобождения потоков в очереди.');
}
