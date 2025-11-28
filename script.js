//mission 1//
let numbers = [1, 2, 3, 4, 5];
numbers.sort(function (a, b) {
  return b - a;
});
console.log(numbers);
//mission 2//
function getCommonValues(arr1, arr2) {
  let result = [];

  for (let i = 0; i < arr1.length; i++) {
    let value = arr1[i];

    let existsInResult = false;
    for (let r = 0; r < result.length; r++) {
      if (result[r] === value) {
        existsInResult = true;
        break;
      }
    }
    if (existsInResult) continue;

    let existsInArr2 = false;
    for (let j = 0; j < arr2.length; j++) {
      if (arr2[j] === value) {
        existsInArr2 = true;
        break;
      }
    }

    if (existsInArr2) {
      result.push(value);
    }
  }

  return result;
}

// דוגמה:
let a1 = [1, 2, 1, 2, 1];
let a2 = [2, 2, 2, 1, 3, 1, 2];

console.log(getCommonValues(a1, a2));

//mission 3//
function countAndRemove(arr, num) {
  let count = 0;
  let temp = [];

  for (let i = arr.length - 1; i >= 0; i--) {
    let last = arr.pop();

    if (last === num) {
      count++;
    } else {
      temp.push(last);
    }
  }
  for (let i = temp.length - 1; i >= 0; i--) {
    arr.push(temp[i]);
  }

  return count;
}

let nums = [1, 2, 3, 2, 4, 2, 5];
let result = countAndRemove(nums, 2);

console.log("כמות:", result);
console.log("המערך אחרי הסרה:", nums);

//Arrow function mission 1//
const isLongerThanFive = (str) => str.length > 5;
console.log(isLongerThanFive("hello"));
console.log(isLongerThanFive("welcome"));

//Arrow function mission 2//
const checkFirstLast = (str) =>
  str[0] === str[str.length - 1]
    ? "התוו הראשון והאחרון זהים"
    : "התוו הראשון והאחרון אינם זהים";
console.log(checkFirstLast("abcba"));
console.log(checkFirstLast("hello"));

//Arrow function mission 3//
const isLastCharUpper = (str) =>
  str[str.length - 1] >= "A" && str[str.length - 1] <= "Z" ? "אמת" : "שקר";
console.log(isLastCharUpper("Hello"));
console.log(isLastCharUpper("test"));
console.log(isLastCharUpper("abC"));
