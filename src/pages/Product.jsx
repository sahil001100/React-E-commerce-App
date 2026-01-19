import { use } from "react";
import { useParams } from "react-router-dom";
import { products } from "../data/Products";
import { useDispatch } from "react-redux";
import {addToCart} from "../Features/Cart/cartSlice";
function Product(){
    const {id} = useParams();
    const dispatch = useDispatch();
    const product = products.find(p => p.id === parseInt(id));
    if(!product) return <h2>Product not found</h2>;
    return(
        <div>
            <h2>{product.name}</h2>
            <p>${product.price}</p>
            <button onClick={() => dispatch(addToCart(product))}>Add to Cart</button>
        </div>
    );

}

export default Product;