import ProductCard from "./product_card";
import products from "../data/product";
function Productlist() {
    return (
        <div>
            <h1>Our Products</h1>

            {products.map(product => (
                <ProductCard
                  key={product.id}
                  name={product.name}
                  price={product.price}
                  inStock={product.inStock}
                  />
            ))}
        </div>
    );
}

export default Productlist;