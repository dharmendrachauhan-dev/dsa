
let num = [[12, 3,4, 5,2,3]]
let newArray = []

// for (let value of num){
//     if(value % 2 === 0){
//         console.log(value)
//     }
// }


// for(let newNum of num){
//     sum = sum + newNum
// }

// console.log(sum)


// for(let newNum of num){
//     console.log(newNum + 2)
// }

// filter repetive value inside the array


for(let newValue of num){
    let value = newValue.filter((num) => num > 3)
    newArray.push(value)
}

console.log(newArray)

