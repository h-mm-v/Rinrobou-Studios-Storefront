import { Product, ProdColumn } from "./Catalog"

import "../CatalogPage.css"
import { DragDropProvider, useDroppable } from "@dnd-kit/react";
import { ReactNode } from "react";


type ColumnProps = {
    id: number;
    children: ReactNode;
    productID: number | undefined;
}
export default function Columns({id, children}: ColumnProps){

    const {isDropTarget, ref} = useDroppable({
        id: id,
    });
    return(
        <div ref={ref} className="ColumnContainer">
            {!children &&(isDropTarget ? "You are over me":"Drop here" )}
            {children}
        </div>

    );
    
}