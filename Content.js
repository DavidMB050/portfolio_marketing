

/*Page Content style part 2 Sliders */

const buttondroit = document.getElementById ("buttondroit");
const buttongauche = document.getElementById ("buttongauche");
const Sliders = document.getElementById ("Sliders");

const Slides = document.getElementById ("Slides");
const Slide1 = document.getElementById ("Slide1");
const Slide2 = document.getElementById ("Slide2");
const Slide3 = document.getElementById ("Slide3");
const Slide4 = document.getElementById ("Slide4");
const Slide5 = document.getElementById ("Slide5");
const Slide6 = document.getElementById ("Slide6");

let listSlides =[Slide1,Slide2, Slide3,Slide4,Slide5,Slide6];

let ESlides =["Slide1","Slide2", "Slide3","Slide4","Slide5","Slide6"];


let counter = 0; 

/*
function Mouveslide () {


buttondroit.addEventListener("click", ()=>{
 

   listSlides[counter].style.display = "none";
   if(counter >=5) {counter = 0;}
 else {counter ++;} ;
    Slides[counter].style.display = "block";

console.log (counter);
});


buttongauche.addEventListener("click", ()=>{
  
   listSlides[counter].style.display = "none";
    if ( counter <= 0) {
     counter = 5; 
  }
  else {counter --;};
   
    listSlides[counter].style.display = "block";
console.log (counter);
});



};

 Mouveslide(); */


/* Test Slider*/
/*
buttongauche.addEventListener ("click",()=>{

let PartSlides1 = ESlides.shift ();
ESlides.push ( PartSlides1);


console.log ( PartSlides1);
console.log ( ESlides);

});
*/


buttongauche.addEventListener ("click",()=>{



let PartSlide1 = listSlides.shift ();
listSlides.push (PartSlide1);



 Slides.innerHTML = "";

    listSlides.forEach(slide => Slides.appendChild(slide));



console.log (PartSlide1);



});



buttondroit.addEventListener ("click",()=>{



let PartSlide2 = listSlides.pop();
listSlides.unshift (PartSlide2);



 Slides.innerHTML = "";
 
    listSlides.forEach(slide => Slides.appendChild(slide));



console.log (PartSlide2);



});



