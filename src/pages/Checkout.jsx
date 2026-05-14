import { useContext, useState } from "react";

import { CartContext } from "../context/cartContext";
import { useNavigate } from "react-router-dom";


function Checkout() {

    const context = useContext(CartContext);
    const navigate = useNavigate();

    const cart = context?.cart || [];

    // Form State

    const [formData, setFormData] = useState({
        fullName: "",
        mobile: "",
        address: "",
        pincode: "",
    });

    // Error State

    const [errors, setErrors] = useState({});

    // Handle Input Change

    const handleChange = (e) => {

        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });

    };

    // Validation Function

    const validateForm = () => {

        let newErrors = {};

        // Full Name

        if (!formData.fullName.trim()) {
            newErrors.fullName =
                "Full Name is required";
        }

        // Mobile Validation

        if (!formData.mobile.trim()) {

            newErrors.mobile =
                "Mobile Number is required";

        } else if (
            !/^[0-9]{10}$/.test(formData.mobile)
        ) {

            newErrors.mobile =
                "Mobile Number must be 10 digits";

        }

        // Address Validation

        if (!formData.address.trim()) {
            newErrors.address =
                "Address is required";
        }

        // Pincode Validation

        if (!formData.pincode.trim()) {

            newErrors.pincode =
                "Pincode is required";

        } else if (
            !/^[0-9]{6}$/.test(formData.pincode)
        ) {

            newErrors.pincode =
                "Pincode must be 6 digits";

        }

        setErrors(newErrors);

        return Object.keys(newErrors).length === 0;

    };

    // Place Order

    const handleOrder = () => {

        // Check Empty Cart

        if (cart.length === 0) {

            alert("Your Cart is Empty");

            return;
        }

        // Validate Form

        if (validateForm()) {

            alert("Order Placed Successfully");

            // Navigate to Orders Page

            context.placeOrder();

            navigate("/orders");

            // Reset Form

            setFormData({
                fullName: "",
                mobile: "",
                address: "",
                pincode: "",
            });

            setErrors({});
        }

    };

    // Total Price

    const totalPrice = cart.reduce(
        (total, item) => total + item.price,
        0
    );

    return (
        <div className="container mt-5">

            <div className="row">

                {/* Left Side Form */}

                <div className="col-md-8">

                    <div className="card shadow border-0 p-4">

                        <h3 className="fw-bold mb-4">
                            Delivery Address
                        </h3>

                        {/* Full Name */}

                        <input
                            type="text"
                            name="fullName"
                            className="form-control mb-1"
                            placeholder="Full Name"
                            value={formData.fullName}
                            onChange={handleChange}
                        />

                        {errors.fullName && (
                            <p className="text-danger">
                                {errors.fullName}
                            </p>
                        )}

                        {/* Mobile */}

                        <input
                            type="text"
                            name="mobile"
                            className="form-control mb-1"
                            placeholder="Mobile Number"
                            value={formData.mobile}
                            onChange={handleChange}
                        />

                        {errors.mobile && (
                            <p className="text-danger">
                                {errors.mobile}
                            </p>
                        )}

                        {/* Address */}

                        <textarea
                            name="address"
                            className="form-control mb-1"
                            rows="4"
                            placeholder="Full Address"
                            value={formData.address}
                            onChange={handleChange}
                        ></textarea>

                        {errors.address && (
                            <p className="text-danger">
                                {errors.address}
                            </p>
                        )}

                        {/* Pincode */}

                        <input
                            type="text"
                            name="pincode"
                            className="form-control mb-1"
                            placeholder="Pincode"
                            value={formData.pincode}
                            onChange={handleChange}
                        />

                        {errors.pincode && (
                            <p className="text-danger">
                                {errors.pincode}
                            </p>
                        )}

                    </div>

                </div>

                {/* Right Side Order Summary */}

                <div className="col-md-4">

                    <div className="card shadow border-0 p-4">

                        <h4 className="fw-bold mb-4">
                            Order Summary
                        </h4>

                        {cart.length === 0 ? (

                            <h5 className="text-center">
                                Cart is Empty
                            </h5>

                        ) : (

                            <>
                                {cart.map((item, index) => (

                                    <div
                                        key={index}
                                        className="d-flex justify-content-between mb-3"
                                    >

                                        <span>
                                            {item.title.substring(0, 18)}...
                                        </span>

                                        <span>
                                            ₹ {item.price}
                                        </span>

                                    </div>

                                ))}

                                <hr />

                                <div className="d-flex justify-content-between">

                                    <h5>Total</h5>

                                    <h5 className="text-success">
                                        ₹ {totalPrice.toFixed(2)}
                                    </h5>

                                </div>

                                <button
                                    className="btn btn-warning w-100 mt-4"
                                    onClick={handleOrder}
                                >
                                    Place Order
                                </button>
                            </>
                        )}

                    </div>

                </div>

            </div>

        </div>
    );
}

export default Checkout;