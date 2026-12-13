
import { useState, useEffect } from 'react';
import { GetAllproduct } from './services/Productsservice';

function CreateInvoice() {

  const [products, setproducts] = useState([]);

  const [customer, setCustomer] = useState({
    customerName: "",
    customerPhone: "",
    customerGSTIN: "",
    customerState: ""
  });
  const [selectedProduct, setSelectedProduct] = useState("");
  const [quantity, setQuantity] = useState(1);
  const [items, setItems] = useState([]);
  const AddItem = () => {
    const product = products.find(
      (p) => p._id === selectedProduct
    );

    if (!product) {
      alert("Please select a product");
      return;
    }

    if (Number(quantity) <= 0) {
      alert("Quantity must be greater than zero");
      return;
    }

    if (Number(quantity) > product.stockQuantity) {
      alert("Insufficient stock available");
      return;
    }

    const newItem = {
      product: product._id,
      productName: product.productName,
      quantity: Number(quantity),
      price: Number(product.sellingPrice),
      gstRate: Number(product.gstRate),
      taxableAmount: Number(product.sellingPrice) * Number(quantity),
      gstAmount:
        Number(product.sellingPrice) *
        Number(quantity) *
        Number(product.gstRate) / 100,
      totalAmount:
        Number(product.sellingPrice) *
        Number(quantity) *
        (1 + Number(product.gstRate) / 100)
    };

    setItems([...items, newItem]);
    setSelectedProduct("");
    setQuantity(1);
  };
  const DeleteItem = (id) => {
    setItems(
      items.filter((item) => item.product !== id)
    );
  };
  useEffect(() => {
    const Loadproducts = async () => {
      try {
        const res = await GetAllproduct();
        setproducts(res.data);
      } catch (error) {
        console.log(error);
      }
    };

    Loadproducts();
  }, []);

  const Handlechange = (e) => {
    setCustomer({
      ...customer,
      [e.target.name]: e.target.value
    });
  };

  return (
    <div className="container-fluid">

      <div className="mb-4">
        <h3 className="fw-bold">Create Invoice</h3>
        <p className="text-muted">
          Create a new GST invoice for your customer.
        </p>
      </div>

      <div className="card border-0 shadow-sm">
        <div className="card-body p-4">

          <h5 className="fw-bold mb-3">Customer Details</h5>

          <div className="row g-3">

            <div className="col-md-6">
              <label className="form-label">Customer Name</label>
              <input
                type="text"
                className="form-control"
                name="customerName"
                value={customer.customerName}
                onChange={Handlechange}
                placeholder="Enter customer name"
              />
            </div>

            <div className="col-md-6">
              <label className="form-label">Phone Number</label>
              <input
                type="text"
                className="form-control"
                name="customerPhone"
                value={customer.customerPhone}
                onChange={Handlechange}
                placeholder="Enter phone number"
              />
            </div>

            <div className="col-md-6">
              <label className="form-label">Customer GSTIN</label>
              <input
                type="text"
                className="form-control"
                name="customerGSTIN"
                value={customer.customerGSTIN}
                onChange={Handlechange}
                placeholder="Enter GSTIN"
              />
            </div>

            <div className="col-md-6">
              <label className="form-label">Customer State</label>
              <select
                className="form-select"
                name="customerState"
                value={customer.customerState}
                onChange={Handlechange}
              >
                <option value="">Select State</option>
                <option value="Gujarat">Gujarat</option>
                <option value="Maharashtra">Maharashtra</option>
                <option value="Rajasthan">Rajasthan</option>
                <option value="Delhi">Delhi</option>
              </select>
            </div>

          </div>

        </div>
      </div>
      <div className="card border-0 shadow-sm mt-4">
        <div className="card-body p-4">

          <h5 className="fw-bold mb-3">Select Products</h5>

          <div className="row g-3 align-items-end">

            <div className="col-md-6">
              <label className="form-label">Select Product</label>

              <select
                className="form-select"
                value={selectedProduct}
                onChange={(e) => setSelectedProduct(e.target.value)}
              >
                <option value="">Choose Product</option>

                {products.map((product) => (
                  <option key={product._id} value={product._id}>
                    {product.productName} - ₹{product.sellingPrice}
                  </option>
                ))}
              </select>
            </div>

            <div className="col-md-3">
              <label className="form-label">Quantity</label>

              <input
                type="number"
                min="1"
                className="form-control"
                value={quantity}
                onChange={(e) => setQuantity(e.target.value)}
              />
            </div>

            <div className="col-md-3">
              <button
                type="button"
                className="btn btn-primary w-100"
                onClick={AddItem}
              >
                <i className="bi bi-plus-circle me-2"></i>
                Add Product
              </button>
            </div>

          </div>
        </div>
      </div>
      <div className="card border-0 shadow-sm mt-4">
        <div className="card-body p-4">

          <h5 className="fw-bold mb-3">Invoice Items</h5>

          <div className="table-responsive">
            <table className="table table-hover align-middle">

              <thead className="table-light">
                <tr>
                  <th>Product</th>
                  <th>Quantity</th>
                  <th>Price</th>
                  <th>GST</th>
                  <th>Taxable Amount</th>
                  <th>Total</th>
                  <th>Action</th>
                </tr>
              </thead>

              <tbody>
                {items.map((item, index) => (
                  <tr key={index}>
                    <td>{item.productName}</td>
                    <td>{item.quantity}</td>
                    <td>₹{item.price.toLocaleString("en-IN")}</td>
                    <td>{item.gstRate}%</td>
                    <td>₹{item.taxableAmount.toLocaleString("en-IN")}</td>
                    <td>₹{item.totalAmount.toLocaleString("en-IN")}</td>
                    <td>
                      <button
                        className="btn btn-sm btn-outline-danger"
                        onClick={() => DeleteItem(item.product)}
                      >
                        <i className="bi bi-trash"></i>
                      </button>
                    </td>
                  </tr>
                ))}

                {items.length === 0 && (
                  <tr>
                    <td colSpan="6" className="text-center text-muted py-4">
                      No products added yet.
                    </td>
                  </tr>
                )}
              </tbody>

            </table>
          </div>
        </div>
      </div>
    </div>
  );
}

export default CreateInvoice;
