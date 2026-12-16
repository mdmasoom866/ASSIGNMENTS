# problem 1 
# Problem Statement: Create a tuple containing the numbers 4, 7, and 9, then print the tuple. Input: No input. Output:
my_tuple = (4,7,9)
print(my_tuple)

# Problem 2 
# Problem Statement: Given a tuple of four colors, print its first and last elements. Input: ("red", "blue", "green", "yellow") Output:
my_tuple = ("red", "blue","green","yellow")
print(my_tuple[0])
print(my_tuple[-1])

# Problem 3 
# Problem Statement: Given a tuple of numbers, print the number of elements in it. Input: (12, 5, 8, 20, 3) Output:
my_tuple = (12, 5, 8, 20, 3) 
print(len(my_tuple))

# Problem 4 
# Problem Statement: Given a tuple of fruits and a fruit name, print True if the fruit is in the tuple; otherwise print False. Input:
my_tuple = ("apple", "mango", "pear")
print("mango" in my_tuple)
print("guavava" in my_tuple)

# Problem 5 
# Problem Statement: Given a tuple of six numbers, print the elements from index 1 up to, but not including, index 4. Input: (2, 4, 6, 8, 10, 12) Output:
my_tuple = (2, 4, 6, 8, 10, 12) 
for i in range(1,len(my_tuple)):
    print(my_tuple[i])

# Problem 6 
# Problem Statement: Given two tuples, join them in order and print the resulting tuple. Input:
a = (1, 3, 5)
b  = (2, 4)
print(a+b)

# Problem 7 
# Problem Statement: Given a tuple and a number, repeat the tuple that many times and print the result. Input:
my_tuple = ("ha", "ho")
print(my_tuple*3)


# Problem 8 
# Problem Statement: Given a tuple of numbers and a target number, print how many times the target appears. Input:
my_tuple = (5, 2, 5, 7, 5, 9)
print(my_tuple.count(5))

# Problem 9
# Problem Statement: Given a tuple of numbers, print the smallest, largest, and sum of its values, each on a separate line. Input: (14, 3, 9, 6) Output:
my_tuple  = (14, 3, 9, 6) 
print(max(my_tuple))
print(min(my_tuple))
print(sum(my_tuple))

# Problem 10 
# Problem Statement: Given a tuple of a person's name, age, and city, unpack the values and print each on a separate line in that order. Input: ("Mina", 21, "Pune") Output:

my_tuple = ("Mina", 21, "Pune")
name, age, city = my_tuple
print("Name : ", name)
print("age :",age)
print("city :",city)

# Problem 11
# Problem Statement: Given a tuple of numbers, print a new tuple with its elements in reverse order using slicing. Input: (3, 6, 9, 12, 15) Output:

my_tuple = (3, 6, 9, 12, 15)
new_tuple = my_tuple[-1:-len(my_tuple):-1]
print(new_tuple)


# problem 12  
# Problem Statement: Given a tuple of numbers, unpack the first value, the middle values, and the last value. Print them on separate lines. The middle values must be printed as a list. Input: (10, 20, 30, 40, 50) Output:








