import { useParams } from 'react-router-dom'
import products from './data/products'

function ProductScreen() {
  const { id } = useParams()

  const product = products.find(
    (p) => String(p._id) === id
  )

  if (!product) {
    return (
      <div className="container my-5">
        <h2 className="section-title">Product not found</h2>
      </div>
    )
  }

  return (
    <div className="container my-5">
      <div className="row align-items-center g-4">
        <div className="col-12 col-md-6">
          <img
            src={product.image}
            alt={product.name}
            className="img-fluid rounded shadow-sm"
          />
        </div>

        <div className="col-12 col-md-6">
          <h1 className="section-title">{product.name}</h1>

          <p className="section-subtitle my-3">
            {product.description}
          </p>

          <h3 className="fw-bold" style={{ color: '#8b642e' }}>
            ₱{product.price.toFixed(2)}
          </h3>
        </div>
      </div>
    </div>
  )
}

export default ProductScreen
