import React, { useEffect, useState } from 'react';
import { FaSearch, FaShoppingBag } from 'react-icons/fa';
import { Link } from 'react-router-dom';
import AOS from 'aos';
import 'aos/dist/aos.css';
import '../assets/style/style.css';
import icon from '../assets/images/logo.png';

function Track() {
  useEffect(() => {
    AOS.init({ duration: 1000, once: true });
  }, []);

  const mockOrderData = {
    orderId: "BOOK123456",
    status: "Shipped",
    steps: ["Confirmed", "Packed", "Shipped", "Out for Delivery", "Delivered"],
    estimatedDelivery: "2025-08-12",
    items: [
      { title: "Atomic Habits", qty: 1 },
      { title: "The Alchemist", qty: 2 },
    ],
  };

  const [orderId, setOrderId] = useState("");
  const [order, setOrder] = useState(null);

  const handleTrack = () => {
    if (orderId === "BOOK123456") {
      setOrder(mockOrderData);
    } else {
      alert("Order not found!");
      setOrder(null);
    }
  };

  return (
    <>
      {/* Navbar */}
      <nav className="navbar navbar-expand-lg px-3" style={{ backgroundColor: 'black' }}data-aos="flip-right">
        <div className="container-fluid">
          <Link className="navbar-brand text-white" to="/">COMIC VAULT</Link>
          <Link to="/">
            <img src={icon} alt="logo" style={{ width: '50px', height: '50px', borderRadius: '10px' }} />
          </Link>
          <button className="navbar-toggler bg-white" type="button" data-bs-toggle="collapse" data-bs-target="#mainNavbar">
            <span className="navbar-toggler-icon"></span>
          </button>

          <div className="collapse navbar-collapse justify-content-end" id="mainNavbar">
            <ul className="navbar-nav">
              <li className="nav-item mx-2"><Link to="/" className="nav-link text-white">HOME</Link></li>
              <li className="nav-item mx-2"><Link to="/comic" className="nav-link text-white">COMIC HUB</Link></li>
              <li className="nav-item mx-2"><Link to="/abo" className="nav-link text-white">ABOUT US</Link></li>
              <li className="nav-item mx-2"><Link to="/contact" className="nav-link text-white">GET IN TOUCH</Link></li>
              <li className="nav-item mx-2"><Link to="/track" className="nav-link text-white">TRACK AN ORDER</Link></li>
              <li className="nav-item mx-2"><Link to="/sign" className="nav-link text-white">REGISTER / LOGIN</Link></li>
            </ul>
            <div className="d-flex gap-3 align-items-center justify-content-center" >
            <FaSearch style={{ cursor: 'pointer' }} />
            <FaShoppingBag style={{ cursor: 'pointer' }} />
          </div>
          </div>

          
        </div>
      </nav>

      {/* Order Tracking Section */}
      <div className="container my-5 track-container" >
        <h2 className="mb-4"  data-aos="flip-right">📦 Track My Order</h2>
        <div className="mb-3" data-aos="fade-right">
          <input
            type="text"
            className="form-control"
            placeholder="Enter your Order ID"
            value={orderId}
            onChange={(e) => setOrderId(e.target.value)}
          />
        </div>
        <button className="btn btn-dark mb-4" onClick={handleTrack} data-aos="flip-right">Track Order</button>

        {order && (
          <div className="order-details border p-4 rounded shadow-sm">
            <h4>Order ID: {order.orderId}</h4>
            <p>Estimated Delivery: {order.estimatedDelivery}</p>

            <div className="steps d-flex justify-content-between my-4">
              {order.steps.map((step, index) => (
                <div
                  key={index}
                  className={`step text-center px-2 ${order.steps.indexOf(order.status) >= index ? "active" : ""}`}
                  style={{
                    borderBottom: '2px solid gray',
                    paddingBottom: '5px',
                    fontWeight: order.steps.indexOf(order.status) >= index ? 'bold' : 'normal',
                    color: order.steps.indexOf(order.status) >= index ? 'green' : 'gray'
                  }}
                >
                  {step}
                </div>
              ))}
            </div>

            <h5>Books in your order:</h5>
            <ul>
              {order.items.map((item, index) => (
                <li key={index}>
                  {item.title} — Qty: {item.qty}
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>

      {/* Footer */}
      <footer className="bg-dark text-white mt-5">
        <div className="footer-content p-4 d-flex justify-content-around flex-wrap"data-aos="slide-right">
          <div className="footer-links">
            <h3>COMIC VAULT</h3>
            <ul>
              <li><Link to="/" className="text-white">Home</Link></li>
              <li><Link to="/comic" className="text-white">Store</Link></li>
              <li><Link to="/abo" className="text-white">About us</Link></li>
              <li><Link to="/contact" className="text-white">Find A Store</Link></li>
              <li><a href="#" className="text-white">Store Locator</a></li>
            </ul>
          </div>

          

          <div className="footer-links">
            <h3>SUPPORT</h3>
            <ul>
              <li><a href="#" className="text-white">Refund Policy</a></li>
              <li><a href="#" className="text-white">Shipping Policy</a></li>
              <li><a href="#" className="text-white">Track By Order</a></li>
              <li><a href="#" className="text-white">Privacy Policy</a></li>
              <li><a href="#" className="text-white">Terms & Conditions</a></li>
            </ul>
          </div>

          <div className="footer-links">
            <h3>DEVELOPERS</h3>
            <ul>
              <li><a href="#" className="text-white">Support</a></li>
              <li><a href="#" className="text-white">Press</a></li>
              <li><a href="#" className="text-white">Legal</a></li>
              <li><a href="#" className="text-white">FAQs</a></li>
              <li><a href="#" className="text-white">Careers</a></li>
            </ul>
          </div>

          <div className="footer-links">
            <h4 className="mb-3">Subscribe to Newsletter</h4>
            <p className="mb-3">Get latest offers & trends in your inbox.</p>
            <form className="d-flex flex-column flex-sm-row gap-2">
              <input type="email" className="form-control" placeholder="Enter your email" required />
              <button className="btn btn-danger">Subscribe</button>
            </form>
          </div>
        </div>

        <div className="footer-bottom"data-aos="flip-right">
          <div className="icons"data-aos="flip-right">
            <i className="bi bi-facebook"></i>
            <i className="bi bi-linkedin"></i>
            <i className="bi bi-pinterest"></i>
            <i className="bi bi-whatsapp"></i>
            <i className="bi bi-instagram"></i>
          </div>
          <p className="mb-0">COMIC VAULT &copy; 2025 All rights reserved.</p>
        </div>
      </footer>
    </>
  );
}

export default Track;
