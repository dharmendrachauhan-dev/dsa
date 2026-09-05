
var removeDuplicates = function(nums) {
    let result = [];

    for(let num of nums){
        if(result.filter(count => count === num).length < 1){
            result.push(num);
        }
    }

    for(let i = 0; i < result.length; i++){
        nums[i] = result[i];
    }

    return result
};

console.log(removeDuplicates([2, 3, 3, 3, 4,4]))