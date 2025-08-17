/**
 * Checking Array Membership with ‘includes’
Instructions:

Create an array of books containing different book.

Use the includes method to check if the array contains a javascript book.

Print a message to the console indicating whether the element is present in the array or not.
 */

const books = ['PHP', 'Python', 'HTML', 'JavaScript', 'React', 'Tailwind']
console.log(books.includes('JavaScript')); // case sensitive

if (books.includes('JavaScript')){
    console.log('JavaScript a Marbo Thaba');
} else {
    console.log('Ta nahole WorrdPress a marbo dup');
}