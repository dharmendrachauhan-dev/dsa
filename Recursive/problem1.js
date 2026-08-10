// find factorial 5!

function factorial(n){
    // base case 1

    if(n === 0 || n === 1){
        return
    }

    return n * factorial(n-1);
}

console.log(factorial(3))