
import { useEffect, useState } from "react";
import "../InventoryPage.css"
import "../Universals/EditableInput"
import EditableInput from "../Universals/EditableInput";
import { send } from "process";
export type Product ={
    id: string
    name: string;
    type: string;
    price: string;
    stockAmt: string;
    preview: string;
    updated: boolean;
    onUpdate: ()=> void
}




function ProductEntry({product, onUpdate}: {product: Product; onUpdate: ()=> void}){
    function handlePriceUpdate(newInt: string){
        if(newInt != product.price){product.price = newInt;}
        onUpdate();
    }
    function handleStockUpdate(newInt: string){
        if(newInt != product.stockAmt){product.stockAmt = newInt;}
        onUpdate();
    }
    return(
        <div className="InvItemBar">
            <p className="InvPreviewImage">{product.preview}</p>
            <p className="InvSortBarInner">{product.name}</p>
            <p className="InvSortBarInner">{product.type}</p>
            <div className="InvSortBarInner"> 
                $<EditableInput value={product.price} onUpdate={handlePriceUpdate}/>
            </div>
            <div className="InvSortBarInner">
                <EditableInput value={product.stockAmt} onUpdate={handleStockUpdate}/>
            </div>
        </div>
    );
}




export default function CommissionsPage(){
    const[products,setProducts] = useState<Product[]>([]);
    const editedPrices: Product[] = [];
    const editedStocks: Product[] = [];

    useEffect(() => {
    const loadProducts = async (commid:string) => {
        const response = await fetch(`/api/posts?id=${commid}`, {method: 'GET'});
        const data = await response.json();
        console.log(data)
        setProducts(data.map(row=>({
            id: row.PRODUCT_ID,
            name: row.PRODUCT_NAME,
            type: row.PRODUCT_TYPE,
            price: row.PRODUCT_PRICE,
            stockAmt: row.PRODUCT_STOCK,
            preview: row.PRODUCT_PREVIEW,
        })))
        return () => {};
    }
        loadProducts("5");
    }, []);

    function addToPriceArray(product: Product){
        console.log("Added:" + product)
        
        if(editedPrices.includes(product) == false){
            editedPrices.push(product)
        }
    }
    function addToStockArray(product: Product){
        console.log("Added:" + product)
        
        if(editedStocks.includes(product) == false){
            editedStocks.push(product)
        }
    }

    const sendUpdate = async (prodID: string,val:string,whichCol:string) => {
        const responseIn = await fetch(`/api/posts?dbTbl=${encodeURIComponent('PRODUCT_DATA')}
        &tblCol=${encodeURIComponent(whichCol)}
        &tblColVar=${encodeURIComponent(val)}
        &tblIden=${encodeURIComponent('PRODUCT_ID')}
        &tblIdenID=${encodeURIComponent(prodID)}`
        , {method: 'POST'});
        console.log(await responseIn.json())
    };
    

    return <div className="MainInventoryContainer">
            <div className="InvSearchBar">
                 search...
            </div>
            
            <div className="InvPanel">
                <div className="InvSortBar">
                    <div className="InvSortBarInner">Product Name</div>
                    <div className="InvSortBarInner">Product Type</div>
                    <div className="InvSortBarInner">Product Price</div>
                    <div className="InvSortBarInner">In Stock</div>
                </div>
                {products.map((product) => (
                    <ProductEntry key={product.id} product={product} onUpdate={() => {addToPriceArray(product); addToStockArray(product)}} />
                ))}
            </div>
            <button className="InvSaveButton" onClick={() =>{
                for(const product of editedPrices){
                    sendUpdate(product.id,product.price,"PRODUCT_PRICE");
                    editedPrices.pop();
                }
                for(const product of editedStocks){
                    sendUpdate(product.id,product.stockAmt,"PRODUCT_STOCK");
                    editedStocks.pop();
                }
                console.log("button Pressed")
            }}> 
            <p>SAVE</p>
            </button>
        </div>;
}