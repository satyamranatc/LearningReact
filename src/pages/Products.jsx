import React,{useState} from 'react'
export default function Products() 
{
 
    let [products,setProducts] = useState([
        {
            id:1,
            name:"Dell Laptop 7541",
            price:230000,
            poster:"https://vsprod.vijaysales.com/media/catalog/product/2/3/235154_1.jpg?optimize=medium&fit=bounds&height=500&width=500"
        },
        {
            id:2,
            name:"Dell Laptop 7541",
            price:230000,
            poster:"https://vsprod.vijaysales.com/media/catalog/product/2/3/235154_1.jpg?optimize=medium&fit=bounds&height=500&width=500"
        },
        {
            id:1,
            name:"Dell Laptop 7541",
            price:230000,
            poster:"https://vsprod.vijaysales.com/media/catalog/product/2/3/235154_1.jpg?optimize=medium&fit=bounds&height=500&width=500"
        },
        {
            id:2,
            name:"Dell Laptop 7541",
            price:230000,
            poster:"https://vsprod.vijaysales.com/media/catalog/product/2/3/235154_1.jpg?optimize=medium&fit=bounds&height=500&width=500"
        },
        {
            id:1,
            name:"Dell Laptop 7541",
            price:230000,
            poster:"https://vsprod.vijaysales.com/media/catalog/product/2/3/235154_1.jpg?optimize=medium&fit=bounds&height=500&width=500"
        },
        {
            id:2,
            name:"Dell Laptop 7541",
            price:230000,
            poster:"https://vsprod.vijaysales.com/media/catalog/product/2/3/235154_1.jpg?optimize=medium&fit=bounds&height=500&width=500"
        },
        {
            id:1,
            name:"Dell Laptop 7541",
            price:230000,
            poster:"https://vsprod.vijaysales.com/media/catalog/product/2/3/235154_1.jpg?optimize=medium&fit=bounds&height=500&width=500"
        },
        {
            id:2,
            name:"Dell Laptop 7541",
            price:230000,
            poster:"https://vsprod.vijaysales.com/media/catalog/product/2/3/235154_1.jpg?optimize=medium&fit=bounds&height=500&width=500"
        },
        {
            id:1,
            name:"Dell Laptop 7541",
            price:230000,
            poster:"https://vsprod.vijaysales.com/media/catalog/product/2/3/235154_1.jpg?optimize=medium&fit=bounds&height=500&width=500"
        },
        {
            id:2,
            name:"Dell Laptop 7541",
            price:230000,
            poster:"https://vsprod.vijaysales.com/media/catalog/product/2/3/235154_1.jpg?optimize=medium&fit=bounds&height=500&width=500"
        },
        {
            id:3,
            name:"Dell Laptop 7541",
            price:230000,
            poster:"https://vsprod.vijaysales.com/media/catalog/product/2/3/235154_1.jpg?optimize=medium&fit=bounds&height=500&width=500"
        },
        {
            id:4,
            name:"Dell Laptop 7541",
            price:230000,
            poster:"https://vsprod.vijaysales.com/media/catalog/product/2/3/235154_1.jpg?optimize=medium&fit=bounds&height=500&width=500"
        },
        {
            id:5,
            name:"Dell Laptop 7541",
            price:230000,
            poster:"https://vsprod.vijaysales.com/media/catalog/product/2/3/235154_1.jpg?optimize=medium&fit=bounds&height=500&width=500"
        },
        {
            id:6,
            name:"Dell Laptop 7541",
            price:230000,
            poster:"https://vsprod.vijaysales.com/media/catalog/product/2/3/235154_1.jpg?optimize=medium&fit=bounds&height=500&width=500"
        },
        {
            id:7,
            name:"Dell Laptop 7541",
            price:230000,
            poster:"https://vsprod.vijaysales.com/media/catalog/product/2/3/235154_1.jpg?optimize=medium&fit=bounds&height=500&width=500"
        },

    ]);


    return (
        <div>
            <div className='p-6 text-3xl'  id="Header">
                <h2>Products</h2>
            </div>

            <div className='flex px-2 py-2 items-center justify-evenly flex-wrap gap-2' id="ProductGrid">
                {
                    products.map((e)=>(
                        <div className='w-1/6 h-[350px] bg-slate-100 rounded-2xl' >
                            <img className='cover w-full h-[60%]' src={e.poster} alt={e.name} />
                            <h2 className='ml-2 mt-2' >{e.name}</h2>
                            <p className='mt-2 ml-2' >{e.price}</p>
                            <button className='mt-6 ml-2 px-3 py-1 text-sm rounded-4xl bg-emerald-500 text-white ' >Add To Cart</button>
                        </div>
                    ))
                }
            </div>

        </div>
    )
}
