import React from "react";
import products from "./products";
import "./App.css";

function App() {
  return (
    <div className="container mt-5">
      <h1 className="text-center mb-4">Products</h1>
      <div className="row">
        {products.map((p) => (
          <div key={p.id} className="col-md-4 mb-3">
            <div className="card h-100">
              <img src={p.image} alt={p.name} className="card-img-top" />
              <div className="card-body">
                <h5 className="card-title">{p.name}</h5>
                <p className="card-text">{p.description}</p>
                <p className="card-text fw-bold">${p.price}</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Footer Section */}
      <footer className="footer mt-5">
        <p>
          Contact: <strong>Tel:</strong> +254 757 179 712 |{" "}
          <strong>Email:</strong> mwasjoh5479@gmail.com
        </p>

        <div className="social-links">
          <a
            href="https://www.linkedin.com/in/john-mwangi-7456a289/"
            target="_blank"
            rel="noopener noreferrer"
            className="social-link linkedin"
          >
            <i className="fab fa-linkedin"></i> LinkedIn
          </a>
          <a
            href="https://github.com/Educare-hub"
            target="_blank"
            rel="noopener noreferrer"
            className="social-link github"
          >
            <i className="fab fa-github"></i> GitHub
          </a>
        </div>

        <p>© {new Date().getFullYear()} SmartMarket Kenya. All Rights Reserved.</p>
      </footer>
    </div>
  );
}
export default App;