import { Link, useLocation } from "react-router-dom"

function Navbar() {

    const location = useLocation()

    const navLinks = [
        { path: "/", label: "Dashboard" },
        { path: "/add-product", label: "Add Product" },
        { path: "/products", label: "Products" },
    ]

    return (
        <>
            <nav className="navbar">
                <Link to="/" className="navbar-brand">
                    <span className="brand-dot"></span>
                    AdminPanel
                </Link>

                <ul className="navbar-links">
                    {navLinks.map(link => (
                        <li key={link.path}>
                            <Link
                                to={link.path}
                                className={location.pathname === link.path ? "active" : ""}
                            >
                                {link.label}
                            </Link>
                        </li>
                    ))}
                </ul>

                <div className="navbar-badge">
                    <span className="status-dot"></span>
                    Live
                </div>
            </nav>
        </>
    )
}

export default Navbar




















// import { Link, useLocation } from "react-router-dom"
// import { useState } from "react"

// function Navbar() {

//     const location = useLocation()
//     const [isOpen, setIsOpen] = useState(false)

//     const navLinks = [
//         { path: "/", label: "Dashboard" },
//         { path: "/add-product", label: "Add Product" },
//         { path: "/products", label: "Products" },
//     ]

//     const closeMenu = () => setIsOpen(false)

//     return (
//         <>
//             <nav className="navbar">
//                 <Link to="/" className="navbar-brand">
//                     <span className="brand-dot"></span>
//                     AdminPanel
//                 </Link>

//                 <ul className="navbar-links">
//                     {navLinks.map(link => (
//                         <li key={link.path}>
//                             <Link
//                                 to={link.path}
//                                 className={location.pathname === link.path ? "active" : ""}
//                             >
//                                 {link.label}
//                             </Link>
//                         </li>
//                     ))}
//                 </ul>

//                 <div className="navbar-badge">
//                     <span className="status-dot"></span>
//                     Live
//                 </div>

//                 <button
//                     className={`hamburger ${isOpen ? "open" : ""}`}
//                     onClick={() => setIsOpen(!isOpen)}
//                 >
//                     <span></span>
//                     <span></span>
//                     <span></span>
//                 </button>
//             </nav>

//             <div
//                 className={`offcanvas-overlay ${isOpen ? "show" : ""}`}
//                 onClick={closeMenu}
//             />

//             <div className={`offcanvas ${isOpen ? "show" : ""}`}>
//                 <div className="offcanvas-header">
//                     <div className="offcanvas-title">
//                         <span className="brand-dot"></span>
//                         AdminPanel
//                     </div>
//                     <button className="offcanvas-close" onClick={closeMenu}>✕</button>
//                 </div>

//                 <ul className="offcanvas-links">
//                     {navLinks.map(link => (
//                         <li key={link.path}>
//                             <Link
//                                 to={link.path}
//                                 className={location.pathname === link.path ? "active" : ""}
//                                 onClick={closeMenu}
//                             >
//                                 {link.label}
//                             </Link>
//                         </li>
//                     ))}
//                 </ul>

//                 <div className="offcanvas-footer">
//                     <span className="status-dot"></span>
//                     System Live
//                 </div>
//             </div>
//         </>
//     )
// }

// export default Navbar
