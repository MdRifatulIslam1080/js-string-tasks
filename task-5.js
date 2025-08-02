let originalString = "hello world, this is a test.";

let words = originalString.split(" ");

for (let i = 0; i < words.length; i++) {
  let word = words[i];

  if (word.length > 0) {
    let firstLetter = word[0].toUpperCase();

    const newWord = word.replace(word[0], firstLetter);
    console.log(newWord);
    words[i] = newWord;
  }
}

let finalString = words.join(" ");

// Print the final result.
console.log(finalString);
