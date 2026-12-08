
import React from "react";
import "../style/Contact.css";

function Contact() {
    return (
        <div className="contact_container">

        <div className="contact_box">
            <h1 className="contact_h1"><i>Contact Us</i></h1>

            <p className="contact_p">
                <i>For any queries or assistance, contact our admin:</i>
            </p>

            <a href="mailto:admin@axfashion.com" className="contact_gmail">
                <i>admin@axfashion.com</i>
            </a>
            </div>

        </div>
    );
}

export default Contact;
