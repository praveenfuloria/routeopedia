import ProductList from "../ProductList";

function AllProducts() {
  return (
    <ProductList
      filtertype="all"
      title="All Product"
      description="Complete Product Catalog"
    />
  );
}

export default AllProducts;
