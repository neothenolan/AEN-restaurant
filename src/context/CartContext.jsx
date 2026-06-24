import {createContext,useContext,useMemo,useState} from "react";
const CartContext=createContext(null), CART="aen_restaurant_cart", TABLE="aen_restaurant_table";
const read=(k,f)=>{try{return JSON.parse(localStorage.getItem(k))??f}catch{return f}};
export function CartProvider({children}){
 const [cart,setCart]=useState(()=>read(CART,[])); const [table,setTableState]=useState(()=>localStorage.getItem(TABLE)||"");
 const save=(next)=>{setCart(next);localStorage.setItem(CART,JSON.stringify(next))};
 const addItem=(item,qty=1)=>{const found=cart.find(x=>x.id===item.id);save(found?cart.map(x=>x.id===item.id?{...x,qty:x.qty+qty}:x):[...cart,{...item,qty}])};
 const updateQty=(id,qty)=>save(qty<1?cart.filter(x=>x.id!==id):cart.map(x=>x.id===id?{...x,qty}:x));
 const removeItem=id=>save(cart.filter(x=>x.id!==id)); const clearCart=()=>save([]);
 const setTable=v=>{setTableState(v);localStorage.setItem(TABLE,v)};
 const total=cart.reduce((sum,x)=>sum+x.price*x.qty,0), count=cart.reduce((sum,x)=>sum+x.qty,0);
 return <CartContext.Provider value={useMemo(()=>({cart,table,setTable,addItem,updateQty,removeItem,clearCart,total,count}),[cart,table,total,count])}>{children}</CartContext.Provider>
}
export const useCart=()=>useContext(CartContext);
