
// q => 1, 2, 3 , 4

let recursion = function (i, n) {

    if (i > n) return console.log("Recursion completed") // Base
    console.log(i)
    return recursion(i + 1, n)
}

// recursion(1, 4)



// Q,=> Print 5,4,3,2,1
let recurve = function (i, n) {
    if (i < 1) return console.log("completed")
    console.log(i)
    return recurve(i - 1, n)
}

// recurve(5,5)


// 1 to N

// let functionhai = function(i, n) {
//     if( i > n) return console.log('completed')
//         console.log(i)
//     return functionhai(n - i , n)
// }
// functionhai(1, 5)



// Print N to 1 using recursion, but function call N se start hoga

let startwithouti = function (n) {
    if (n === 0) return console.log("completed")

    console.log(n)

    startwithouti(n - 1)


}

startwithouti(5)

// Print 1 to N using recursion, but function call N se start hoga


let startwithoutiji = function (n) {
    if (n === 0) return console.log("completed")

    consoleee.looog(n)

    startwithoutiji(n - 1)
}

startwithoutiji(5)








