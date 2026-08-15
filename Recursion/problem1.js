// find factorial 5!

function factorial(n){
    // base case 1

    if(n === 0 || n === 1){
        return 1
    }

    return n * factorial(n-1);
}

// console.log(factorial(6))


function countDownSum(n){
    // base number = 1
    if(n === 0 || n === 1){
        return 1
    }

    return countDownSum( n + 1 )
}

console.log(countDownSum(5))





