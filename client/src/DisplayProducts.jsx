
import { useEffect, useState } from 'react';
import { Deleteproduct, GetAllproduct } from './services/Productsservice';
import { toast } from 'react-toastify';
function DisplayProducts() {
  const [products, setproducts] = useState([]);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("");
  useEffect(() => {
    const Loadproducts = async () => {
      try {
        const res = await GetAllproduct();
        console.log(res);
        setproducts(res.data);
      } catch (error) {
        console.log(error);
        console.log("error while load products");
      }
    };

    Loadproducts();
  }, []);
  const Filteredproudcts = products.filter((product) => {
    return (
      product.productName.toLowerCase().includes(search.toLowerCase()) &&
      (category === "" || product.category === category)
    );
  });
  const deleteproduct = async (id) => {
    try {
      await Deleteproduct(id);



      setproducts((prevProducts) =>
        prevProducts.filter((product) => product._id !== id)
      );
      toast.success("Product deleted successfully");
    } catch (error) {
      console.log(error);
      toast.error("Failed to delete product");
    }
  };
  return (
    <div className="container-fluid py-4 px-4 bg-light min-vh-100">
      <form class="d-flex" role="search" onSubmit={(e) => e.preventDefault()}>
        <input class="form-control me-2" type="text" placeholder="Search" aria-label="Search" value={search} onChange={(e) => setSearch(e.target.value)} />
        <button className="btn btn-outline-success me-2" type="button">Search</button>
        <select
          className="form-select me-2"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
        >
          <option value="">All Categories</option>
          <option value="Electronics">Electronics</option>
          <option value="Clothing">Clothing</option>
          <option value="Furniture">Furniture</option>
          <option value="Other">Other</option>
        </select>
      </form>
      {/* Header */}
      <div className="d-flex justify-content-between align-items-center mb-4">
        <div>
          <h3 className="fw-bold mb-1">Product Management</h3>
          <p className="text-muted mb-0">
            Manage and monitor your inventory products.
          </p>
        </div>

        <span className="badge bg-primary p-2">
          Total Products: {products.length}
        </span>
      </div>
      <nav class="navbar navbar-expand-lg bg-body-tertiary">
        <div class="container-fluid">
          <a class="navbar-brand" href="#">Product Management</a>
          <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
            <span class="navbar-toggler-icon"></span>
          </button>
          <div class="collapse navbar-collapse" id="navbarSupportedContent">
            <ul class="navbar-nav me-auto mb-2 mb-lg-0">
              <li class="nav-item">
                <a class="nav-link active" aria-current="page" href="#">Home</a>
              </li>
              <li class="nav-item">
                <a class="nav-link" href="#">Link</a>
              </li>
              <li class="nav-item dropdown">
                <a class="nav-link dropdown-toggle" href="#" role="button" data-bs-toggle="dropdown" aria-expanded="false">
                  Dropdown
                </a>
                <ul class="dropdown-menu">
                  <li><a class="dropdown-item" href="#">Action</a></li>
                  <li><a class="dropdown-item" href="#">Another action</a></li>
                  <li><a class="dropdown-item" href="#">Something else here</a></li>
                </ul>
              </li>
              <li class="nav-item">
                <a class="nav-link disabled" aria-disabled="true">Disabled</a>
              </li>
            </ul>

          </div>
        </div>
      </nav>
      {/* Product Table */}
      <div className="card border-0 shadow-sm">

        <div className="card-header bg-white p-3">
          <h5 className="fw-bold mb-0">All Products</h5>
        </div>

        <div className="card-body p-0">
          <div className="table-responsive">

            <table className="table table-hover align-middle mb-0">

              <thead className="table-light">
                <tr>
                  <th className="ps-4 py-3">Product Name</th>
                  <th>Product Code</th>
                  <th>Category</th>
                  <th>Selling Price</th>
                  <th>Purchase Price</th>
                  <th>GST</th>
                  <th>Stock</th>
                  <th>Unit</th>
                  <th>Actions</th>
                </tr>
              </thead>

              <tbody>
                {Filteredproudcts.map((product) => (
                  <tr key={product._id}>
                    <td className="ps-4 fw-semibold">
                      {product.productName}
                    </td>

                    <td>{product.productCode}</td>

                    <td>
                      <span className="badge bg-light text-dark border">
                        {product.category}
                      </span>
                    </td>

                    <td className="fw-semibold text-success">
                      ₹{Number(product.sellingPrice).toLocaleString("en-IN")}
                    </td>

                    <td>
                      ₹{Number(product.purchasePrice).toLocaleString("en-IN")}
                    </td>

                    <td>
                      <span className="badge bg-info-subtle text-info">
                        {product.gstRate}%
                      </span>
                    </td>

                    <td>
                      <span className={`badge ${product.stockQuantity <= 5
                        ? 'bg-danger'
                        : 'bg-success'
                        }`}>
                        {product.stockQuantity}
                      </span>
                    </td>

                    <td>{product.unit}</td>
                    <button
                      className="btn btn-sm btn-outline-danger"
                      onClick={() => deleteproduct(product._id)}
                    >
                      <i className="bi bi-trash"></i>
                    </button>
                  </tr>
                ))}

                {products.length === 0 && (
                  <tr>
                    <td colSpan="8" className="text-center py-5 text-secondary">
                      No products available.
                    </td>
                  </tr>
                )}

              </tbody>
            </table>

          </div>
        </div>

        <div className="card-footer bg-white border-0 p-3 text-secondary">
          Showing {Filteredproudcts.length} products
        </div>

      </div>

    </div>
  );
}

export default DisplayProducts;
