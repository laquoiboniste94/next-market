import { NextResponse } from "next/server";
import connectDB from "@/app/utils/database";
import { ItemModel } from "@/app/utils/schemaModels";

export async function PUT(request, context){

    const reqBody = await request.json();
    console.log(reqBody);
    const id = context.params.id;

    try {
        await connectDB();
        const singleItem = await ItemModel.findById(context.params.id);
        if(singleItem.email === reqBody.email){
            await ItemModel.updateOne({
                        _id: id
                    }, reqBody);
            return NextResponse.json({
                message: "データの修正書き込みに成功"
            });

        }else{
            return NextResponse.json({
                message: "ほかのユーザーの作成したデータです。"
            });
        }

    }catch(e){
        return NextResponse.json({
            message: "データの修正書き込みに失敗"
        });
    }
    
}
/*import { NextResponse } from "next/server";

export async function PUT(request, context) {
  console.log("=== PUTハンドラが呼び出されました ===");
  console.log("ID:", context.params?.id);
  console.log("Method:", request.method);
  console.log("URL:", request.url);
  
  return NextResponse.json({
    test: "PUTメソッドは動作しています",
    id: context.params?.id,
    timestamp: new Date().toISOString()
  });
}*/