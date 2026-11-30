import { Order } from "@mysql/xdevapi/types/lib/DevAPI/Ordering";
import "../OrdersPage.css"
import { useEffect, useState } from "react";

type OrderProps = {
    name: string;
    id: string;
    type: string;
    status: string;
    onSelect: ()=>void;
}
type receipt ={
    OrderId: string;
    Orderdate: string;
    type: string;
    name: string;
    email: string;
    phoneNumber: string;
    Shippingaddress: string;
    Billingaddress: string;
    ProductName: string;
    Subtotal: string;
    Payment: string;
    status: string;
}


function OrderEntry({Order, onSelect}:{Order:OrderProps; onSelect: ()=>void;}){
    return(
        <div className="OrderItemBar">
            <p className="OrderSortBarInner">{Order.name} : {Order.id}</p>
            <p className="OrderSortBarInner">Type: {Order.type}</p>
            <p className="OrderSortBarInner">Status: {Order.status}</p>
            <button onClick={onSelect}> View Order </button>
        </div>
    );
}



export default function CommissionsPage(){
    const[orders, setOrders] = useState<OrderProps[]>([]);
    const[receipts, setReceipt] = useState<receipt>();

    const GetReceiptEntry = async(id: string) =>{
        const response = await fetch(`/api/gets/getreciept?id=${id}`,{method: 'GET'});
        const data = await response.json();
        
        const receipt = data[0]?.ORDER_RECEIPT as receipt;
        setReceipt(receipt);
        

    }

    useEffect(()=>{
    const loadOrders = async() => {
        const response = await fetch(`/api/gets/getorders`,{method: 'GET'});
        const data = await response.json();

        setOrders(data.map(row=>({
            id: row.ORDER_ID,
            name: row.CUSTOMER_NAME,
            type: row.ORDER_TYPE,
            status: row.ORDER_STATUS,
            
        })))
        return () => {};
        }
        loadOrders();
    },[]);
    
    


    return<div className="OrderContainer">
            <div className="OrderSearchBar">
                Search...
            </div>
            <div className="OrderPanel">
                <div className="OrderSort">
                    {orders.map((order) =>(
                    <OrderEntry key={order.id} Order={order} onSelect={()=> GetReceiptEntry(order.id)}/>
                    ))}
                </div>
                <div className="OrderReceipt">
                {receipts && (
                    <div>
                        <div className="ReceiptEntry">Name: {receipts.name}</div>
                        <div className="ReceiptEntry">OrderID: {receipts.OrderId}</div>
                        <div className="ReceiptEntry">OrderDate: {receipts.Orderdate}</div>
                        <div className="ReceiptEntry">Status: {receipts.status}</div>
                        <div className="ReceiptEntry">Type: {receipts.Orderdate}</div>
                        <div className="ReceiptEntry">Email: {receipts.email}</div>
                        <div className="ReceiptEntry">Phone: {receipts.phoneNumber}</div>
                        <div className="ReceiptEntry">Product Name: {receipts.ProductName}</div>
                        <div className="ReceiptEntry">Subtotal: ${receipts.Subtotal}</div>
                        <div className="ReceiptEntry">Payment Info: {receipts.Payment}</div>
                        <div className="ReceiptEntry">Shipping Address: {receipts.Shippingaddress}</div>
                        <div className="ReceiptEntry">Billing Address: {receipts.Billingaddress}</div>
                    </div>
                )}
                </div>
                
            </div>
        </div>;
}