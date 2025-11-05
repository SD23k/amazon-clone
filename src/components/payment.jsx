//payment page
import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import axios from "axios";

const HandlePayment = () => {
  const { id } = useParams();
  const [Product, setProduct] = useState(null);

  useEffect(() => {
    axios
      .get(`http://localhost:5000/api/products/${id}`)
      .then((res) => {
        setProduct(res.data);
      })
      .catch((err) => {
        console.error(err);
      });
  }, [id]);

  if (!Product) return <div>Product not found</div>;
  return (
    <div className="payment-container">
      <div className="payment-page">
        <h2 style={{ textAlign: "center", color: "#13202d" }}>
          Payment for {Product.title}
        </h2>
        <div className="payment-image">
          <img src={Product.image} alt={Product.title} />
        </div>
        <p style={{ marginTop: "3rem" }}>Price: ₹{Product.price}</p>
      </div>
      <form className="payment-form">
        <h3>Payment Information</h3>
        <div className="payment-address">
          <label htmlFor="customerAddress">Address:</label>
          <input type="text" id="customerAddress" required />
        </div>
        <div className="payment-name">
          <label htmlFor="customerName">Name on Card :</label>
          <input type="text" id="customerName" required />
        </div>

        <div className="payment-card-number">
          <label htmlFor="expiryDate">Expiry Date :</label>
          <input type="text" id="expiryDate" placeholder="MM/YY" required />
        </div>
        <div className="payment-cvv">
          <label htmlFor="cvv">CVV :</label>
          <input type="text" id="cvv" required />
        </div>
        <button type="submit">Pay Now</button>
      </form>
    </div>
  );
};
export default HandlePayment;
