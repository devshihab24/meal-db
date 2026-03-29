import { useEffect, useState } from "react";
import "./App.css";
import Main from "./Components/main section/Main";
import Header from "./header/Header";

function App() {
  const [show, setShow] = useState(false)
  console.log(show);
  const [totalCartItem, setTotalCartItem] = useState(0)
  const [data, setData] = useState([])
  const [cartData, setCartData] = useState([]);
  useEffect(()=>{
    fetch("https://www.themealdb.com/api/json/v1/1/search.php?f=a").then(res=>res.json()).then(data=> setData(data.meals))
    setTotalCartItem(cartData.length);
  },[cartData])
  console.log(totalCartItem);
  return (
    <>
      <Header totalCartItem={totalCartItem} toggle={()=>setShow(!show)}></Header>
      <Main cartData={cartData} setCartData={setCartData} setTotalCartItem={setTotalCartItem} show={show} toggle={()=>setShow(!show)} data={data}></Main>
    </>
  );
}

export default App;
