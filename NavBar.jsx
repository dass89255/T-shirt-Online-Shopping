import React, { useState, useEffect, useCallback } from "react";
import { useNavigate, NavLink } from "react-router-dom";
import { logoutUser } from "../services/auth";
import "../style/NavBar.css";
import Logo from "../assets/logo.png";
import cart from "../assets/cart.png";

function NavBar() {
    const navigate = useNavigate();

    const [cartCount, setCartCount] = useState(0);

    
const fetchCartCount = useCallback(async () => {

    const token = localStorage.getItem("token");

    if (!token) {
        setCartCount(0);
        return;
    }

    try {

        const response = await fetch(
            "http://127.0.0.1:8000/api/cart/",
            {
                method: "GET",
                headers: {
                    "Authorization": `Token ${token}`,
                    "Content-Type": "application/json"
                }
            }
        );

        if (!response.ok) {
            console.error("Cart API error:", response.status);
            return;
        }

        const data = await response.json();

        // Check actual Django response
        console.log("Cart API response:", data);

        // Support different response structures
        const items = Array.isArray(data)
            ? data
            : data.cart_items ||
              data.items ||
              data.cart ||
              data.results ||
              [];

        const total = items.reduce(
            (sum, item) => sum + Number(item.quantity || 0),
            0
        );

        if (localStorage.getItem("token") === token) {
            setCartCount(total);
        }

        console.log("Total cart quantity:", total);

    } catch (error) {

        console.error("Cart count error:", error);

    }

}, []);


    // Fetch count when Navbar loads and whenever cart/auth changes
    useEffect(() => {
        fetchCartCount();

        window.addEventListener("cart-updated", fetchCartCount);
        window.addEventListener("auth-changed", fetchCartCount);

        return () => {
            window.removeEventListener("cart-updated", fetchCartCount);
            window.removeEventListener("auth-changed", fetchCartCount);
        };
    }, [fetchCartCount]);

    // Logout
    const handleLogout = async () => {
        const confirmLogout = window.confirm(
            "Are you sure you want to logout?"
        );

        if (!confirmLogout) return;

        try {
            await logoutUser();

        } catch (error) {
            console.error("Logout error:", error.message);

        } finally {
            // Clear previous user's information
            localStorage.removeItem("token");
            localStorage.removeItem("user");

            setCartCount(0);

            window.dispatchEvent(new Event("auth-changed"));

            navigate("/login");
        }
    };

    // Cart click
    const handleCartClick = (e) => {
        const token = localStorage.getItem("token");

        if (!token) {
            e.preventDefault();

            alert("Please login or register to access your cart!");
            navigate("/login");
        }
    };

    // My Orders click
    const handleMyOrdersClick = () => {
        const token = localStorage.getItem("token");

        if (!token) {
            alert("Please login or register to view your orders!");
            navigate("/login");
        } else {
            navigate("/my-orders");
        }
    };

    return (
        <>
            <nav className="parent_nav">

                <img
                    src={Logo}
                    className="navbar_img1"
                    alt="AX Fashion Logo"
                />

                <span className="navbar_companyname">AX</span>
                <span className="navbar_companyname2">Fashion</span>

                <span className="navbar_home">
                    <NavLink
                        to="/"
                        className={({ isActive }) =>
                            isActive ? "navbar_home active" : "navbar_home"
                        }
                    >
                        Home
                    </NavLink>
                </span>

                <span className="navbar_shop">
                    <NavLink
                        to="/shop"
                        className={({ isActive }) =>
                            isActive ? "navbar_shop active" : "navbar_shop"
                        }
                    >
                        Shop
                    </NavLink>
                </span>

                <span className="navbar_aboutus">
                    <NavLink
                        to="/aboutus"
                        className={({ isActive }) =>
                            isActive ? "navbar_aboutus active" : "navbar_aboutus"
                        }
                    >
                        About Us
                    </NavLink>
                </span>

                <span className="navbar_contact">
                    <NavLink
                        to="/contact"
                        className={({ isActive }) =>
                            isActive ? "navbar_contact active" : "navbar_contact"
                        }
                    >
                        Contact
                    </NavLink>
                </span>

                {/* Cart icon with count badge */}
                <span>
                    <NavLink
                        to="/cart"
                        className="navbar_cart_link"
                        onClick={handleCartClick}
                    >
                        <img
                            className="navbar_cart"
                            src={cart}
                            alt="Shopping Cart"
                        />

                        <span className="cart_count_badge">
                            {cartCount}
                        </span>
                    </NavLink>
                </span>

                <button
                    type="button"
                    className="navbar_myorder"
                    onClick={handleMyOrdersClick}
                >
                    My Orders
                </button>

                <NavLink to="/login" className="navbar_login">
                    Login
                </NavLink>

                <button
                    className="logout_btn"
                    onClick={handleLogout}
                >
                    Logout
                </button>

            </nav>
        </>
    );
}

export default NavBar;
