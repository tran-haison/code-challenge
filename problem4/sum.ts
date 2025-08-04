/**
 * A: Mathematical Formula
 * Time Complexity: O(1) - Constant time, uses mathematical formula
 * Space Complexity: O(1) - Constant space, only uses basic arithmetic operations
 */
function sum_to_n_a(n: number): number {
    return (n * (n + 1)) / 2;
}

/**
 * B: Iterative Approach
 * Time Complexity: O(n) - Linear time, iterates through all numbers from 1 to n
 * Space Complexity: O(1) - Constant space, only uses a single variable for accumulation
 */
function sum_to_n_b(n: number): number {
    let sum = 0;
    for (let i = 1; i <= n; i++) {
        sum += i;
    }
    return sum;
}

/**
 * C: Recursive Approach
 * Time Complexity: O(n) - Linear time, makes n recursive calls
 * Space Complexity: O(n) - Linear space, due to stack memory usage
 */
function sum_to_n_c(n: number): number {
    if (n === 1) {
        return 1;
    }
    return n + sum_to_n_c(n - 1);
}
