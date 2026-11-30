import { createConnection } from "@/app/lib/db"; 
import { error } from "console";
import { NextResponse } from "next/server";


export async function GET(requestID: Request){
    try{
        const db = await createConnection()
        const url = new URL(requestID.url)
        const id = url.searchParams.get('id')
        const sql = `SELECT ORDER_RECEIPT FROM ORDER_DATA WHERE ORDER_ID = ${id} `
        const [post] = await db.query(sql)
        return NextResponse.json(post)
    } catch(error){
        console.log(error)
        return NextResponse.json(error)
    }
}
