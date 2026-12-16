# # Q1. Create and Display a List
# student_details = ["Aarav", 18, "B.Tech", 1]
# print(student_details)
# print(type(student_details))
# print(len(student_details))

# #Q2. student_details = ["Aarav", 18, "B.Tech", 1]
# languages = ["Python", "Java", "C", "C++", "JavaScript", "PHP"]
# print(languages[0])
# print(languages[2])
# print(languages[-1])
# print(languages[-2])
# print(languages[-2])

# # Q3. Modify List Elements
# cities = ["Delhi", "Mumbai", "Pune", "Jaipur", "Surat", "Kolkata"]
# cities[1] = "Ahmedabad"
# cities[-1] = "Chennai"
# print(cities)

# # Q4. List Slicing Practice
# numbers = [10, 20, 30, 40, 50, 60, 70, 80]
# print(numbers[:4])
# print(numbers[2:6])
# print(numbers[5:])
# print(numbers[::2])
# # print(1:-8:-1)


# Q5. Display Each Element with Its Index
# numbers = [8, 12, 16, 20, 24]
# for i in range(0,len(numbers)):
#     print(f"index {i} => {numbers[i]}")

# i = 0
# while(i<len(numbers)):
#     print(f"index {i} => {numbers[i]}")
#     i+=1

# Q6.calculate the sum and average :
# sum = 0
# marks = [78, 85, 92, 66, 89]
# for i in range(0,len(marks)):
#     sum += marks[i]
# average = sum/(len(marks))
# print(average)



# Q7. Create a Reverse Number String
# digits = [1, 2, 3, 4, 5, 6]
# digit = ""
# for i in range(len(digits)-1,-1,-1):
#     digit += str(digits[i])
# print(digit)


# Q8. Display Even Elements in Reverse Order
# numbers = [1, 2, 3, 4, 5, 6, 7, 8]
# digit = ""
# for i in range(len(numbers)-1,-1,-1):
#     if numbers[i]%2==0:
#         digit += str(numbers[i])
# print(digit)

# Q9. Count Positive, Negative, and Zero Values

# numbers = [10, -4, 0, 8, -2, 0, 5]
# positive_number = 0
# negative_number = 0
# zero = 0
# for i in range(0,len(numbers)):
#     if numbers[i]>0:
#         positive_number+=1
#     elif numbers[i]<0:
#         negative_number+=1
#     else:
#         zero+=1
# print("Positive number =",positive_number)
# print("negative number =",negative_number)
# print("zero =",zero)

# Q10. Separate Even and Odd Values into Two Lists
# numbers = [3, 8, 1, 6, 9, 4]
# even_list = []
# odd_list = []
# for i in range(0,len(numbers)):
#     if numbers[i]%2==0:
#         even_list.append(numbers[i])
#     else:
#         odd_list.append(numbers[i])
# print(even_list)
# print(odd_list)


# Q11. Find the Largest and Smallest Elements
# numbers = [14, 5, 29, -3, 18, 10]
# largest = 0
# smallest = 100
# for i in range(0,len(numbers)):
#     if numbers[i]>largest:
#         largest = numbers[i]
#     if numbers[i]<smallest:
#         smallest = numbers[i]
# print(largest)
# print(smallest)

# Q12. Check Whether a List Is a Palindrome

# first = [1, 2, 3, 2, 1]
# second = [1, 2, 2, 3] 
# digit1 = ""
# digit2 = ""
# for i in range(0,len(first)):
#     digit1 += str(first[i])
# for j in range(len(first)-1,-1,-1):
#     digit2 += str(first[j])
# print(digit1==digit2)

# Q13. Compare Two Lists

# first = [10, 20, 30, 40]
# second = [10, 20, 30, 40]
# third = [10, 20, 40, 30]
# for i in range(0,len(first)):
#     result1=(first[i]==second[i])
#     result2 =(first[i]==third[i])
#     result3 = (second[i]==third[i])

# print(result1)
# print(result2)
# print(result3)

# Q14. Understand Equality and Identity
first = []
second = []
third = first

first == second
first is second
first == third
first is third

# Q15. Create a List Without Duplicate Values
numbers = [2, 4, 2, 5, 4, 6, 5, 7]
list = []
# for i in range(0,len(numbers)):