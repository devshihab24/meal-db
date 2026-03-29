import { ShoppingCart } from "lucide-react";
import "./header.css";

const Header = ({toggle,totalCartItem}) => {
  return (
    <header className="sticky top-0 left-0">
      <h2>Product List</h2>
      <div className="shopping-cart" onClick={toggle}>
        <ShoppingCart></ShoppingCart>
        <span>{totalCartItem}</span>
      </div>
    </header>
  );
};

export default Header;
