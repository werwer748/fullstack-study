// 라우트 헨들러~~~
import { NextResponse } from "next/server";

const DB = [
  {id: 1, name: 'Alice'},
  {id: 2, name: 'John'},
  {id: 3, name: 'Doe'},
]

export async function GET(request: Request) {
  const searchParams = new URL(request.url).searchParams;
  
  return NextResponse.json({
    users: DB.filter((user) =>
      user.name.includes(searchParams.get("name") ?? ""))
  })
}