let numbers = [1, 2, 3, 4, 5];

for(let i=0;i<numbers.length;i++){  // Using for loop
    console.log(numbers[i]);
}

let i = 0;    // Using while loop
while(i<numbers.length){
    console.log(numbers[i]);
    i++;
}

for(const desc of numbers){  // Printing the values (Using for-of loop)
    console.log(desc);
}

for(const desc in numbers){  // Printing the indexes (Using for-in loop)
    console.log(desc);
}