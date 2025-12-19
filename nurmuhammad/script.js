function  onqlick(){
   let body=document.body;
   let btn=document.getElementById("modeBtn");


   body.classList.toggle("dark")

   if(body.classList.contains("dark")){
    btn.innerText="Kun"
       document.querySelector("header").style.background ="black"
    document.querySelector("footer").style.background="black"
       document.getElementById("backe").style.background = "white"
} else{
       btn.innerText = "Tun"
    document.querySelector("header").style.background="white"
    document.querySelector("footer").style.background="white"
       document.getElementById("backe").appendChild.style.background = "black"
      document.getElementById("imgee").appendChild.style.color= "white"

}
   
}