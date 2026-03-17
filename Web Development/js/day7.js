// Date Constructor

const now = new Date()
console.log(now);

console.log(now.getFullYear());
console.log(now.getMonth());
console.log(now.getDay());
console.log(now.getHours());
console.log(now.getMinutes());
console.log(now.getSeconds());




let monthCheck = ()=>{
if(now.getMonth() == 2){
    return "March"
}
}

console.log(monthCheck( ));
 
console.log(now.getTime());


const ts = 1773065558316

console.log(
    new Date(ts)
);

console.log(
    now.toLocaleDateString(),
    now.toLocaleTimeString()
);

setTimeout(()=>{
    // code to run after time
    console.log("Hello");  
},3000)

const writeCode = setInterval(()=>{
    console.log(1);   
},3000)

setTimeout(()=>{
    clearInterval(writeCode)
},9000);

const myBtn = document.querySelector(".btn")

myBtn.addEventListener("Click",()=>{
    console.log();
    
}
)