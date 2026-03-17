  //asyn

 const endpoint = "https://fakestoreapi.com/products"

  const fetchProducts = async ()=>{
   try {
    // code to run when fetch is sucessful
    const req = await fetch(endpoint)
    console.log(req);
    const data = await req.json()
    console.log(data);
    
   } catch (eror) {
   // code to run when fetch is unsucessful
   console.error("An error occured>>>>!");
   alert("Something went wrong!")
   
   }
   
  }
  fetchProducts()

 const user = {
    gender: "male",
    country: {city: "FCT", State: {capital: true, LGA: {lga1: "AMAC", lga2: "Bwari"}}}
 }
 console.log(user.country.State.LGA.lga1);
 
 //Array methods

 const numbers = [1,4,3,5,7,65,76,1919,32]

 numbers.map((x , y , z)=>{
    console.log(x, y, z);
    })
 
    const filteredArray = numbers.filter((num)=> num >= 10)
    console.log(filteredArray);
    const sortedArrays = numbers.sort((a, b)=> b-a);
    console.log(sortedArrays);
    
    