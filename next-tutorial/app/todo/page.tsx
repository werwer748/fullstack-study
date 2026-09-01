'use client';

import { useMutation, useQuery, useQueryClient } from "react-query";
import { createTodo, getTodos } from "@/app/actions/todo-actions";
import { useState } from "react";

export default function TodosPage() {
  const [todoInput, setTodoInput] = useState('');
  const queryClient = useQueryClient();
  
  const todosQuery = useQuery({
    // 캐싱시 어떤 키로 관리할지 지정
    queryKey: ['todos'],
    
    // 실제 데이터를 가져오는 함수
    queryFn: () =>  getTodos(),
    // staleTime: 1000 * 60,
  });
  
  //mutation을 통해 데이터를 추가, 수정, 삭제할 수 있음
  const createTodoMutation = useMutation({
    mutationFn: () => {
      if (todoInput === '') throw new Error('Todo input cannot be empty');
      return createTodo(todoInput);
    },
    // 성공시 로직
    onSuccess: (TODOS) => {
      // console.log("SUCCESS: New Todo added");
      // console.log(TODOS);
      // 성공시 캐시된 todos를 refetch하여 최신화
      // todosQuery.refetch();
      
      // invalidatesQueries를 통해 같은 키를 공유하는 모든 쿼리들을 무효화 시켜 refetch하도록 할 수 있음
      queryClient.invalidateQueries({ queryKey: ['todos'] });
    },
    // 실패시 로직
    onError: (error: any) => {
      alert(error.message);
    },
  });
  
  return (
    <div>
      <h1>Todos</h1>
      <input
          className={"border border-green-500 rounded px-2 py-1 mr-2"}
          type={"text"}
          value={todoInput}
          onChange={(e) =>
            setTodoInput(e.target.value)
          }
      />
      <button onClick={() => {
        createTodoMutation.mutate()
        setTodoInput(''); // 입력 필드 초기화
      }}>
        {createTodoMutation.isLoading ? 'Creating...' : 'Add Todo'}
      </button>

      {todosQuery.isLoading && <p>Loading...</p>}
      {todosQuery.data && todosQuery.data.map((todo, idx) => <p key={idx}>{todo}</p>)}
    </div>
  );
}