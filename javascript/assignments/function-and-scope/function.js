// SECTION 1 what is function ?
// 1.  Why do we use functions instead of writing the same code again and again? Explain with one simple example.
//  -> we use the function instead of eriting the code again and again because if ae make a function then we dont need to write the whole code again and again we can only call the function anywhere .

const { fusionSourceToJSON } = require("@openrouter/sdk/models")

// 2. List any four advantages of functions and write one line for each advantage.
// four advantage of usinr function is :
// 1. function is reusable 
function greet(){
    return "Hi"
}
greet()
greet()
// 2. it makes the code cleaner 
function profile(name,age){
    return name , age
}
profile("suresh",19)

// 3. it reduces repetation 
// 4. easies to debugging 

// 3.Imagine you have to display a welcome message at 6 different places in your program. How will a function help you here?
// -> i will call the function at 6 places where i need .


// 4. Show the same code written twice without a function and once with a function.
function greet(){
    return "Say Hello"
}
console.log(greet())
console.log(greet())

// 5. Give one real-life analogy that explains the idea of a function
// -> function is reusable so we can do more than one times work in a function .

// 6.Why do functions make debugging easier? Answer in 1–2 lines.
// -> function make the the code debugging like if any eror in the code then we can easily debuge in the function ..


// Section 2: Function Declaration

//1.  Create a function declaration named displayCourse that returns "JavaScript Fundamentals". Call it and print the result.
function displaycourse(){
    return "javascript fundamentals"
}
displaycourse()

// 2. Write a function declaration getStudentStatus that returns the string "Active Learner". Store the returned value in a variable and print it.
function getStudentStatus(){
    return "Active Learner "
}
resullt = getStudentStatus()
print(result)

// 3. Write a function declaration and call it before its definition. What happens and why? Explain briefly.
// -> if we call the function before the function then the function gives the ref Error because it can't get the functio and js in dynamically tyoed and read the code line by  line .

// Section 3: Function Expression

// 1. Create a function expression named showMotto that returns "Code. Learn. Grow.". Call it and print the output.
function showmotto(){
    return "code. Learn. Grow."
}
console.log(showmotto())

// 2. Write a function expression getSemester that returns the number 3. Print the value returned by the function.
function  getSemester(a){
    return a
}
console.log(getSemester(3))

// 3.Create a function expression and try to call it before writing the expression. What error do you get and why?
greet()
function greet(){
    console.log("HEloo")
}


// Section 4: Function Calling (Invocation)

// 1. Write a function declaration greetStudent that returns "All the best for your coding journey!". Call this function four times.
function greetStudent(){
    return "All the best for your coding jorney!"
}
console.log(greetStudent())
console.log(greetStudent())
console.log(greetStudent())
console.log(greetStudent())

// 2. Create a function expression todayFocus that returns "Focus on functions today". Store the result in a variable and print that variable.
function todayFocus(){
    console.log("Focus on Function")

}
todayFocus()
todayFocus()
todayFocus()
todayFocus()

// 3. Write one function declaration and one function expression. Call each of them twice and print all four results.
function greet(){
    console.log("HEyy folks !")
}
greet()
greet()
const marks = function greetting(){
    console.log("HEyy folks !")
}
greetting()
greetting()

// Section 5: Parameters vs Arguments

// 1. Write a function declaration subtract(a, b) that returns the difference of two numbers. Call it with arguments 50 and 18 and print the result.
function subtraction(a,b){
    console.log(a-b)
}
subtraction(50,18)

// 2. Create a function expression greetUser(name) that returns "Welcome, " + name + "!". Call it with the argument "Aarav".
function greetuser(name){
    return "Welcome, "+name+ "!"
}
console.log(greetuser("Arnav"))

// 3. Write a function calculateArea(length, breadth) that returns the area of a rectangle. Call it twice with different pairs of arguments: (12, 5) and (8, 9).
 function calculateArea(length,breadth){
    return `Area of reactangle is ${length*breadth}`
 }
console.log(calculateArea(12,5))
console.log(calculateArea(12,5))

// Section 6: Return Statement

