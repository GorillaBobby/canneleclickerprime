var fouraugmente = 1
var counter = 0 ;
document.getElementById('button').onclick = () => {
    console.log ("OK");
    counter = counter + fouraugmente;
    document.getElementById('score').innerHTML = counter;
};


document.getElementById('button2').onclick = () => {if (counter >= 25) { console.log ("OK");
    counter = counter - 25;
    document.getElementById('score').innerHTML = counter;
fouraugmente += 2}
   
};


