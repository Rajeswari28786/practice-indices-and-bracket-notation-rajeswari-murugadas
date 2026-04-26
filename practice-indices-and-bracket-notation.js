const library = [
["Cars3", "Zootopia", "English"],
["Titanic", "Avengers", "Computer Science"],
["Zootopia2", "Frozen", "Jurassic World"]
];
console.log(library[0][0]);
console.log(library[0][1]);
console.log(library[0][2]);

console.log(library[1][0]);
console.log(library[1][1]);
console.log(library[1][2]);

console.log(library[2][0]);
console.log(library[2][1]);
console.log(library[2][2]);
console.log("Display the array elements using row and item:");

for (let row = 0; row < library.length; row++) 
{
for (let item = 0; item < library[row].length; item++)
 {
console.log(library[row][item]);
}
}
console.log("Items in the second shelf:" )
for (let item = 0; item < library[1].length; item++)
 {

console.log(library[1][item]);
}