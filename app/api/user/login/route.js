import { NextResponse } from "next/server";
import connectDB from "@/app/utils/database";
import { UserModel } from "@/app/utils/schemaModels";
import { SignJWT } from "jose";

export async function POST(request){

    const reqBody = await request.json();
    const Email = reqBody.email;
    const Password = reqBody.password;

    try {
        await connectDB();
        const savedUserData = await UserModel.findOne({
            email: Email
        });
        if(savedUserData){
            if(Password === savedUserData.password) {
                /*console.log("✅ パスワード一致確認完了");
    
                try {
                    console.log("1. 秘密鍵作成開始...");
                    const secretKey = new TextEncoder().encode("next-market-app-book");
                    console.log("✅ 秘密鍵作成成功:", secretKey);
        
                    console.log("2. ペイロード作成...");
                    const payload = { email: savedUserData.email };
                    console.log("✅ ペイロード作成成功:", payload);
        
                    console.log("3. SignJWT確認...");
                    console.log("SignJWT型:", typeof SignJWT);
                    console.log("SignJWT内容:", SignJWT);
        
                    console.log("4. JWT生成開始...");
                    const token = await new SignJWT(payload)
                        .setProtectedHeader({ alg: "HS256"})
                        .setExpirationTime("1d")
                        .sign(secretKey);
        
                    console.log("✅ JWT生成成功！");
                    console.log("トークン:", token);
        
                    return NextResponse.json({
                            message: "ログイン成功",
                            token: token
                        });
        
                } catch (jwtError) {
                        console.error("❌ JWT生成エラー詳細:");
                        console.error("エラー発生箇所:", jwtError.stack.split('\n')[0]);
                        console.error("エラー名:", jwtError.name);
                        console.error("エラーメッセージ:", jwtError.message);
                        console.error("エラー全体:", jwtError);
        
                        return NextResponse.json({
                                message: "JWT生成エラー",
                                error: jwtError.message,
                                step: "JWT生成"
                            }, { status: 500 });
                }*/
        
                
                const secretKey = new TextEncoder().encode("next-market-app-book");
                const payload = {
                    email: reqBody.email
                };
                const token = await new SignJWT(payload)
                .setProtectedHeader({ alg: "HS256"})
                .setExpirationTime("1d")
                .sign(secretKey);

                console.log(token);

                return NextResponse.json({
                    message: "ログイン成功",
                    token: token
                });
               
            }else {
                return NextResponse.json({
                    message: "パスワードが一致しません"
                });
            }
        }else {
            return NextResponse.json({
                message: "そのユーザーは登録されていません"
            });
        }
    
    }catch(e) {
        return NextResponse.json({
            message: "ログイン処理エラー"
        });

    }
}
/*import { NextResponse } from "next/server";
import connectDB from "@/app/utils/database";
import { UserModel } from "@/app/utils/schemaModels";
// import { SignJWT } from "jose";  // 一時的にコメントアウト

export async function POST(request) {
    console.log("=== ログインAPI 開始 ===");
    
    try {
        const reqBody = await request.json();
        console.log("リクエストボディ:", reqBody);
        
        const email = reqBody.email;
        const password = reqBody.password;
        console.log("入力値 - email:", email, "password:", password);

        await connectDB();
        console.log("DB接続完了");

        const savedUserData = await UserModel.findOne({ email });
        console.log("DB検索結果:", savedUserData);
        
        if (!savedUserData) {
            console.log("ユーザーが見つかりません");
            return NextResponse.json({
                message: "そのユーザーは登録されていません"
            }, { status: 404 });
        }

        console.log("DBに保存されているパスワード:", savedUserData.password);
        
        // シンプルな比較（デバッグ用）
        if (password === savedUserData.password) {
            console.log("パスワード一致");
            
            // JWT生成部分を一時的にスキップ
            console.log("JWT生成をスキップ（テスト）");
            
            return NextResponse.json({
                message: "ログイン成功（テスト）",
                user: {
                    email: savedUserData.email
                }
            });
        } else {
            console.log("パスワード不一致");
            console.log("入力パスワード:", password);
            console.log("DBパスワード:", savedUserData.password);
            
            return NextResponse.json({
                message: "パスワードが一致しません"
            }, { status: 401 });
        }
    
    } catch (error) {
        console.error("=== キャッチしたエラー ===");
        console.error("エラー名:", error.name);
        console.error("エラーメッセージ:", error.message);
        console.error("スタックトレース:", error.stack);
        console.error("エラー全体:", error);
        
        return NextResponse.json({
            message: "ログイン処理エラー",
            error: error.message,
            errorName: error.name
        }, { status: 500 });
    }
}*/