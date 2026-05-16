const findSecondLargestNumber = (arr) => {
    if (!Array.isArray(arr) || arr.length === 0) {
        return "Invalid";
    }
    if (arr.length === 1) {
        return null
    }
    let max = -Infinity
    let maxSecond = -Infinity
    for (let key of arr) {
        if (key > max) {
            maxSecond = max
            max = key;
        } else if (key > maxSecond) {
            maxSecond = key
        }
    }
    return maxSecond === 0 ? null : maxSecond;
}
console.log(findSecondLargestNumber([1, 2, 3, 4, 5, 6, 7, 3, 2, 4, 7, 53, 52]))