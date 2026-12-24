// # 6. Looping Through Arrays

// 1. What are the two types of loops demonstrated in the notes for iterating through an array?
// => the two types of loop demonstrated in the notes are for loop and while loop 

// 2. In a standard for loop, what condition is typically used to ensure the loop stops before going out of bounds? (i < ...)
// => i < Array.length 

// 3. In the while loop example, where is the increment step (i++) placed relative to the array access statement?
// => array.length 

// 4. Write a for loop structure that prints every element of an array named students.
// => array = [10,20,30,40];
// for(let i=0; i<=array.length-1;i++){
//     console.log(array[i])
// } 

// 5. What happens if your loop condition incorrectly uses <= instead of < alongside students.length when accessing elements?
// => if we use <= i place < the the for loop will print the undefined term because indexing if any array are lessere than length 

// 6. Write a for...of loop that prints every element of an array named subject.
// => const subject = ["py","js","html","css"];
// for(let i=0; i<=subject.length-1; i++){
//     console.log(subject[i])
// }

// 7. What is the main advantage of using a for...of loop over a traditional for loop when you only need the values (and not the indices)?
// =>
    
// 8. Given const colors = ["Red", "Blue", "Green"];, what will the following code output?
const colors = ["Red", "Blue", "Green"];
for (const color of colors) {
    console.log(color, indexOf(color));
}





