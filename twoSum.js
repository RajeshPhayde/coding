// Brute force (O(n²))

// function twoSum(nums, target) {
//   for (let i = 0; i < nums.length - 1; i++) {
//     for (let j = i + 1; j < nums.length; j++) {
//       if (nums[i] + nums[j] === target) {
//         return [i, j];
//       }
//     }
//   }
//   return [];
// }

// Optimal Solution (O(n))
function twoSum(nums, target) {
  let hMap = new Map();
  for (let i = 0; i < nums.length; i++) {
    let val = nums[i];
    let need = target - val;
    if (hMap.has(need)) {
      return [hMap.get(need), i];
    } else {
      hMap.set(val, i);
    }
  }
  return [];
}

const nums = [3, 3],
  target = 6;
// const nums = [3, 2, 4],
//   target = 6;
// const nums = [2, 7, 11, 15],
//   target = 9;
console.log(twoSum(nums, target));
