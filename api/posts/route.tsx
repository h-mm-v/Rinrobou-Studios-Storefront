import { createConnection } from "@/app/lib/db"; 
import { error } from "console";
import { NextResponse } from "next/server";

const requests = new Map<string | null,string>();
let commID: string | null = "";
requests.set("1","SELECT * FROM COMMISSION_DATA WHERE COMMISSION_STATUS = 'Incoming'")
requests.set("2","SELECT * FROM COMMISSION_DATA WHERE COMMISSION_STATUS = 'Outgoing'")
requests.set("3",`SELECT * FROM COMMISSION_DATA ORDER BY COMMISSION_DATE DESC`)
requests.set("4",`SELECT * FROM COMMISSION_DATA ORDER BY 
    CASE COMMISSION_STATUS 
    WHEN 'Declined' THEN 1
    WHEN 'Finished' THEN 2
    WHEN 'Cancelled' THEN 3
    WHEN 'Incoming' THEN 4 
    WHEN 'Outgoing' THEN 5
    END ASC
    `)
requests.set("5","SELECT * FROM PRODUCT_DATA ORDER BY PRODUCT_ID ASC")

export async function GET(requestID: Request){
    try{
        const db = await createConnection()
        const url = new URL(requestID.url)
        const getID = url.searchParams.get('id')
        const sql = requests.get(getID)
        console.log(sql)
        if(sql == null){throw error}
        const [post] = await db.query(sql)
        return NextResponse.json(post)
    } catch(error){
        console.log(error)
        return NextResponse.json(error)
    }
}
export async function POST(requestID: Request){
    try{ 
        const db = await createConnection()
        const url = new URL(requestID.url)
        const dbTbl = url.searchParams.get('dbTbl')
        const tblCol = url.searchParams.get('tblCol')
        const tblColVar = url.searchParams.get('tblColVar')
        const tblIden = url.searchParams.get('tblIden')
        const tblIdenID = url.searchParams.get('tblIdenID')
        if(commID == null){throw error}
        const queryString = `UPDATE ${dbTbl} SET ${tblCol}= ${tblColVar} WHERE ${tblIden} = ${tblIdenID}`
        const [post] = await db.query(queryString)
        
        return NextResponse.json(post)
    } catch(error){
        console.log(error)
        return NextResponse.json(error)
    }
}