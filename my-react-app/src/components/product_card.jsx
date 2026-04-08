import styles from "./ProductCard.module.css";
import "./product.css";

function ProductCard({name="unknown", price="0", inStock=false}) {
    return (
        <div className="card">
            <h2>{name}</h2>
            <p>Price: ${price}</p>
            <p>{inStock ? "Avalable" : "Out of Stock"}</p>
        </div>
    );
}

export default ProductCard;