
import Card from "./Card";
import "./Main.css";
import CartItem from "./CartItem";
import { toast } from "react-toastify";


const Main = ({ data, show, toggle, cartData, setCartData }) => {
  
  const handleAddToCart = (item) => {
    const existingItem = cartData.find((i) => i.id === item.idMeal);

    if (existingItem) {
      const updatedItem = cartData.map((i) => {
        if (i.id == item.idMeal) {
          return { ...i, quantity: i.quantity + 1 };
        }
        return i;
      });
      setCartData(updatedItem);
      toast.success("Item Added Successfully!")
    } else {
      const newData = {
        name: item.strMeal,
        id: item.idMeal,
        img: item.strMealThumb,
        quantity: 1,
      };
      setCartData([...cartData, newData]);
      toast.success("Item Added Successfully!")
    }
    
  };
  // Handle remove item from cart
  const handleRemoveItemFromCart = (data) => {
    const filteredCart = cartData.filter((item) => item.id !== data.id);
    setCartData(filteredCart);
    toast.success("Item Deleted Successfully!")
  };

  return (
    <main className={`${show ? "show-cart" : ""}`}>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {data.map((item) => (
          <Card
            item={item}
            handleAddToCart={handleAddToCart}
            key={item.idMeal}
          ></Card>
        ))}
      </div>
      {/* cart container */}
      <div className="w-80 bg-black cart-container">
        <h1 className="text-white font-semibold text-2xl flex justify-center items-center">
          Inside cart
        </h1>
        <div className="cart-item-container">
          {cartData && cartData.length > 0 ? (
            cartData.map((data, idx) => (
              <CartItem
                handleRemoveItemFromCart={handleRemoveItemFromCart}
                data={data}
                key={idx}
              />
            ))
          ) : (
            <p className="text-white text-xl font-semibold text-center pt-3">No Item Added</p>
          )}
        </div>
        <div className="text-white w-full flex justify-center items-center ">
          <button onClick={() => {setCartData([]); toast.success("Your order has been successfully placed!")}} className="cart-btn">Buy Now</button>
          <button onClick={toggle} className="cart-btn">
            Close
          </button>
        </div>
      </div>
    </main>
  );
};

export default Main;
