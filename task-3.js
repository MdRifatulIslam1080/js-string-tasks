let sentence = "A quick brown fox jumps over the lazy dog.";

// const hasAllVowels = ["a", "e", "i", "o", "u"].every((vowel) =>
//   sentence.toLocaleLowerCase().includes(vowel)
// );

const vowels = ["a", "e", "i", "o", "u"];

let hasAllVowels = true;

for (let i = 0; i < vowels.length; i++) {
  if (!sentence.toLocaleLowerCase().includes(vowels[i])) {
    hasAllVowels = false;
  }
}
if (hasAllVowels) {
  console.log("vowels check true");
} else {
  console.log("vowel check false");
}
