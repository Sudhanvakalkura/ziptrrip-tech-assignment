const arr = [1, 2, 3, 6, 4, 3, 7, 4, 2, 6, 8, 2, 5, 9, 0, 1];

const unique = [];

for (const value of arr) {
    if (!unique.includes(value)) {
        unique.push(value);
    }
}

console.log(unique);