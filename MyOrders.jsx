import React, { useEffect, useState } from "react";
import axios from "axios";
import "../style/MyOrders.css";

// Convert Django image path into a complete URL
const getImageUrl = (image) => {
    if (!image) return "";

    if (image.startsWith("http")) {
        return image;
    }

    return `http://127.0.0.1:8000${image.startsWith("/") ? "" : "/"}${image}`;
};

function MyOrders() {

    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);

    const token = localStorage.getItem("token");

    useEffect(() => {

        if (!token) {
            setLoading(false);
            return;
        }

        axios.get(
            "http://127.0.0.1:8000/api/orders/my-orders/",
            {
                headers: {
                    Authorization: `Token ${token}`
                }
            }
        )
        .then((response) => {

            console.log("My Orders API:", response.data);

            setOrders(response.data);

        })
        .catch((error) => {

            console.log("My Orders Error:", error.response?.data || error.message);

        })
        .finally(() => {

            setLoading(false);

        });

    }, [token]);


    if (loading) {
        return <h2>Loading your orders...</h2>;
    }

    if (!token) {
        return <h2><i>Please login to view your orders.</i></h2>;
    }


    return (

        <div className="orders_container">

            <h1 className="orders_myorders"><i>My Orders</i></h1>

            {orders.length === 0 ? (

                <h3 className="orders_noorders">
                    <i>You have not placed any orders yet.</i>
                </h3>

            ) : (

                orders.map((order) => (

                    <div className="orders_card" key={order.id}>

                        <h2><i>Order #</i>{order.id}</h2>

                        <p>
                            <i>Date:</i> {
                                new Date(order.created_at).toLocaleDateString()
                            }
                        </p>

                        <p>
                           <i>Customer:</i> {order.full_name}
                        </p>

                        <p>
                           <i>Total: ₹</i>{order.total_amount}
                        </p>

                        <p>
                            <i>Status:</i> {order.status}
                        </p>

                        <h3><i>Ordered Products</i></h3>

                        {(order.items || []).map((item) => {

                            // Support nested and flat product data
                            const product =
                                typeof item.product === "object"
                                    ? item.product
                                    : {};

                            const productName =
                                product.name ||
                                item.product_name ||
                                item.name ||
                                "Product";

                            const productImage =
                                product.image ||
                                item.product_image ||
                                item.image;

                            const imageUrl = getImageUrl(productImage);

                            const quantity = item.quantity || 1;

                            const price = Number(item.price || 0);

                            const subtotal =
                                item.subtotal ?? price * quantity;

                            return (

                                <div
                                    key={item.id}
                                    className="order_product"
                                >

                                    {imageUrl ? (

                                        <img
                                            src={imageUrl}
                                            alt={productName}
                                            className="ordered_product_image"
                                            onError={(e) => {
                                                e.target.style.display = "none";
                                            }}
                                        />

                                    ) : (

                                        <div className="product_image_placeholder">
                                            No Image
                                        </div>

                                    )}

                                    <strong>
                                        {productName}
                                    </strong>

                                    <span>
                                        <i>Price: ₹</i>{price.toFixed(2)}
                                    </span>

                                    <span>
                                       <i>Quantity:</i> {quantity}
                                    </span>

                                    <span>
                                       <i>Subtotal: </i>₹{Number(subtotal).toFixed(2)}
                                    </span>

                                </div>

                            );

                        })}

                    </div>

                ))

            )}

        </div>

    );

}

export default MyOrders;
