const countValue = document.getElementById('counter');

// get the value from ui
let value = parseInt(countValue.innerText);

function increment(){
    // update the value 
    value = value + 1;
    // set the value onto ui 
    countValue.innerText = value;
}
function decrement(){
    // update the value 
    value = value - 1;
    // set the value onto ui  
    countValue.innerText = value;
}