import { useParams } from 'react-router-dom';
import { useEffect, useState } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';

const ProductDetails = () => {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios.get(`http://localhost:5000/api/products/${id}`)
      .then(res => {
        setProduct(res.data);
        setLoading(false);
      })
      .catch(err => {
        console.error(err);
        setLoading(false);
      });
  }, [id]);

  if (loading) return <div>Loading...</div>;
  if (!product) return <div>Product not found</div>;

  return (
    < div className="Product-Details">
      <h2 className='Product-title'>{product.title}</h2>
      <img className='Product-image' src={product.image} alt={product.name} />
      <p className='Product-description'>{product.title}</p>
      <span className='Product-price'>₹{product.price}</span>
      <Link to={`/Payment/${product._id}`}><button className='Product-buy-btn'>Buy now</button></Link>
    </div>
  );
};

export default ProductDetails;
