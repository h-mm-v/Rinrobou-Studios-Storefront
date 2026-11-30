import { createConnection } from "@/app/lib/db"; 
import { error } from "console";
import { NextResponse } from "next/server";


export async function GET(requestID: Request){
    try{
        const db = await createConnection()

        const sql = `SELECT * FROM ORDER_DATA `
        const [post] = await db.query(sql)
        return NextResponse.json(post)
    } catch(error){
        console.log(error)
        return NextResponse.json(error)
    }
}
