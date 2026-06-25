import { allProducts } from "../../data/product";
import { Link } from "react-router-dom";

function ProductList({ filtertype, title, description }) {
  const getfilterproductList = () => {
    if (filtertype == "all") {
      return allProducts;
    } else {
      return allProducts.filter((product) => product.category == filtertype);
    }
  };

  return (
    <div className="py-2">
      <h2>{title}</h2>
      <p> {description}</p>

      <div className="mt-3">
        {getfilterproductList().map((product) => {
          return (
            <div key={product.id} className="border rounded p-3 mb-3">
              <h3>{product.name}</h3>
              <p>Price: ${product.price}</p>
              <p>Category: ${product.category}</p>
              <Link
                to={`/products/item/${product.id}`}
                className="btn btn-outline-success"
              >
                View Details
              </Link>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default ProductList;
