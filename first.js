function isSameDigits(num1, num2) {
    // Split -> Sort -> Compare 
    // 1. Split the numbers into arrays of digits.
    num1 = num1.toString().split('')
    num2 = num2.toString().split('')

    // 2. Sort the arrays and join them back into strings.
    sortedNum1 = num1.sort().join('')
    sortedNum2 = num2.sort().join('')

    // 3. Compare the sorted strings.
    return sortedNum1 === sortedNum2
}

console.log(isSameDigits(502, 205))
