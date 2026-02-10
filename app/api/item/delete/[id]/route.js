import { NextResponse } from "next/server";
import connectDB from "@/app/utils/database";
import { ItemModel } from "@/app/utils/schemaModels";

export async function DELETE(request, context){

    const reqBody = await request.json();
    try{
        await connectDB();
        const singleItem = await ItemModel.findById(context.params.id);
        if(singleItem.email === reqBody.email){
             await ItemModel.deleteOne({
                    _id: context.params.id
                    });
            return NextResponse.json({
                    message: "データの削除に成功"
                    });
            
        }else{
            return NextResponse.json({
                message: "ほかのユーザーの作成したデータです。"
            });
        }

    }catch(e){
        return NextResponse.json({
            message: "データの削除に失敗"
        });
    }
}