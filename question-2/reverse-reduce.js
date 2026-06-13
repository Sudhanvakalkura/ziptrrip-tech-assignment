function reverseString(str) {
    return str
        .split("")
        .reduce((reversed, character) => character + reversed, "");
}

console.log(reverseString("Bhaskara"));