import React from "react";
import TestImg from "../../assets/IMG_20250119_140432.jpg";
import { CircleX } from "lucide-react";

const CartItem = ({ data, handleRemoveItemFromCart }) => {
  //   console.log(data);

  
  return (
    <div className="text-white cart-item">
      <p className="text-sm pr-1 line-clamp-1">{data.name}</p>
      <p>{`$${data.quantity * 200}`}</p>
      <p>{data.quantity}</p>
      <div className=" flex justify-left items-center">
        <CircleX onClick={()=>{handleRemoveItemFromCart(data)}} className="hover:cursor-pointer hover:text-[#ff4848] duration-200"></CircleX>
      </div>
      <img src={data.img} className="" alt="img not found" />
    </div>
  );
};

export default CartItem;
