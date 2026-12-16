# # Section A — Understand Recursion

# # 1. Predict the output
# def show(n):
#     if n == 0:
#         print("Stop")
#         return

#     print(n)
#     show(n - 1)
#     print(n)

# show(2)

# # output should be :-
# # 2
# # 1
# # Stop
# # none
# # 1
# # none
# # 2


# # 2. Find the base case
# def total(n):
#     if n == 0:
#         return 0

#     return n + total(n - 1)
# #   it stopr the recursion because the function is not called

# # 3.  Find the bug
# # Explain why this function does not reach its base case when called with count(2). Rewrite the incorrect line.
# def count(n):
#     if n == 0:
#         return
#     print(n)
#     count(n + 1)
# count(2)

# # 4. Print or return?
# # What does this function return when called as answer(3)? Explain why.

# def answer(n):
#     if n == 0:
#         return 0

#     n + answer(n - 1)

# print(answer(3))  


# # Section B — Basic Recursive Problems

# # 5. Count down
# # Write countdown(n) that prints every integer from n down to 1, then prints "Done!".

# # Constraint: n is a non-negative integer.
# def countdown(n):
#     if n==0:
#         return
#     print(n)
#     countdown(n-1)
# countdown(3)
# print(Done!)


# # 6. Count up

# # Write count_up(n) that prints numbers from 1 through n in ascending order.

# num = int(input("enter a number :"))
# def count_up(n):
#     if n==num+1:
#         return
#     print(n)
#     count_up(n+1)
# count_up(1)

# # 7. Sum from 1 to n

# # Write sum_to(n) that returns the sum of all integers from 1 through n.

# num = int(input("Enter a number :"))
# sum = 0 
# def sum_count(n):
#     global sum
#     if n == num+1:
#         return
#     sum+=n
#     sum_count(n+1)
# sum_count(1)
# print("sum :",sum)


# # 8. Factorial

# # Write factorial(n) that returns n!.

# num = int(input("Enter a number :"))
# factorial = 1
# def fact(n):
#     global num
#     if num==0:
#         return
#     factorial=factorial*num
#     fact(num-1)
# fact(num)
# print(factorial)


# # 9. Sum of digits

# # Write digit_sum(n) that returns the sum of the digits of a non-negative integer.
# num = int(input("Enter a number of three digit :"))
# sum = 0
# def last_digit_sum(n):
#     global sum
#     if n<=0:
#         return
#     last_digit = (num//10)%10
#     sum += last_digit
#     last_digit_sum(n-1)
# last_digit_sum(3)
# print(sum)


# # 10. Power

# # Write power(base, exponent) that returns base raised to exponent.

def power(base, exponent):
    return base**exponent
print(power(2,0))




