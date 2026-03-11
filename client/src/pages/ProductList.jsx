import { useEffect, useState } from "react"
import { getProducts, deleteProduct } from "../api/productApi"
import { Link } from "react-router-dom"

function ProductList() {

    const [products, setProducts] = useState([])
    const [loading, setLoading] = useState(true)
    const [deletingId, setDeletingId] = useState(null)
    const [search, setSearch] = useState("")

    useEffect(() => {
        fetchProducts()
    }, [])

    const fetchProducts = async () => {
        try {
            const res = await getProducts()
            setProducts(res.data)
        } catch (error) {
            console.log(error)
        } finally {
            setLoading(false)
        }
    }

    const handleDelete = async (id) => {
        if (!confirm("Are you sure you want to delete this product?")) return
        setDeletingId(id)
        try {
            await deleteProduct(id)
            fetchProducts()
        } catch (error) {
            console.log(error)
        } finally {
            setDeletingId(null)
        }
    }

    const filtered = products.filter(p =>
        p.name.toLowerCase().includes(search.toLowerCase()) ||
        p.category?.toLowerCase().includes(search.toLowerCase())
    )

    return (
        <>
            <div className="page-wrapper">

                <div className="list-header">
                    <div className="list-header-left">
                        <h2>Products</h2>
                        <p>{products.length} item{products.length !== 1 ? 's' : ''} in catalog</p>
                    </div>
                    <div className="list-header-right">
                        <input
                            className="search-input"
                            type="text"
                            placeholder="Search products..."
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                        />
                        <Link to="/add-product" className="add-btn-link">+ Add Product</Link>
                    </div>
                </div>

                {loading ? (
                    <div className="products-grid">
                        {[1, 2, 3].map(i => (
                            <div className="skeleton-card" key={i}>
                                <div className="skeleton-img"></div>
                                <div className="skeleton-body">
                                    <div className="skeleton-line" style={{ width: '40%' }}></div>
                                    <div className="skeleton-line" style={{ width: '70%' }}></div>
                                    <div className="skeleton-line" style={{ width: '55%' }}></div>
                                </div>
                            </div>
                        ))}
                    </div>
                ) : filtered.length === 0 ? (
                    <div className="empty-state">
                        <span className="empty-icon">📦</span>
                        <p>{search ? "No products match your search." : "No products found."}</p>
                        <Link to="/add-product" className="add-btn-link">Add your first product</Link>
                    </div>
                ) : (
                    <div className="products-grid">
                        {filtered.map((item) => (
                            <div className="product-card" key={item._id}>

                                <div className="product-img-wrap">
                                    {item.images?.[0] ? (
                                        <img
                                            src={`http://localhost:5000/uploads/${item.images[0]}`}
                                            alt={item.name}
                                        />
                                    ) : (
                                        <span className="img-placeholder">🖼️</span>
                                    )}
                                </div>

                                <div className="product-body">
                                    <div className="product-category">{item.category}</div>
                                    <div className="product-name">{item.name}</div>
                                    <div className="product-desc">{item.description}</div>

                                    <div className="product-meta">
                                        <div className="product-price">Rs. {Number(item.price).toLocaleString()}</div>
                                        <span className={`product-stock ${item.stock > 5 ? 'stock-ok' : 'stock-low'}`}>
                                            {item.stock > 0 ? `${item.stock} in stock` : 'Out of stock'}
                                        </span>
                                    </div>

                                    <div className="product-actions">
                                        <Link to={`/edit/${item._id}`} className="edit-btn">Edit</Link>
                                        <button
                                            className="delete-btn"
                                            onClick={() => handleDelete(item._id)}
                                            disabled={deletingId === item._id}
                                        >
                                            {deletingId === item._id ? "Deleting..." : "Delete"}
                                        </button>
                                    </div>
                                </div>

                            </div>
                        ))}
                    </div>
                )}

            </div>
        </>
    )

}

export default ProductList