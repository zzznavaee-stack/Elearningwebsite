import React from 'react'
import { useElearningWebContext } from '../../context/ElearningWebContext';
import { useNavigate } from 'react-router-dom';
import styled from './shoppingcart.module.css'

function ShoppingCart() {
    const { cart, removeFromCart } = useElearningWebContext();
    const navigate = useNavigate();
  return (
    <div className={styled.wrapper}>
    <h2 className={styled.title}>سبد خرید شما</h2>

    {cart.length === 0 ? (
        <p className={styled.free}>سبد خرید شما خالی است!</p>
    ) : (
        <ul>
            {cart.map((course) => (
                <li key={course.id} style={{ border: "1px solid #ddd", padding: "20px", margin: "10px 0", textAlign:"center" }}>
                    <h3 className={styled.coursetitle} >{course.title}</h3>
                    <p className={styled.coursedescription}>{course.description}</p>
                    <p className={styled.courseprice}>{course.price} تومان</p>
                    <button className={styled.button} onClick={() => removeFromCart(course.id)}> حذف از سبد خرید</button>
                </li>
            ))}
        </ul>
    )}

    <button  className={styled.returnbutton} onClick={() => navigate("/")}> بازگشت به لیست دوره‌ها</button>
</div>
  )
}

export default ShoppingCart