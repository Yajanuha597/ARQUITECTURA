const elementos =
document.querySelectorAll(".card, .actividad");

window.addEventListener("scroll", ()=>{

elementos.forEach((elemento)=>{

const posicion =
elemento.getBoundingClientRect().top;

if(posicion < window.innerHeight - 100){

elemento.classList.add("show");

}

});

});