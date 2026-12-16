# Section A — Predict the Output (Q1–Q18)

# local variable in function :-
def show_number():
    number = 5
    number = number + 1
    print(number)

show_number()
show_number()
# 6
# 6

# Q2. Local and Global Variables with the Same Name
number = 100

def show_number():
    number = 50
    print("Inside:", number)

show_number()
print("Outside:", number)

Inside : 50
Outside: 100


# Q3. Reading a Global Variable
college = "ABC College"

def display():
    print("Welcome to", college)

display()
print(college)

# welcome to ABC college
# ABC college 


# Q4. Reading a Global Variable Before Assigning the Same Name Locally
x = 10

def demo():
    print(x)
    x = 20

demo()
#  error because it is not able to find the local avruable..


# Q5. Using a Different Local Variable Name
x = 10

def demo():
    print(x)
    local_x = 20
    print(local_x)

demo()
print(x)
# 10 
# 20
# 10

# Q6. Updating a Global Variable
score = 15

def update_score():
    global score
    score = score + 5
    print("Inside:", score)

update_score()
print("Outside:", score)

Inside : 20 
Outside : 20 

# Q7. Local Variables in Different Functions
def first():
    value = 10
    print(value)

def second():
    value = 25
    print(value)

first()
second()
first()

# 10
# 25
# 10 


# Q8. Variable Created Inside an if Block
if True:
    message = "Python is easy"

print(message)
# python is easy

# Q9. Variable Created Inside a for Loop
for number in range(4):
    pass

print(number)
# 3


# Q10. An Existing Variable Used by a for Loop
number = 100

for number in range(2, 5):
    pass

print(number)
# 4


# Q11. A Loop That Does Not Execute
for count in range(0):
    pass

print(count)
# error


# Q12. Variable Created Inside a while Loop
count = 1

while count <= 4:
    last_value = count * 2
    count += 1

print(last_value)

# 8 

# Q13. A while Loop That Does Not Execute
count = 5

while count < 7:
    result = count * 10

print(result)

# it does not give give this loop have not the increament value .  so this loop will run to infinite time  at 


# Q14. Loop Variable Inside a Function
def calculate():
    for number in range(3):
        pass

    print(number)

calculate()
# 2

# Q15. Accessing a Function's Local Variable Outside the Function
def calculate():
    result = 25
    print(result)

calculate()
print(result)

25 
# error the varable result is not defined .  


# Q16. Nested Function and Enclosing Scope
def outer():
    number = 40

    def inner():
        print(number)

    inner()

outer()

# 40  

# Q17. Local, Enclosing, and Global Variables

value = 100

def outer():
    value = 50

    def inner():
        value = 20
        print("Inner:", value)

    inner()
    print("Outer:", value)

outer()
print("Global:", value)

# inner 20
# outer: 50 
# global: 100

# Q18. Updating an Enclosing Variable with nonlocal
def outer():
    count = 5

    def inner():
        nonlocal count
        count = count + 3
        print("Inner:", count)

    inner()
    print("Outer:", count)

outer()

inner: 8
outer : 8


# Section B — Statement-Based Programming Questions (Q19–Q35)

# Q19. Personal Greeting Function
student_name = "Rahul"
def greet_student():
    print("welcome to python !",student_name)

greet_student()
greet_student()

# Q20. Simple Calculator Using Functions


def add(a,b):
    return a+b
def sub(a,b):
    return a-b
def multy(a,b):
    return a*b
def division(a,b):
    return a//b

print(add(20,10))
print(sub(20,10))
print(multy(20,10))
print(division(20,10))


# Q21. Student Marks and Result Display

def display_result(student_name,marks):
    return (marks/100)*100

print("percentage :",display_result("Rahul",80),"%")
print("percentage :",display_result("MOhit",67),"%")
print("percentage :",display_result("Ankit",79),"%")



# Q22. Counter Using a Global Variable

visitor_count = 0
def record_visit():
    global visitor_count
    visitor_count +=1
    print(visitor_count)
record_visit()
record_visit()
record_visit()
record_visit()
record_visit()

# Q23. Shopping Cart Total Using a Global Variable
total_amount = 0 
def add_item():
    global total_Amount
    












