"use client";

import { useEffect, useState } from "react";
import { searchUsers } from "@/app/actions/user-actions";

export default function UsersPage() {
  const [users, setUsers] = useState<{id: number; name: string; }[]>([]);
  
  /*
  // 라우터 헨들러 사용 시 api 사용
  useEffect(() => {
    fetch(`/api/users?name=${'Alice'}`)
      .then((res) => res.json())
      .then((data) => setUsers(data.users));
  }, []);
  */
  
  // 서버 액션 사용 시
  useEffect(() => {
    searchUsers('Alice').then((data) => setUsers(data));
  }, []);
  
  return (
    <div>
      <h1>Users</h1>
      <ul>
        {users.map((user) => (
          <p key={user.id}>ㅎㅇ! {user.name}</p>
        ))}
      </ul>
    </div>
  );
}