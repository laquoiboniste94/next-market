import { NextResponse } from "next/server";
import connectDB from "@/app/utils/database";
import { ItemModel } from "@/app/utils/schemaModels";

export async function GET(request, context){

    console.log(context.params.id);
    const id = context.params.id;

    try{
        await connectDB();
        const singleItem = await ItemModel.findById(id);
        return NextResponse.json({
            message: "個別詳細ページ表示成功",
            data: singleItem
        });
    } catch(e) {
        return NextResponse.json({
            message: "個別詳細ページ表示エラー"
        });
    }
    
    
}