//spread and rest operator(...)

//rest operator (...) -> parameters to array

function sumOfNum(...x) {
    console.log(`param=`,x)
}
sumOfNum(10,20,30,0,50)


//spread operator(...) -> Array to parameter

let  nums = [1,2,3,4]

console.log(`min =`,Math.min(1,2,3,4))
console.log(`min =`,Math.min(...nums))


console.log(`array=`,nums)
console.log(`parameter=`,...nums)