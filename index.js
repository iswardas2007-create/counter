// document.getElementById("count").innerText = 5

// let count = 5
// count = count + 1
// console.log(count)

// intialize the count as 0
// listen for clicks on the increment button
// increment the count variable when the button is clicked (log it out)
// change the count-el in the HTML to reflect the new count

let countEl=document.getElementById("count-el")
let saveEl=document.getElementById("save-el")


let count=0;

function increment(){
    count+=1
    countEl.innerText=count
    console.log(count)
}

function save(){
    saveEl.innerText+=count+"-"
    countEl.innerText=0
    count=0
    console.log(count)
}
// let username="Shyam"
// let message="you have three new notifications"
// let messageToUser=message+", "+username+"!"
// console.log(message)
// console.log(messageToUser)

// let myName="Iswar"
// let greeting="Hi!"
// let myGreeting=greeting+", My name is"+" "+myName
// console.log(myGreeting)



// Grab the welcome-el paragraph and store it in a variable called welcomeEl

// Create two variables (name & greeting) that contains your name
// and the greeting we want to render on the page

// Render the welcome message using welcomeEl.innerText

// welcomeEl=document.getElementById("welcome-el")
// let name="Iswar";
// let greeting="Welcome!"
// welcomeEl.innerText=greeting+" "+name

// welcomeEl.innerText+="👋"