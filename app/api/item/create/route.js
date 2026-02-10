import { NextResponse } from "next/server";
import connectDB from "@/app/utils/database";
import { ItemModel } from "@/app/utils/schemaModels";

export async function POST(request) {

    const res = await request.json();

    try {
        await connectDB();
        await ItemModel.create(res);
        return NextResponse.json({ 
            message: "レビュー投稿完了",
            contents: `${res.nation}の${res.region}産の${res.label}のレビューを投稿。テイスターは${res.taster}`,
        });
    }catch(e){
        return NextResponse.json({
            message: "データ作成エラー"
        });

    }
   
    
}