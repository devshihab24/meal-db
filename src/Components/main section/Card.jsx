import React from "react";

const Card = ({item, handleAddToCart}) => {
    const {strMeal, strMealThumb} = item
    // console.log(strMeal,idMeal);
    
  return (
    <div className=" p-4 rounded-lg space-y-3 bg-[#99C2A2] shadow-xl text-white">
      <div className="w-full rounded-sm overflow-hidden">
        <img
          src={strMealThumb}
          alt=""
          className="w-full h-72 hover:scale-[1.05] duration-600"
        />
      </div>
      <div className="flex flex-col justify-center items-center ">
        <h4 className="text-2xl font-semibold line-clamp-1 text-center">{strMeal}</h4>
        <p className="text-xl font-bold tracking-wider text-yellow-300">$200</p>
        <button onClick={()=>{
            handleAddToCart(item)
        }} className="btn border-0 bg-[#2E5266] shadow-md w-full shadow-[#2E5266] text-white">Add To Cart</button>
      </div>
    </div>
  );
};

export default Card;
