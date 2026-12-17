export function sortStringsIgnoreSpaces(stringsArray) {
    return [...stringsArray].sort((a, b) => {
        const cleanA = a.replace(/\s+/g, '');
        const cleanB = b.replace(/\s+/g, '');
        return cleanA.localeCompare(cleanB);
    });
}
