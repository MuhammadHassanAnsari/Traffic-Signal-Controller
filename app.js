let container = document.querySelector('.container');


let redbox = document.querySelector('.red');
let redbtn = document.querySelector('.redbtn');

let greenbox = document.querySelector('.green');
let greenbtn = document.querySelector('.greenbtn');

let yellowbox = document.querySelector('.yellow');
let yellowbtn = document.querySelector('.yellowbtn');


redbtn.addEventListener('click', function(){
    redbox.style.backgroundColor = 'red';
});


greenbtn.addEventListener('click', function(){
    greenbox.style.backgroundColor = 'green';
});

yellowbtn.addEventListener('click', function(){
    yellowbox.style.backgroundColor = 'yellow';
});



// off button code  


    let redbox1 = document.querySelector('.red');
    let redbtn1 = document.querySelector('.offredbtn');

    let greenbox1 = document.querySelector('.green');
    let greenbtn1 = document.querySelector('.offgreenbtn');

    let yellowbox1 = document.querySelector('.yellow');
    let yellowbtn1 = document.querySelector('.offyellowbtn');


    redbtn1.addEventListener('click', function(){
        redbox1.style.border = '2px solid red';
        redbox1.style.backgroundColor = 'transparent';
    });


      greenbtn1.addEventListener('click', function(){
        greenbox1.style.border = '2px solid green';
        greenbox1.style.backgroundColor = 'transparent';
    });

      yellowbtn1.addEventListener('click', function(){
        yellowbox1.style.border = '2px solid yellow';
        yellowbox1.style.backgroundColor = 'transparent';
    });

