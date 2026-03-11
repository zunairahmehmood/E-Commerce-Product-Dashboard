import { useState } from "react"
import axios from "axios"

function AddProduct() {

    const [name, setName] = useState("")
    const [description, setDescription] = useState("")
    const [price, setPrice] = useState("")
    const [category, setCategory] = useState("")
    const [stock, setStock] = useState("")
    const [image, setImage] = useState(null)
    const [imagePreview, setImagePreview] = useState(null)
    const [loading, setLoading] = useState(false)

    const handleImageChange = (e) => {
        const file = e.target.files[0]
        setImage(file)
        if (file) {
            const reader = new FileReader()
            reader.onloadend = () => setImagePreview(reader.result)
            reader.readAsDataURL(file)
        }
    }

    const handleSubmit = async (e) => {
        e.preventDefault()
        setLoading(true)
        const formData = new FormData()
        formData.append("name", name)
        formData.append("description", description)
        formData.append("price", price)
        formData.append("category", category)
        formData.append("stock", stock)
        formData.append("image", image)
        try {
            await axios.post("http://localhost:5000/api/products", formData)
            alert("Product Added Successfully")
            setName(""); setDescription(""); setPrice("")
            setCategory(""); setStock(""); setImage(null); setImagePreview(null)
        } catch (error) {
            console.log(error)
        } finally {
            setLoading(false)
        }
    }

    return (
        <>
            <div className="page-wrapper">

                <div className="form-page-header">
                    <h2>Add Product</h2>
                    <p>Fill in the details to add a new product to your catalog.</p>
                </div>

                <div className="form-card">
                    <form onSubmit={handleSubmit}>
                        <div className="form-grid">

                            <div className="form-group full-width">
                                <label className="form-label">Product Name</label>
                                <input
                                    className="form-input"
                                    type="text"
                                    placeholder="e.g. Wireless Headphones"
                                    value={name}
                                    onChange={(e) => setName(e.target.value)}
                                    required
                                />
                            </div>

                            <div className="form-group full-width">
                                <label className="form-label">Description</label>
                                <textarea
                                    className="form-textarea"
                                    placeholder="Describe the product..."
                                    value={description}
                                    onChange={(e) => setDescription(e.target.value)}
                                    required
                                />
                            </div>

                            <div className="form-group">
                                <label className="form-label">Price (PKR)</label>
                                <input
                                    className="form-input"
                                    type="number"
                                    placeholder="0.00"
                                    value={price}
                                    onChange={(e) => setPrice(e.target.value)}
                                    required
                                />
                            </div>

                            <div className="form-group">
                                <label className="form-label">Category</label>
                                <input
                                    className="form-input"
                                    type="text"
                                    placeholder="e.g. Electronics"
                                    value={category}
                                    onChange={(e) => setCategory(e.target.value)}
                                    required
                                />
                            </div>

                            <div className="form-group">
                                <label className="form-label">Stock</label>
                                <input
                                    className="form-input"
                                    type="number"
                                    placeholder="0"
                                    value={stock}
                                    onChange={(e) => setStock(e.target.value)}
                                    required
                                />
                            </div>

                            <div className="form-group full-width">
                                <label className="form-label">Product Image</label>
                                <div className="image-upload-area">
                                    <input type="file" accept="image/*" onChange={handleImageChange} />
                                    {imagePreview ? (
                                        <img src={imagePreview} alt="Preview" className="image-preview" />
                                    ) : (
                                        <>
                                            <span className="upload-icon">🖼️</span>
                                            <p className="upload-text"><span>Click to upload</span> or drag & drop</p>
                                        </>
                                    )}
                                </div>
                            </div>

                        </div>

                        <button type="submit" className="submit-btn" disabled={loading}>
                            {loading ? "Adding..." : "Add Product"}
                        </button>

                    </form>
                </div>

            </div>
        </>
    )

}

export default AddProduct