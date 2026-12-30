/**
 * @param {number[]} nums
 * @return {number[]}
 */
var buildArray = function(nums) {
    const ant = []
    for(let i = 0; i < nums.length; i++){
        ant[i] = nums[nums[i]];
    }
    return ant;
};
