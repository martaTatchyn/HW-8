const names = ["Polly", "Nolly", "Molly", "Tolly"];

const string = names.join(", ");

console.log(string);

for (const allNames of names) {
  console.log(allNames);
}

const cards = ["card 1", "card 2", "card 3", "card 4", "card 5"];

cards.splice(2, 1);

console.log(cards);

cards.splice(5, 0, "card 6");

console.log(cards);

cards.splice(2, 1, "card-4");

console.log(cards);
