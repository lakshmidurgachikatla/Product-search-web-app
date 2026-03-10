

    let data =[]
          fetch('https://fakestoreapi.com/products')
            .then(res=>res.json())
            .then(json=>{
                data = json;
             console.log(data)
          }  )

     let RootElement = document.querySelector('.photos')

document.querySelector('#inputtype').addEventListener('keyup',()=>{
    
   let searchbar = document.querySelector('#inputtype').value;

   let reservedarray = [];
   reservedarray = data.filter(product=> String(product.title).includes(searchbar))
    rendering(reservedarray)
})

function rendering(products){
    document.querySelectorAll('.photo').forEach(prod=>{
        prod.remove()

    })
    products.forEach(product =>{
        renderSingleproduct(product)
    })
}

function renderSingleproduct(product){
    let resultDiv = document.createElement('div')
    resultDiv.classList = 'photo'
    let resultimage = document.createElement('img')
    let resultTitle = document.createElement('h4')
    let resultPrice = document.createElement('p')
    let BuyButton = document.createElement('button')

resultimage.src = product.image;
resultTitle.innerText = product.title;
resultPrice.innerText = product.price;
BuyButton.innerText = 'BUYNOW!';

resultDiv.appendChild(resultimage)
resultDiv.appendChild(resultTitle)
resultDiv.appendChild(resultPrice)
resultDiv.appendChild(BuyButton)
RootElement.appendChild(resultDiv)
}

