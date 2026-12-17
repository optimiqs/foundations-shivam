/**
 * Sum of evens  ·  Easy
 *
 * The clinic counts how many minutes of even-numbered appointment slots were booked today.
 * Given a list of whole numbers, return the sum of only the even ones.
 *
 * Examples
 *
 *   sumOfEvens([1, 2, 3, 4])  ->  6
 *   sumOfEvens([1, 3, 5])     ->  0
 *   sumOfEvens([])            ->  0
 *   sumOfEvens([-2, 3, 4])    ->  2
 *
 * Rules
 *
 *   - An empty list adds up to 0.
 *   - Negative even numbers count too.
 *
 * Check your answer:  pnpm learn   or   pnpm test sum-of-evens
 * Stuck? Open HINTS.md in this folder, one hint at a time.
 */
export function sumOfEvens(numbers: number[]): number {

    const filtered_number = numbers.filter(n => n % 2 === 0)

    const sum_of_filtered_number = filtered_number.reduce((total, n) => (total + n), 0)

    return sum_of_filtered_number
  // throw new Error("Not implemented");
}




/*
-> for loop which will iterate over numbers

-> filtering even numbers 
 
-> adding them and then return it


*/