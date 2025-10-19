const numbers = [1, 2, 3, 4, 5];
numbers[numbers.length] = 6;
numbers.shift();
console.log(numbers[4]);
let lessThanZero = numbers.some((num)=>num<0);
if(!lessThanZero){
    console.log("all numbers are greater than 0");
}
else{
    console.log("all numbers are NOT greater than 0");
}

