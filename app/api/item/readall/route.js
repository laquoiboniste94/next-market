import { NextResponse } from "next/server";
import connectDB from "@/app/utils/database";
import { ItemModel } from "@/app/utils/schemaModels";

export const revalidate = 0;

export async function GET(){

    try{
        await connectDB();
        const allItems = await ItemModel.find();
        return NextResponse.json({
            message: "データ一覧表示成功",
            allItems: allItems,
        });
    }catch(e){
        return NextResponse.json({
            message: "データ一覧表示エラー",
        });
    }

    
}