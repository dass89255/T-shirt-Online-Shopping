
import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "../style/Cart.css";

function Cart() {

    const [cart, setCart] = useState([]);
    const [loading, setLoading] = useState(true);
    const navigate = useNavigate();

    const API_URL = "http://127.0.0.1:8000/api/cart/";

    // Get cart products from Django
    const fetchCart = async () => {

        const token = localStorage.getItem("token");

        if (!token) {
            alert("Please login to view your cart.");
            navigate("/login");
            return;
        }

        try {

            const response = await fetch(API_URL, {
                method: "GET",
                headers: {
                    "Content-Type": "application/json",
                    "Authorization": `Token ${token}`
                }
            });

            const data = await response.json();

            if (!response.ok) {
                if (response.status === 401) {
                    alert("Your session is invalid. Please login again.");
                    navigate("/login");
                    return;
                }

                throw new Error(data.detail || data.error || "Unable to load cart");
            }

            setCart(
                Array.isArray(data) ? data : (data.cart_items || [])
            );

        } catch (error) {

            console.error("Cart loading error:", error);
            alert(error.message);

        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchCart();
    }, []);

    // Increase and decrease quantity
    const updateQuantity = async (id, quantity) => {

        if (quantity < 1) return;

        const token = localStorage.getItem("token");

        try {

            const response = await fetch(`${API_URL}update/${id}/`, {
                method: "PATCH",
                headers: {
                    "Content-Type": "application/json",
                    "Authorization": `Token ${token}`
                },
                body: JSON.stringify({ quantity })
            });

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.error || "Unable to update quantity");
            }

            // Preserve existing product image and details
            setCart(prevCart =>
                prevCart.map(item => {

                    if (item.id !== id) return item;

                    return {
                        ...item,
                        ...data,

                        // Keep previous image if API does not return it
                        product_image:
                            data.product_image || item.product_image,

                        product_name:
                            data.product_name || item.product_name,

                        product_price:
                            data.product_price ?? item.product_price,

                        product: {
                            ...(item.product || {}),
                            ...(data.product || {})
                        },

                        quantity: data.quantity ?? quantity
                    };

                })
            );

        } catch (error) {

            console.error("Quantity update error:", error);
            alert(error.message);

        }
    };

    // Increase quantity
    const increaseQuantity = (item) => {
        updateQuantity(item.id, Number(item.quantity) + 1);
    };

    // Decrease quantity
    const decreaseQuantity = (item) => {
        updateQuantity(item.id, Number(item.quantity) - 1);
    };

    // Remove product
    const removeItem = async (id) => {

        const token = localStorage.getItem("token");

        try {

            const response = await fetch(`${API_URL}remove/${id}/`, {
                method: "DELETE",
                headers: {
                    "Authorization": `Token ${token}`
                }
            });

            if (!response.ok) {
                const data = await response.json();
                throw new Error(data.error || "Unable to remove product");
            }

            setCart(prevCart =>
                prevCart.filter(item => item.id !== id)
            );

            alert("Product removed from cart!");

        } catch (error) {

            console.error(error);
            alert(error.message);

        }
    };

    // Calculate total amount
    const totalPrice = cart.reduce((total, item) => {

        const price = Number(
            item.product_price ||
            item.product?.price ||
            item.price || 0
        );

        return total + price * Number(item.quantity || 0);

    }, 0);

    if (loading) {
        return (
            <div className="cart_container">
                <h2>Loading your cart...</h2>
            </div>
        );
    }

    return (

        <div className="cart_container">

            <h1><i>My Shopping Cart</i></h1>

            {cart.length === 0 ? (

                <h3><i>Your cart is empty!</i></h3>

            ) : (

                <>

                    <div className="cart_products">

                        {cart.map((item) => {

                            const productName =
                                item.product_name ||
                                item.product?.name ||
                                item.name;

                            const productImage =
                                item.product_image ||
                                item.product?.image ||
                                item.image;

                            const productPrice = Number(
                                item.product_price ||
                                item.product?.price ||
                                item.price || 0
                            );

                            // Handle relative Django image URLs
                            const imageUrl = productImage
                                ? productImage.startsWith("http")
                                    ? productImage
                                    : `http://127.0.0.1:8000${productImage}`
                                : null;

                            return (

                                <div className="cart_card" key={item.id}>

                                    {/* Product Image */}
                                    {imageUrl && (
                                        <img
                                            src={imageUrl}
                                            alt={productName}
                                            className="cart_product_image"
                                        />
                                    )}

                                    <h3>{productName}</h3>

                                    <h4>₹{productPrice}</h4>

                                    {/* Quantity Controls */}
                                    <div className="quantity_controls">

                                        <button
                                            onClick={() => decreaseQuantity(item)}
                                            disabled={item.quantity <= 1}
                                        >
                                            -
                                        </button>

                                        <span>{item.quantity}</span>

                                        <button
                                            onClick={() => increaseQuantity(item)}
                                        >
                                            +
                                        </button>

                                    </div>

                                    {/* Subtotal */}
                                    <h4>
                                        <i>Subtotal: ₹</i>
                                        {(productPrice * item.quantity).toFixed(2)}
                                    </h4>

                                    {/* Remove Button */}
                                    <button
                                        className="remove_btn"
                                        onClick={() => removeItem(item.id)}
                                    >
                                       <i>Remove</i>
                                    </button>

                                </div>

                            );

                        })}

                    </div>

                    <h2>
                        <i>Total Amount: ₹</i>{totalPrice.toFixed(2)}
                    </h2>

                    <button
                        className="checkout_btn"
                        onClick={() => navigate("/checkout")}
                    >
                        <i>Proceed to Checkout</i>
                    </button>

                </>

            )}

        </div>

    );

}

export default Cart;
