
import { createproduct } from './services/Productsservice';
import { useState } from 'react';
import { toast } from 'react-toastify';

function Addproduct() {
  const [data, setData] = useState({
    productName: "",
    productCode: "",
    category: "",
    sellingPrice: "",
    purchasePrice: "",
    gstRate: "",
    stockQuantity: "",
    unit: ""
  });

  const Handlechange = (e) => {
    setData({
      ...data,
      [e.target.name]: e.target.value
    });
  };

  const handlesubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await createproduct(data);

      toast.success("Product added successfully!");
      console.log(response);

      setData({
        productName: "",
        productCode: "",
        category: "",
        sellingPrice: "",
        purchasePrice: "",
        gstRate: "",
        stockQuantity: "",
        unit: ""
      });

    } catch (error) {
      console.log("Full Error:", error);
      console.log("Response Data:", error.response?.data);
      console.log("Status Code:", error.response?.status);

      toast.error(
        error.response?.data?.message || error.message || "Failed to add product"
      );
    }
  };

  return (
    <div className="container-fluid bg-light min-vh-100 p-4">

      {/* Page Header */}
      <div className="d-flex justify-content-between align-items-center mb-4">
        <div>
          <h3 className="fw-bold mb-1">Add New Product</h3>
          <p className="text-muted mb-0">
            Add products to your inventory and manage GST details.
          </p>
        </div>

        <span className="badge bg-primary p-2">
          Product Management
        </span>
      </div>

      <form onSubmit={handlesubmit}>

        <div className="card border-0 shadow-sm">

          <div className="card-header bg-white p-3">
            <h5 className="fw-bold mb-1">Product Information</h5>
            <small className="text-muted">
              Enter the basic details of your product.
            </small>
          </div>

          <div className="card-body p-4">

            {/* Basic Details */}
            <h6 className="fw-bold text-primary mb-3">
              <i className="bi bi-box-seam me-2"></i>
              Basic Details
            </h6>

            <div className="row g-3">

              <div className="col-md-6">
                <label className="form-label fw-semibold">
                  Product Name
                </label>
                <input
                  type="text"
                  className="form-control"
                  placeholder="Enter product name"
                  name="productName"
                  value={data.productName}
                  onChange={Handlechange}
                  required
                />
              </div>

              <div className="col-md-6">
                <label className="form-label fw-semibold">
                  Product Code
                </label>
                <input
                  type="text"
                  className="form-control"
                  placeholder="Enter product code"
                  name="productCode"
                  value={data.productCode}
                  onChange={Handlechange}
                  required
                />
              </div>

              <div className="col-md-6">
                <label className="form-label fw-semibold">
                  Category
                </label>
                <select
                  className="form-select"
                  name="category"
                  value={data.category}
                  onChange={Handlechange}
                  required
                >
                  <option value="">Select Category</option>
                  <option value="Electronics">Electronics</option>
                  <option value="Clothing">Clothing</option>
                  <option value="Furniture">Furniture</option>
                  <option value="Other">Other</option>
                </select>
              </div>

              <div className="col-md-6">
                <label className="form-label fw-semibold">
                  Unit
                </label>
                <input
                  type="text"
                  className="form-control"
                  placeholder="Example: PCS, KG, LTR"
                  name="unit"
                  value={data.unit}
                  onChange={Handlechange}
                  required
                />
              </div>

            </div>

            <hr className="my-4" />

            {/* Pricing Details */}
            <h6 className="fw-bold text-primary mb-3">
              <i className="bi bi-currency-rupee me-2"></i>
              Pricing & Tax Details
            </h6>

            <div className="row g-3">

              <div className="col-md-4">
                <label className="form-label fw-semibold">
                  Selling Price (₹)
                </label>
                <input
                  type="number"
                  min="0"
                  className="form-control"
                  placeholder="Enter selling price"
                  name="sellingPrice"
                  value={data.sellingPrice}
                  onChange={Handlechange}
                  required
                />
              </div>

              <div className="col-md-4">
                <label className="form-label fw-semibold">
                  Purchase Price (₹)
                </label>
                <input
                  type="number"
                  min="0"
                  className="form-control"
                  placeholder="Enter purchase price"
                  name="purchasePrice"
                  value={data.purchasePrice}
                  onChange={Handlechange}
                  required
                />
              </div>

              <div className="col-md-4">
                <label className="form-label fw-semibold">
                  GST Rate
                </label>
                <select
                  className="form-select"
                  name="gstRate"
                  value={data.gstRate}
                  onChange={Handlechange}
                  required
                >
                  <option value="">Select GST</option>
                  <option value="0">0%</option>
                  <option value="5">5%</option>
                  <option value="12">12%</option>
                  <option value="18">18%</option>
                  <option value="28">28%</option>
                </select>
              </div>

              <div className="col-md-4">
                <label className="form-label fw-semibold">
                  Stock Quantity
                </label>
                <input
                  type="number"
                  min="0"
                  className="form-control"
                  placeholder="Enter stock quantity"
                  name="stockQuantity"
                  value={data.stockQuantity}
                  onChange={Handlechange}
                  required
                />
              </div>

            </div>

            <hr className="my-4" />

            {/* Actions */}
            <div className="d-flex justify-content-end gap-2">

              <button
                type="button"
                className="btn btn-light border px-4"
                onClick={() => setData({
                  productName: "",
                  productCode: "",
                  category: "",
                  sellingPrice: "",
                  purchasePrice: "",
                  gstRate: "",
                  stockQuantity: "",
                  unit: ""
                })}
              >
                Clear Form
              </button>

              <button
                type="submit"
                className="btn btn-primary px-4"
              >
                <i className="bi bi-plus-circle me-2"></i>
                Add Product
              </button>

            </div>

          </div>
        </div>

      </form>
    </div>
  );
}

export default Addproduct;
