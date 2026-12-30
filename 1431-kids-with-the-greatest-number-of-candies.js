/**
 * @param {number[]} candies
 * @param {number} extraCandies
 * @return {boolean[]}
 */
var kidsWithCandies = function(candies, extraCandies) {
    //const mostcandies = Math.max(...candies); //using spread
    const mostcandies = candies.reduce((a,b) => Math.max(a,b)) //using reduce
    const result = [];

    for(let i = 0; i < candies.length;i++){
        result[i] = candies[i] + extraCandies >= mostcandies;
    }
    //const result = candies.map( valor => valor + extraCandies >= mostcandies) using map

    return result;
};
