// DOM

 document.writeln("Hello World")

 const header1  = document.getElementsByTagName("h1")

 console.log(header1);

 const header2 = document.getElementsByClassName("one")
 console.log(header2);
 
 const header3 = document.getElementById("two")
 console.log(header3);
 
 const header4 = document.querySelector("#two")
 console.log(header4);

 const music = document.querySelector(".music")

 music.classList.add("data")
 music.classList.remove("data")
 music.classList.toggle("data")
 
 const p = document.getElementsByTagName("p")
p[0].classList.add("data") 


p[0].textContent = "I love Cooking"
console.log(p[0].textContent);


const link = document.querySelector("a")

link.setAttribute("class", "data")

console.log(link);


console.log(
    link.getAttribute("href") 
);

const divider = document.querySelector("div")
divider.innerHTML ="<h1>Hello</h1>"


