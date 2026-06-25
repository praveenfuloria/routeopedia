import { useParams, Link, useNavigate } from "react-router-dom";
import { allProducts } from "../../data/product";

function ProductDetails() {
  const { id } = useParams();
  const product = allProducts.find((p) => p.id == parseInt(id));
  const navigateToSamePage = useNavigate();

  function handleBackButton() {
    navigateToSamePage(-1);
  }
  if (!product) {
    return (
      <div className="m-3 p-3 border">
        <h1>Product Not Found</h1>
        <p>Product with id {id} does not exist</p>
        <Link to="/products" className="btn btn-outline-success my-2">
          Back to Products
        </Link>
      </div>
    );
  }

  return (
    <div className="m-3 p-3 border">
      <button
        onClick={handleBackButton}
        className="btn btn-outline-success my-2"
      >
        Back to Products
      </button>
      <h1>{product.name}</h1>
      <p> Price: ${product.price}</p>
      <p> Category: {product.category}</p>
      <p>Dynamic Route with Id: {id}</p>
    </div>
  );
}

export default ProductDetails;
