import { Link } from "react-router-dom";

function ProductCard({ product }){
    return(
        <div>
            <h3>{product.name}</h3>
            <p>{product.description}</p>
            <Link to={`/product/${product.id}`}>View Details</Link>
        </div>
    );
}
 export default ProductCard;
 