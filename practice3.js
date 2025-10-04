//Instructions
// Create a program to store and display user profiles for a basic application. Your
// program should store and display one profile that contains the following:
// User name
// Age
// Subscription status
// User’s location
// User’s hobbies (at least two)
// Complete the following tasks in order to create the program:
// Tasks
// Task 1: Create the Profile. Write code to create a profile array containing the
// required elements. Fill the array with data for one fictional user profile. Remember
// to include all the elements (user name, age, subscription status, user’s location,
// user’s hobbies).
// Task 2: Access and Log Profile Details. Use console.log() to access and display
// the following:
// The user’s name.
// The second hobby from the hobbies array.
// Task 3: Modify the Profile. Make the following updates:
// Update the user’s age to a new value.
// Add a new hobby to the hobbies array.
// Task 4: Display the Updated Profile. Log the entire updated profile to verify the
// changes.


//The description above confuses me, sometimes the prompts are redundant, and sometimes
//They are adding new parts
//I wasn't sure if I was suppose to create an array, then create empty, then fill
//But the fill command we know fills everything the same
//I would have just done more of the same at the bottom, if I started with an empty array
//So I started with it filled as in the examples
let userProfileArray=["Babaloo12", 36, false, {city: "New Mexico"}, ["surfboarding", "gaming", "sking"]];
//creation of Array with username, age, subscription status, location, hobbies
console.log("Username:", userProfileArray[0]); //Output Babaloo12
console.log("Second hobby:", userProfileArray[4][0]);//Output gaming
userProfileArray[1]=42;//Replacing age of 36 with 42 in index 1
userProfileArray[4][3]="knitting";//I didn't know this would work
//and was looking for something like push that is mentioned but not taught yet.
//This also can be used to add indices to array, 5th index with added 4th index
//adding knitting to hobbies list, not just for replacing. And I could even add it later
//making empty indices inbetween
console.log(userProfileArray); //displacying new Profile
