import React from "react";
import { useLocation, useNavigate } from "react-router-dom";
import "../style/OrderSuccess.css";

function OrderSuccess() {

    const location = useLocation();
    const navigate = useNavigate();

    const order = location.state?.order;

    if (!order) {
        return (
            <div>
                <h2>Order information not found</h2>
            </div>
        );
    }

    return (

        <div style={{
            textAlign: "center",
            padding: "50px"
        }}>

            <h1 className="OrderSuccess_placedsuccess">Order Placed Successfully!</h1>

            <h2 className="OrderSuccess_thankyou"><i>Thank You for Shopping</i></h2>

            <p className="OrderSuccess_orderid"><i>Order ID:</i> {order.id}</p>

            <p className="OrderSuccess_customer"><i>Customer:</i> {order.full_name}</p>

            <p className="OrderSuccess_totalamount">
                <i>Total Amount: ₹</i>{order.total_amount}
            </p>

            <p className="OrderSuccess_payment"><i>Payment:</i> {order.payment_method}</p>

            <p className="OrderSuccess_status"><i>Order Status: </i>{order.status}</p>

            <button className="OrderSuccess_viewbtn" onClick={() => navigate("/my-orders")}>
                <i>View My Orders</i>
            </button>

            <button className="continue_btn" onClick={() => navigate("/shop")}>
                <i>Continue Shopping</i>
            </button>

        </div>

    );

}

export default OrderSuccess;
