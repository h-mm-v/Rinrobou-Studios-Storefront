import { useDraggable } from "@dnd-kit/react";
import { Product } from "./Catalog"
import { ReactNode } from "react";

type CatalogCardProp = {
    product: Product;
}
function GetCatalogCard({product}: {product:Product;}){
    return(
        <div className="CatalogCard">
            <div className="CatalogName">{product.name}</div>
            <div className="CatalogImage">{product.preview}</div>
            <div className="CatalogDescriptionBox">Tags:
                 {product.tags.map((tag)=>{
                    return <div className="CatalogTag">
                        {tag.name} X
                    </div>
                })}
            </div>
            <div className="CatalogEditButton">Edit</div>
        </div>
    );
}

export default function CatalogCard({product}: CatalogCardProp ){
    
    const {ref} = useDraggable({
        id: product.id,
    });
    return(
        <div ref={ref} >
            <GetCatalogCard key={product.id} product={product}/>
        </div>
        
    );
 

    

}