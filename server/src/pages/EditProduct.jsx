import { useState, useEffect } from "react"
import { updateProduct, getProducts } from "../api/productApi"
import { useParams, useNavigate } from "react-router-dom"

function EditProduct() {

    const { id } = useParams()
    const navigate = useNavigate()

    const [name, setName] = useState("")
    const [description, setDescription] = useState("")
    const [price, setPrice] = useState("")
    const [category, setCategory] = useState("")
    const [stock, setStock] = useState("")
    const [loading, setLoading] = useState(false)
    const [fetching, setFetching] = useState(true)

    useEffect(() => {
        fetchProduct()
    }, [])

    const fetchProduct = async () => {
        try {
            const res = await getProducts()
            const product = res.data.find(p => p._id === id)
            if (product) {
                setName(product.name)
                setDescription(product.description)
                setPrice(product.price)
                setCategory(product.category)
                setStock(product.stock)
            }
        } catch (error) {
            console.log(error)
        } finally {
            setFetching(false)
        }
    }

    const handleSubmit = async (e) => {
        e.preventDefault()
        setLoading(true)
        try {
            await updateProduct(id, { name, description, price, category, stock })
            alert("Product Updated")
            navigate("/products")
        } catch (error) {
            console.log(error)
        } finally {
            setLoading(false)
        }
    }

    if (fetching) {
        return (
            <div className="page-wrapper">
                <div style={{ color: 'var(--text-muted)', fontSize: '14px' }}>Loading product...</div>
            </div>
        )
    }

    return (
        <>
            <div className="page-wrapper">

                <button className="back-btn" onClick={() => navigate("/products")}>
                    ← Back to Products
                </button>

                <div className="form-page-header">
                    <div className="edit-badge">Editing</div>
                    <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '30px', fontWeight: '800', letterSpacing: '-1px', color: 'var(--text)', marginBottom: '6px' }}>
                        Edit Product
                    </h2>
                    <p style={{ fontSize: '14px', color: 'var(--text-muted)' }}>
                        Update the details for this product.
                    </p>
                </div>

                <div className="form-card">
                    <form onSubmit={handleSubmit}>
                        <div className="form-grid">

                            <div className="form-group full-width">
                                <label className="form-label">Product Name</label>
                                <input
                                    className="form-input"
                                    type="text"
                                    value={name}
                                    onChange={(e) => setName(e.target.value)}
                                    placeholder="Product Name"
                                />
                            </div>

                            <div className="form-group full-width">
                                <label className="form-label">Description</label>
                                <textarea
                                    className="form-textarea"
                                    value={description}
                                    onChange={(e) => setDescription(e.target.value)}
                                    placeholder="Description"
                                />
                            </div>

                            <div className="form-group">
                                <label className="form-label">Price (PKR)</label>
                                <input
                                    className="form-input"
                                    type="number"
                                    value={price}
                                    onChange={(e) => setPrice(e.target.value)}
                                    placeholder="Price"
                                />
                            </div>

                            <div className="form-group">
                                <label className="form-label">Category</label>
                                <input
                                    className="form-input"
                                    type="text"
                                    value={category}
                                    onChange={(e) => setCategory(e.target.value)}
                                    placeholder="Category"
                                />
                            </div>

                            <div className="form-group">
                                <label className="form-label">Stock</label>
                                <input
                                    className="form-input"
                                    type="number"
                                    value={stock}
                                    onChange={(e) => setStock(e.target.value)}
                                    placeholder="Stock"
                                />
                            </div>

                        </div>

                        <button type="submit" className="update-btn" disabled={loading}>
                            {loading ? "Updating..." : "Save Changes"}
                        </button>

                    </form>
                </div>

            </div>
        </>
    )

}

export default EditProduct