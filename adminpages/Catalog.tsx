import { useState } from "react";
import "../CatalogPage.css"

import Rows from "./CatalogRows";


type tags = {
    id: number;
    name: string;
}

export type ProdColumn ={
    id:number;
    product: Product | undefined;
    productID: number;
}
export type Product ={
    id: number;
    name: string;
    tags: tags[];
    preview: string;
    column: number;
}
export type Row = {
    id: string;
}




const ROWS: Row[] = [
    {id: "1" },

];

const INIT_COLUMNS: ProdColumn[] = [
    {
        id: 1,
        product: undefined,
        productID: 1,
    
    },
    {
        id: 2,
        product: undefined,
        productID: 2,
  
    },
    {
        id: 3,
        product: undefined,
        productID: 3,

    },
    {
        id: 4,
        product: undefined,
        productID: 0,
  
    },
    {
        id: 5,
        product: undefined,
        productID: 0,

    },
    {
        id: 6,
        product: undefined,
        productID: 0,

    },
    {
        id: 7,
        product: undefined,
        productID: 0,

    },
    {
        id: 8,
        product: undefined,
        productID: 0,

    },
    {
        id: 9,
        product: undefined,
        productID: 0,

    },
    {
        id: 10,
        product: undefined,
        productID: 0,

    },
    {
        id: 11,
        product: undefined,
        productID: 0,

    },
    {
        id: 12,
        product: undefined,
        productID: 0,

    },
    
]

export default function CommissionsPage(){
    const[columns,setColumns] = useState<ProdColumn[]>(INIT_COLUMNS);
    const[createActive, setCreateActive] = useState<false>();

    
    
    return <div className="CatalogPage">
        <div className="UpperEditBox">
            <div className="EditPageBox">
                Page
            </div>
            <div className="EditSearchBar">
                Search...
            </div>
            <div className="EditLayoutButton">
                Edit Layout
            </div>
            <div className="EditLayoutButton">
                Create Catalog Product
                
            </div>
        </div>
        <div className="LowerEditBox">
            <div className="CatalogRow">
                {ROWS.map((row)=>{
                    return (
                        <Rows
                            key={row.id}
                            row={row}
                            columns={columns}
                        />
                    );
                })}
            </div>
            
        </div>
    </div>;
}