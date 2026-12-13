
import { BrowserRouter, Routes, Route } from 'react-router-dom';

import Layout from './Layout';
import Dashboard from './Dashaboard';
import Addproduct from './Addproduct';
import DisplayProducts from './DisplayProducts';
import CreateInvoice from './createInvoice';

// Add these imports when you create these pages:
// import CreateInvoice from './CreateInvoice';
// import InvoiceHistory from './InvoiceHistory';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>

          <Route path="/" element={<Dashboard />} />
          import CreateInvoice from './CreateInvoice';

          <Route
            path="/create-invoice"
            element={<CreateInvoice />}
          />
          <Route path="/products" element={<DisplayProducts />} />

          <Route path="/add-product" element={<Addproduct />} />

          {/* Add remaining pages here */}
          {/* <Route path="/create-invoice" element={<CreateInvoice />} /> */}
          {/* <Route path="/invoices" element={<InvoiceHistory />} /> */}

        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
