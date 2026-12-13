
import { useEffect, useState } from 'react'
import { GetAllproduct } from './services/Productsservice';

function Dashboard() {
  const [products, setproducts] = useState([]);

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
    }
    Loadproducts();
  }, []);
  const TotalSellingprice = products.reduce((total, product) =>
    total + Number(product.sellingPrice || 0) * Number(product.stockQuantity || 0), 0
  ).toLocaleString("en-IN");
  const TotalInventoryInvestment = products.reduce((total, product) =>
    total + Number(product.purchasePrice || 0) * Number(product.stockQuantity || 0), 0
  ).toLocaleString("en-IN");
  return (
    <div className="container-fluid py-4 px-4 bg-light min-vh-100">

      {/* Header */}
      <div className="d-flex justify-content-between align-items-center mb-4">
        <div>
          <h2 className="fw-bold mb-1">Product Dashboard</h2>
          <p className="text-secondary mb-0">
            Manage and monitor your inventory products.
          </p>
        </div>

        <div className="badge bg-primary fs-6 px-3 py-2">
          Total Products: {products.length}
        </div>
      </div>

      {/* Summary Cards */}
      <div className="row g-3 mb-4">

        <div className="col-md-4">
          <div className="card border-0 shadow-sm rounded-4">
            <div className="card-body p-4">
              <p className="text-secondary mb-2">Total Products</p>
              <h3 className="fw-bold mb-0">{products.length}</h3>
              <small className="text-success">Registered products</small>
            </div>
          </div>
        </div>

        <div className="col-md-4">
          <div className="card border-0 shadow-sm rounded-4">
            <div className="card-body p-4">
              <p className="text-secondary mb-2">Total Selling Value</p>
              <h3 className="fw-bold mb-0">
                {TotalSellingprice}
              </h3>
              <small className="text-primary">Current stock value at selling price</small>
            </div>
          </div>
        </div>

        <div className="col-md-4">
          <div className="card border-0 shadow-sm rounded-4">
            <div className="card-body p-4">
              <p className="text-secondary mb-2">Total Inventory Investment</p>
              <h3 className="fw-bold mb-0">
                {TotalInventoryInvestment}
              </h3>
              <small className="text-warning">Purchase value of current stock</small>
            </div>
          </div>
        </div>

      </div>

      {/* Product Table */}
      <div className="card border-0 shadow-sm rounded-4">

        <div className="card-header bg-white border-0 p-4">
          <h5 className="fw-bold mb-1">Product Inventory</h5>
          <p className="text-secondary mb-0">
            Complete list of available products
          </p>
        </div>

        <div className="card-body p-0">
          <div className="table-responsive">

            <table className="table table-hover align-middle mb-0">

              <thead className="table-light">
                <tr>
                  <th className="ps-4 py-3">Product Name</th>
                  <th>Category</th>
                  <th>Selling Price</th>
                  <th>Purchase Price</th>
                  <th>GST</th>
                  <th>Stock</th>
                  <th>Unit</th>
                </tr>
              </thead>

              <tbody>
                {products.map((product) => (
                  <tr key={product._id}>
                    <td className="ps-4 fw-semibold">
                      {product.productName}
                    </td>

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

                    <td>{product.stockQuantity}</td>

                    <td>{product.unit}</td>
                  </tr>
                ))}

                {products.length === 0 && (
                  <tr>
                    <td colSpan="7" className="text-center py-5 text-secondary">
                      No products available.
                    </td>
                  </tr>
                )}

              </tbody>
            </table>

          </div>
        </div>

        <div className="card-footer bg-white border-0 p-3 text-secondary">
          Showing {products.length} products
        </div>

      </div>

    </div>
  )
}

export default Dashboard;
