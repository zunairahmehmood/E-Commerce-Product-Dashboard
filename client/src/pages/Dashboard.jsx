import { Link } from "react-router-dom"
import { useEffect, useState } from "react"
import { getProducts } from "../api/productApi"

function Dashboard() {

    const [stats, setStats] = useState({
        total: "—",
        categories: "—",
        lowStock: "—"
    })

    useEffect(() => {
        fetchStats()
    }, [])

    const fetchStats = async () => {
        try {
            const res = await getProducts()
            const products = res.data
            const total = products.length
            const categories = new Set(products.map(p => p.category)).size
            const lowStock = products.filter(p => p.stock <= 5).length
            setStats({ total, categories, lowStock })
        } catch (error) {
            console.log(error)
        }
    }

    return (
        <>
            <div className="page-wrapper">

                <div className="dash-hero">
                    <h1>Welcome back, <span>Admin</span></h1>
                    <p>Here's what's happening with your store today.</p>
                </div>

                <div className="dash-cards">
                    <div className="stat-card">
                        <div className="stat-label">Total Products</div>
                        <div className="stat-value accent">{stats.total}</div>
                    </div>
                    <div className="stat-card">
                        <div className="stat-label">Categories</div>
                        <div className="stat-value purple">{stats.categories}</div>
                    </div>
                    <div className="stat-card">
                        <div className="stat-label">Low Stock</div>
                        <div className="stat-value warning">{stats.lowStock}</div>
                    </div>
                </div>

                <div className="dash-actions">
                    <h2>Quick Actions</h2>
                    <div className="action-grid">
                        <Link to="/add-product" className="action-card">
                            <div className="action-icon">＋</div>
                            <div className="action-title">Add Product</div>
                            <div className="action-desc">Upload a new item to your product catalog with images and details.</div>
                            <div className="action-arrow">→</div>
                        </Link>
                        <Link to="/products" className="action-card">
                            <div className="action-icon purple-bg">☰</div>
                            <div className="action-title">View Products</div>
                            <div className="action-desc">Browse, edit or remove existing products from your store.</div>
                            <div className="action-arrow">→</div>
                        </Link>
                    </div>
                </div>

            </div>
        </>
    )

}

export default Dashboard