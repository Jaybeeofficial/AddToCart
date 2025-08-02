const products = document.querySelector("#products");
let cart = JSON.parse(localStorage.getItem("cart")) || [];
// Function to fetch all products and display them
// in the product container
    
const getAllProducts = async () => {
        cart = JSON.parse(localStorage.getItem("cart")) || [];
    
        const response = await fetch("https://dummyjson.com/products");
        const data = await response.json();

        data.products.map((product,id) => {
            const div = document.createElement("div");
            const productBtn = document.createElement("button");
            productBtn.textContent = "Add to Cart";
            div.innerHTML = `
            <img src = ${product.thumbnail}>
            <p>${product.title}</p>
            <p>$${product.price}</p>
            
           
            

            `

            productBtn.addEventListener("click", () => {
                const cartProduct = {
                    id: product.id,
                    title: product.title,
                    price: product.price,
                    thumbnail: product.thumbnail
                    
                }
                

                cart.push(cartProduct);
                localStorage.setItem("cart", JSON.stringify(cart));

            });
            div.appendChild(productBtn);
            products.appendChild(div);
    
            });
        }
       



window.addEventListener("DOMContentLoaded", getAllProducts);

        
