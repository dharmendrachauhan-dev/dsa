function print1(n) {
    for (let i = 0; i < n; i++) {
        let row = ""
        for (let j = 0; j < n; j++) {
            row += "star "
        }
        console.log(row)
    }
}

// print1(4)

/** i want print this
 * star star star star
 * star star star star
 * star star star star
 * star star star star
 */


function print2(n) {
    for (let i = 0; i <= n; i++) {
        let row = ""
        for (let j = 0; j <= i; j++) {
            row += '⭐ '
        }
        console.log(row)
    }
}

// print2(5)


function print3(n) {
    for (i = 1; i <= n; i++) {
        let row = ""
        for (j = 1; j <= i; j++) {
            row += j
        }
        console.log(row)
    }
}

// print3(5)


function print4(n) {
    for (let i = 1; i <= n; i++) {
        let row = ""
        for (let j = 1; j <= i; j++) {
            row += i
        }
        console.log(row)
    }
}

// print4(5)


function print5(n) {
    for (let i = 0; i < n; i++) {
        let row = ""
        for (let j = 0; j < n - i; j++) {
            row += "⭐ "
        }
        console.log(row)
    }
}

// print5(6)

// 23/23 min https://youtu.be/tNm_NNSB3_w?si=xAGt9BvIsibM4N2h


function print6(n) {
    for (let i = 0; i < n; i++) {
        let row = ""
        for (let j = 1; j <= n - i; j++) {
            row += j
        }
        console.log(row)
    }
}
// print6(5)


function print7(n) {
    for (let i = 0; i < n; i++) {
        let row = ""
        for (let j = 0; j <= n - i - 1; j++) {
            row += " "
        }

        for (let k = 0; k < 2 * i + 1; k++) {
            row += "*"
        }

        for (let m = 0; m < n - i - 1; m++) {
            row += " "
        }

        console.log(row)
    }
}

// print7(9)


function print8(n) {

    for (let i = 0; i < n; i++) {
        let row = ""
        for (let j = 0; j < i; j++) {
            row += " "
        }
        for (let k = 0; k < 2 * n - (2 * i + 1); k++) {
            row += "*"
        }
        for (let m = 0; m < i; m++) {
            row += " "
        }
        console.log(row)
    }
}

// print8(9)


function print9(n) {

    for (let i = 1; i <= 2 * n - 1; i++) {
        let star;
        if (i <= n) {
            star = i
        } else {
            star = 2 * n - i
        }
        console.log(star)
    }
}

// print9(5)


// function hahaha(n){
//     let pattern = ""
//     for(let i = 1; i <=n-i+1 ; i++){
//         pattern += "* " 

//     }
//     console.log(pattern)
// }

// hahaha(7)



function aha(n) {
    for (let i = 1; i <= n; i++) {
        let pattern = ""

        for (let j = 1; j <= n - i + 1; j++) {
            pattern += "* "
        }
        console.log(pattern)
    }
}
// aha(7)

function print1O(n) {

    let start = 1
    for (let i = 0; i < n; i++) {
        if (i % 2 === 0) {
            start = 1
        } else {
            start = 0
        }
        for(let j = 0; j <= i; j++){
            start = 1 - start
            
        }
        console.log(start)
    }
}

print1O(5)