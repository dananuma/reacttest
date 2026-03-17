const container = document.getElementById("products");

fetch("https://fakestoreapi.com/products")
.then(response => response.json())
.then(products => {

    products.forEach(product => {

        const card = document.createElement("div");
        card.classList.add("card");

        card.innerHTML = `
            <img src="${product.image}" alt="${product.title}">
            <h3>${product.title}</h3>
            <p>$${product.price}</p>
        `;

        container.appendChild(card);

    });

})
.catch(error => {
    console.log("Error fetching data:", error);
}); 