/********* create variables *********/
// useful variables might be: the cost per day, the number of days selected, and elements on the screen that will be clicked or will need to be modified. 
// Do any of these variables need to be initialized when the page is loaded? 
// When do they need to be reset or updated?

const fullDay = 35;
const halfDay = 20;

let mult = fullDay;
let premult = 0;

let mon = document.getElementById('monday');
let tue = document.getElementById('tuesday');
let wed = document.getElementById('wednesday');
let thu = document.getElementById('thursday');
let fri = document.getElementById('friday');

let full = document.getElementById('full');
let half = document.getElementById('half');

let clear = document.getElementById('clear-button');

/********* colour change days of week *********/
// when the day buttons are clicked, we will apply the "clicked" class to that element, and update any other relevant variables. Then, we can recalculate the total cost.
// added challenge: don't update the dayCounter if the same day is clicked more than once. hint: .classList.contains() might be helpful here!

mon.addEventListener('click', function() {
    mon.classList.toggle('clicked');
    if(mon.classList.contains('clicked')) {
         premult = premult + 1; }
    else {
        premult = premult - 1; }
    calculateCost();
});

tue.addEventListener('click', function() {
    tue.classList.toggle('clicked');
    if(tue.classList.contains('clicked')) {
        premult = premult + 1; }
    else {
        premult = premult - 1; }
    calculateCost();
});

wed.addEventListener('click', function() {
    wed.classList.toggle('clicked');
    if(wed.classList.contains('clicked')) {
        premult = premult + 1; }
    else {
        premult = premult - 1; }
    calculateCost();
});

thu.addEventListener('click', function() {
    thu.classList.toggle('clicked');
    if(thu.classList.contains('clicked')) {
        premult = premult + 1; }
    else {
        premult = premult - 1; }
    calculateCost();
});

fri.addEventListener('click', function() {
    fri.classList.toggle('clicked');
    if(fri.classList.contains('clicked')) {
        premult = premult + 1; }
    else {
        premult = premult - 1; }
    calculateCost();
});

/********* clear days *********/
// when the clear-button is clicked, the "clicked" class is removed from all days, any other relevant variables are reset, and the calculated cost is set to 0.

clear.addEventListener('click', function() {
    mon.classList.remove('clicked');
    tue.classList.remove('clicked');
    wed.classList.remove('clicked');
    thu.classList.remove('clicked');
    fri.classList.remove('clicked');
    premult = 0;
    full.classList.add('clicked');
    half.classList.remove('clicked');
    mult = fullDay;
    calculateCost();
});

/********* change rate *********/
// when the half-day button is clicked, set the daily rate to $20, add the "clicked" class to the "half" element, remove it from the "full" element, and recalculate the total cost.

full.addEventListener('click', function() {
    full.classList.add('clicked');
    half.classList.remove('clicked');
    mult = fullDay;
    calculateCost();
});

half.addEventListener('click', function() {
    half.classList.add('clicked');
    full.classList.remove('clicked');
    mult = halfDay;
    calculateCost();
});

// when the full-day button is clicked, the daily rate is set back to $35, the clicked class is added to "full" and removed from "half", and the total cost is recalculated.





/********* calculate *********/
// when a calculation is needed, set the innerHTML of the calculated-cost element to the appropriate value

function calculateCost() {
    document.getElementById('calculated-cost').innerHTML = mult * premult;
}