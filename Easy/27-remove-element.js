var removeElement = function(nums, val) {
    const filter_nums = nums.filter( numero => numero != val)
    for(let i = 0 ; i < filter_nums.length ; i++ ){
        nums[i] = filter_nums[i]
    }
    return filter_nums.length;
};
