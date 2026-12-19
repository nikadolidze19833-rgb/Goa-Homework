

const lodash = require('lodash')

// 1. flatten
let arr = [1, 2, [3, 4]]
console.log(lodash.flatten(arr))

// 2. flattenDeep
let matrix = [1, 2, [3, [4, 5]]]
console.log(lodash.flattenDeep(matrix))

// 3. reverse
let numbers = [1, 2, 3, 4, 5]
console.log(lodash.reverse(numbers))

// 4. chunk
console.log(lodash.chunk([1, 2, 3, 4, 5, 6], 2))

// 5. uniq
console.log(lodash.uniq([1, 2, 2, 3, 3, 4]))

// 6. sum
console.log(lodash.sum([10, 20, 30]))

// 7. max
console.log(lodash.max([5, 10, 25, 3]))

// 8. min
console.log(lodash.min([5, 10, 25, 3]))

// 9. capitalize
console.log(lodash.capitalize('hello world'))

// 10. shuffle
console.log(lodash.shuffle([1, 2, 3, 4, 5]))
