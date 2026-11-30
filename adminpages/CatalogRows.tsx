import { Product, Row, ProdColumn } from "./Catalog"
import  CatalogCard  from "./CatalogCard";
import  Columns  from "./CatalogColumns";
import "../CatalogPage.css"
import { useEffect, useState, useRef } from "react";
import {DragDropProvider} from '@dnd-kit/react';



type RowProps = {
    row: Row;
    columns: ProdColumn[];
}
export default function Rows({row, columns}: RowProps){
    const[products,setProducts] = useState<Product[]>([]);
    const[isEditing, setIsEditing] = useState<boolean>(false);
    
    const[activeProduct ,setActiveProduct] = useState<Product | null>(null);
    



    useEffect(() => {
        const loadProducts = async () => {
            const response = await fetch(`/api/gets/getcatalogproducts`, {method: 'GET'});
            const data = await response.json();
            
            setProducts(data.map(row=>({
                id: row.PRODUCT_ID,
                name: row.PRODUCT_NAME,
                tags: row.PRODUCT_TAGS,
                preview: row.PRODUCT_PREVIEW,
                column: row.PRODUCT_COLUMN,
                
            })))
            return () => {};
        }
            loadProducts();
            
            
        }, []);
    return(
        <div className="RowContainer">
            <DragDropProvider
            onDragStart={()=>{
                if(!isEditing) return;
            }}
                
       

            onDragEnd={({operation, canceled}) => {
                if (canceled) return;
                
                const sourceID = operation.source?.id;
                const targetID = operation.target?.id;

                if (sourceID == null || targetID == null) return;
                if (!columns.some(column => column.id === targetID)) return;
                if (typeof sourceID !== 'number' || typeof targetID !== 'number') return;
                
                setProducts(previous => {
                    const dragged = previous.find(product => product.id === sourceID);
                    if (!dragged || dragged.column === targetID) return previous;

                    const occupant = previous.find(
                        product => product.column === targetID && product.id !== sourceID
                    );

                    
                    if (occupant && dragged.column === null) return previous;

                    return previous.map(product => {
                        if (product.id === sourceID) {
                        return {...product, column: targetID};
                    }

                    if (product.id === occupant?.id) {
                        return {...product, column: dragged.column};
                    }

                    return product;
                    });
                });
            }}
            >
            {columns.map((column)=>(
                    <Columns key={column.id} id={column.id} productID={column.productID}>
                        {products.filter(product => product.column === column.id).map(product => (
                            <CatalogCard key={product.id} product={product} />
                        ))}
                    </Columns>
                ))}
                
            </DragDropProvider>
            
        </div>

    );


}