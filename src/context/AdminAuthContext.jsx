import {createContext,useContext,useState} from "react";
const AdminContext=createContext(null),KEY="aen_restaurant_admin";
export function AdminAuthProvider({children}){const [isAdmin,setIsAdmin]=useState(()=>localStorage.getItem(KEY)==="true");const login=(u,p)=>{if(u==="admin"&&p==="aen123"){localStorage.setItem(KEY,"true");setIsAdmin(true);return true}return false};const logout=()=>{localStorage.removeItem(KEY);setIsAdmin(false)};return <AdminContext.Provider value={{isAdmin,login,logout}}>{children}</AdminContext.Provider>}
export const useAdmin=()=>useContext(AdminContext);
