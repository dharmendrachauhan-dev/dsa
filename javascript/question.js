// sum of digit 

// let num = 12345;
// let sum = 0;

// while(num>0){
//     let digit = num % 10 
//     num = Math.floor(num / 10)
//     sum = sum + digit
// }

// console.log(sum)


// get largets from the number by replacing the value and comparing it through condition

// let a = 20
// let b = 30
// let c = 50

// let largest = a

// if(c > largest){
//     largest = c
// }

// if(b > largest){
//     largest = b
// }

// console.log(largest)


// Even and odd
// let num = 9

// if(num % 2 === 0) { //even ke liye logic
//     console.log("its even num")
// }


// if(num % 2 !== 0){
//     console.log("its odd number")
// }


// swap value logic

// let a = 10;
// let b = 18;
// let temp = a

// a = b;
// b = temp;

// console.log(a)
// console.log(b)

// multiplication logic
// let num = 4
// let iterateVal = 10

// for(let i = 1; i <= iterateVal ; i++){
//     console.log(num * i)
// }



// fizzbuzz 3 and 5 se devide hona chahiye
// fizz 3 se devide pe print ho
// buzz 5 se devide ho to print

// let num = 100
// for(let i = 1 ; i<=num; i++){
//     if(i % 3 === 0 && i % 5 === 0){
//         console.log("FizzBuzz")
//     } else if(i % 3 === 0){
//         console.log("Fizz")
//     } else if(i % 5 === 0){
//         console.log("Buzz")
//     } else {
//         console.log(i)
//     }
// }



// Operations on string

// let i = str.length -1 ye first time execute hota hai
// let str = "dharmendra"
// let reverse = ""

// for(let i = str.length - 1; i>=0; i--){
//     console.log(str[i])
//     reverse = reverse + str[i]
// }


// // palindrome 
// let str = "level"
// let reverse = ""


// for(let i = str.length - 1; i>=0; i--){
//     reverse = reverse + str[i]
// }

// if(str === reverse){
//     console.log("The string is pallindrom")
// }


let str = "javascript"
// let count = 0;

for(let i = 0 ; i <str.length ; i++){
    if(str[i] === "a" ||
       str[i] === "e" ||
       str[i] === "i" ||
       str[i] === "o" ||
       str[i] === "u"
    ) {
        // count++
    }
}

// console.log(count)

// let str = "dharmendra"
let count = 0


for(let i = 0; i < str.length; i++){
    count++
}


// console.log(count)


// let word = "gammaray"
// let result = ""


// for(let i = 0; i < word.length; i++){
//    if(!result.includes(word[i])){
//     result = result + word[i]
//    }
// }

// console.log(result)


// console.log() non reapeating character

// let firstString = "aanngnnrtt"

// for(let i = 0; i<firstString.length ; i++){
//     let count = 0
//     for(let k = 0; k < i; k++){
//         if(firstString[i] === firstString[k]){
//             count++
//         }
//     }
//     if(count === 1){
//         console.log(firstString[i])
//     }
// }


// What is ANAGRAM
// Do strings mein same letters hone chahiye aur har letter utni hi baar hona chahiye. Order alag ho sakta hai.
// str1= "listen"
// str2= "silent"


// let str1 = "listen";
// let str2 = "silent";

// if(str1.length !== str2.length){
//     console.log(false)
// } else {
//     let isAnagram = true;

//     for(let i = 0; i<str1.length; i++){
//         let count1 = 0;
//         let count2 = 0;

//         for(let j = 0; j < str1.length; j++){
//             if(str1[i] === str1[j]){
//                 count1++;
//             };
//             if(str[i] === str2[j]){
//                 count2++;
//             }
//         }

//         if(count1 !== count2){
//             isAnagram = false;
//             break;
//         }
//     }

//     console.log(isAnagram)
// }


// capitalize first letter of Each World

// let longStr = "hallo world javascript"

// let words = longStr.split(" ") //console.log(words) split bhai ne string ko array bna diya

// let result = ""

// for(let i = 0; i < words.length; i++){
//     result = result + words[i][0].toUpperCase() + words[i].slice(1) + " "
// }

// console.log(result)


// let findme = "I am javascript learner"
// let word = findme.split(' ')
// let largest =""


// for(let i = 0; i < word.length; i++){
//     if(word[i].length > largest.length){
//         largest = word[i]
//     }
// }

// console.log(largest)































