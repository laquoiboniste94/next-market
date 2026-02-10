import { NextResponse } from "next/server";
import { jwtVerify } from "jose";


export async function middleware(request){
    console.log("Middleware");
    /*const token = await request.headers.get("Authorization")?.split(" ")[1];*/
    const token = "eyJhbGciOiJIUzI1NiJ9.eyJlbWFpbCI6InNoaWd1cmVAZ21haWwuY29tIiwiZXhwIjoxNzcwNzk3NzQzfQ.Al3UQO1wKI7zzZcJVvggxuRibeufTA9DoN8jyH4oJ8g";

    if(!token){
        return NextResponse.json({
            message: "トークン無し。ログインしてください。"
        });
            
    }

    try {
        console.log("トークン確認。");
        const secretKey = new TextEncoder().encode("next-market-app-book");
        const decodedJwt = await jwtVerify(token, secretKey);
        console.log("デコードされたJWT:", decodedJwt);
        console.log(decodedJwt.payload.email+"からのアクセスです。")
    
        return NextResponse.next();
    }catch(e) {
        return NextResponse.json({
            message: "メンバーログイン認証エラー。トークンに問題があります。"
        });
    }
    return NextResponse.next();
}

export const config = {
    matcher : [ "/api/item/readsingle/:path*",
                "/api/item/create",
                "/api/item/update/:path*",
                "/api/item/delete/:path*"
    ],
}