import Rating from './Rating'
import { Link } from 'react-router-dom'

function Product({ product }) {
  return (
    <Link
      to={`/product/${product._id}`}
      className="text-decoration-none text-reset"
    >
      <div className="card my-3 shadow-sm h-100">
        <img
          className="card-img-top"
          src={product.image}
          alt={product.name}
          style={{
            height: '250px',
            objectFit: 'cover',
          }}
        />

        <div className="card-body">
          <Rating
            value={product.rating}
            text="Customer Reviews"
            color="#C69A52"
          />

          <p className="card-text mt-3 fw-bold">
            ₱{product.price.toFixed(2)}
          </p>

          <h5 className="card-title">{product.name}</h5>
          <p className="card-text">{product.description}</p>
        </div>
      </div>
    </Link>
  )
}

export default Product