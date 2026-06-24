import {createContext,useContext,useMemo,useState} from "react";
export const STATUSES=["Order received","Payment confirmed","Preparing","Ready","Arriving at your table","Order arrived at your table"];
const OrderContext=createContext(null), KEY="aen_restaurant_orders", CURRENT="aen_restaurant_current_order";
const read=()=>{try{return JSON.parse(localStorage.getItem(KEY)||"[]")}catch{return[]}};
export function OrderProvider({children}){
 const [orders,setOrders]=useState(read); const [currentId,setCurrentId]=useState(()=>localStorage.getItem(CURRENT)||"");
 const persist=next=>{setOrders(next);localStorage.setItem(KEY,JSON.stringify(next))};
 const createOrder=data=>{const order={...data,id:`AEN-${Date.now().toString().slice(-6)}`,paymentStatus:"paid",status:"Payment confirmed",createdAt:new Date().toISOString()};persist([order,...orders]);setCurrentId(order.id);localStorage.setItem(CURRENT,order.id);return order};
 const updateStatus=(id,status)=>persist(orders.map(x=>x.id===id?{...x,status}:x));
 const removeOrder=id=>persist(orders.filter(x=>x.id!==id));
 const clearCompleted=()=>persist(orders.filter(x=>x.status!=="Order arrived at your table"));
 const currentOrder=orders.find(x=>x.id===currentId)||null;
 return <OrderContext.Provider value={useMemo(()=>({orders,currentOrder,createOrder,updateStatus,removeOrder,clearCompleted}),[orders,currentOrder])}>{children}</OrderContext.Provider>
}
export const useOrders=()=>useContext(OrderContext);
