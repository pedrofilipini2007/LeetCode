/**
 * @param {number[]} nums
 * @param {number} n
 * @return {number[]}
 */
var shuffle = function(nums, n) {
  /* First Solucion
  var x = []
  var y = []
  
  const shuffle_array1 = nums.map((valor, indice) => {
      if(indice < n){
          x.push(valor)
      }else{
          y.push(valor)
      }
  })
  
  var count = 0
  
  for(let i = 1; i <= nums.length; i++){
      if (i % 2 == 1) shuffle_array1[i-1] = x[count];
      else{
          shuffle_array1[i-1] = y[count];
          count+=1;
      }
  }
    return shuffle_array1;
    
  /* Second Solucion
  const shuffle_array2 = new Array (2 * n);
  var px = 0;
  var py = n;
  
  for(let i = 0 ; i < n * 2; i+=2){
      shuffle_array2[i] = nums[px];
      shuffle_array2[i+1] = nums[py];
      px++;
      py++;
      
  }
  return shuffle_array2;
  */
  
  //third Solucion
    const halfnuns = nums.slice(n);
    const shuffle_array3 = [];

    for(let i = 0; i<n; i++){
        shuffle_array3.push(nums[i]);
        shuffle_array3.push(halfnuns[i]);
    }
    
    return shuffle_array3;
};
