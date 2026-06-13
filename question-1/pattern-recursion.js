function buildRow(num) {
    if (num === 0) {
        return "";
    }

    return num + buildRow(num - 1);
}

function printPattern(n) {
    for (let i = 1; i <= n; i++) {
        console.log(buildRow(i));
    }
}

printPattern(5);