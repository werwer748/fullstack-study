'use client';

import { useAtom } from "jotai";
import { countAtom } from "@/app/config/atoms";

export default function Counter() {
  const [count, setCount] = useAtom(countAtom);
  
  return(
    <button
      onClick={()=> setCount((c) => c + 1)}
      className={"bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded"}
    >
      Count 값: {count}
    </button>
  )
}