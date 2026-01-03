

/*Page Traffic style part 2 Sliders */

const buttondroit = document.getElementById ("buttondroit");
const buttongauche = document.getElementById ("buttongauche");
const Slider = document.getElementById ("Slider");

const Slides = document.getElementById ("Slides");
const Slide1 = document.getElementById ("Slide1");
const Slide2 = document.getElementById ("Slide2");


let listSlides =[Slide1,Slide2];



buttondroit.addEventListener  ("click", () => {

  let PartSlide1 = listSlides.pop();
   listSlides.unshift(PartSlide1);
   
Slides.innerHTML ="";

listSlides.forEach(slide => {Slides.appendChild(slide)});

console.log (PartSlide1);
});

buttongauche.addEventListener ("click", ()=>{
   let PartSlide2 =listSlides.shift();
   listSlides.push (PartSlide2);
Slides.innerHTML = "";

listSlides.forEach(slide=>{
   Slides.appendChild(slide);
});

})   