//1. Define a number. Check if it's divisible by 3 and 5, only 3, or only 5

let number = 15;

if(number % 3 == 0 && number % 5 == 0){
    console.log("Devisible by 3 and 5")
}else if (number % 3 == 0 && number % 5 != 0 ){
    console.log("Devisible only by 3")
} else {
    console.log("Devisible only by 5") 
}
//2. Define a day string (e.g., "Sunday"). Print whether it's a weekday or weekend.

let day = "sunday"
if(day != "sunday"){
    console.log("It's the weekday")
}else{
    console.log("It's the weekend")
}

/*
3. Define a traffic light color. Print action:
- Red → Stop
- Green → Go
- Yellow → Slow down
- Other → Invalid color
*/

let color = "red"
switch(color){
    case "red":
        console.log ("Stop")
        break
    case "green":
        console.log ("Go")
        break 
    case "yellow":
        console.log ("Slow down")
        break    
    default:
        console.log ("invalid color")
        break          
}