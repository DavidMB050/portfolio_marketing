
const buttonContact = document.getElementById ("buttonContact");
const buttonContent = document.getElementById ("buttonContent");
const buttonTraffic = document.getElementById ("buttonTraffic");
const buttonUXUI = document.getElementById ("buttonUXUI");


buttonContact.addEventListener ("mouseover", event=>{
    event.target.style.width = "150px";
});

buttonContact.addEventListener ("mouseout", event=>{
    event.target.style.width = "fit-content";
});

buttonContent.addEventListener ("mouseover", event=>{
    event.target.style.width = "105px";
});

buttonContent.addEventListener ("mouseout", event=>{
    event.target.style.width = "fit-content";
});


buttonTraffic.addEventListener ("mouseover", event=>{
    event.target.style.width = "105px";
});

buttonTraffic.addEventListener ("mouseout", event=>{
    event.target.style.width = "fit-content";
});


buttonUXUI.addEventListener ("mouseover", event=>{
    event.target.style.width = "105px";
});

buttonUXUI.addEventListener ("mouseout", event=>{
    event.target.style.width = "fit-content";
});




/* let position1= 0;

let movement = setInterval (mouvecontent,10)

function mouvecontent () {

    if (position1 == 200) {
       clearInterval(movement) 
    }
    
else {
position1 ++;
    Content1.style.left = position1 +'px';
    }
    console.log (position1);
}

mouvecontent (); */

// effet sur la home page //
/* Content.addEventListener ("mouseover",event=> {
    event.target.style.width= "61%"})*/


 //.Contentext, .UXUItext, .Traffictext//   