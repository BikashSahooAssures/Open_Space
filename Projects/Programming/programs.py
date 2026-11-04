# Write a Python program that takes a list of integers and counts 
# how many numbers are even and how many are odd.

# numbers = [10, 15, 22, 33, 40, 57, 60, 0]
# even = 0
# odd = 0
# for item in numbers:
#     try:
#         if item %2==0:
#             even+=1
#         else:
#             odd+=1
#     except TypeError as err:
#         print(f"{item} - Invalid input.")
# print(f"even numbers are - {even}")
# print(f"odd numbers are - {odd}")



# Write a Python program to reverse a string without using built-in
# reversing functions or slicing.

# text = "automation"
# reversed = ""
# for char in text:
#     res = ""+char
#     reversed = res + reversed  
# print(reversed)


# Write a Python program that finds the second-largest distinct number from a list of integers.

# numbers = [10, 25, 40, 15, 40, 30, 25]

# distinct = []
# large = None
# largest = None

# for item in numbers:
#     if item not in distinct:
#         distinct.append(item)
# for num in distinct:
#     if largest is None or num > largest:
#         large = largest
#         largest = num
#     elif large is None or num > large:
#         large = num
# print(large)
            


# Write a Python program that counts how many times each character appears in a given string.

# text = "automationASDFQEWRAFSFD"
# frequency = {}

# for char in text:
#     if char in frequency:
#         frequency[char]+=1
#     else:
#         frequency[char]=1
# print(frequency)
    

# Write a Python program that finds the first character that appears exactly once in a given string.

# text = "aaddffss"
# unique = None
# repeat = {}
# for char in text:
#     if char in repeat:
#         repeat[char]+=1
#     else:
#         repeat[char]=1
# for key in repeat:
#     if repeat[key] ==1:
#         # print(f"{key} is first occurance character.")
#         unique = key
# if unique is not None:
#     print("unique character exists.")
# else:
#     print("No repeat characters exists.")



# test_results = [
#     "PASS", "FAIL", "PASS", "SKIP",
#     "PASS", "FAIL", "PASS", "SKIP",
#     "FAIL", "PASS"
# ]
# Write a Python program to count how many test cases have each status.

# count_dict = {}
# for item in test_results:
#     if item in count_dict:
#         count_dict[item]+=1
#     else:
#         count_dict[item]=1
        
# print(count_dict)




# Write a Python program to remove duplicate elements from a list 
# while preserving the original order.

# numbers = [10, 20, 10, 30, 20, 40, 50, 30]
# final_list = []
# for item in numbers:
#     if item not in final_list:
#         final_list.append(item)
# print(final_list)



# Write a Python program to check whether two strings are anagrams of each other.

# str1 = "listen"
# str2 = "silent"
# str1_dict = {}
# str2_dict={}

# for char in str1:
#     if char in str1_dict:
#         str1_dict[char]+=1
#     else:
#         str1_dict[char]=1
# for char in str2:
#     if char in str2_dict:
#         str2_dict[char]+=1
#     else:
#         str2_dict[char]=1
# if str1_dict == str2_dict:
#     print("anagram")
# else:
#     print("Not anagram")
        
        
# Write a Python program to find the missing number from a list containing integers from 1 to n.

# numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]

# for num in range(len(numbers)+1):
#     if num+1 not in numbers:
#         print(f"{num+1} is missing in the list.")

    
#REVERSE A STRING
#given = "string"
# def reverse_string(text:str)-> str:
#     return text[::-1]
# print(reverse_string("Merkur"))

# def reverse_string(text:str)-> str:
#     final_string = ""
#     for char in text:
#         final_string = char + final_string
#     return final_string
# print(reverse_string(given))
# print(type(reverse_string(given)))


#IS PALINDROME IS NOT
given_text = 'racecar'
# def is_palindrome(text:str)-> str:
#     test = str(text).lower()
#     return test == text[::-1]
# print(is_palindrome(given_text))

# def is_palindrome(text):







#reverse order of words in sentense
# sentense = "My name is bikash"

# def reverse_order_of_words(text):
#     words = text.split(" ")
#     return " ".join(words[::-1])
# print(reverse_order_of_words(sentense))


#Check if Two Strings are Anagrams
# first = "silent"
# second = "listen"
# def checok_anagram(word1, word2):
#     first_char, second_char = {}, {}

#     for char in first:
#         first_char[char]= first_char.get(char, 0)+1
#     for char in second:
#         second_char[char]=second_char.get(char, 0)+1

#     return first_char == second_char
# print(checok_anagram(first, second))


#Count Character Frequency & Find the First Non-Repeating Character

# given = "successful"
# def count_char_first_non_repeat_char(word:str):
#     char_freq = {}

#     for char in word:
#         char_freq[char]= char_freq.get(char, 0)+1
        
#     for char in word:
#         if char_freq[char]==1:
#             return char, char_freq
#     return None,char_freq
# print(count_char_first_non_repeat_char(given))

    

    
    
    
        
