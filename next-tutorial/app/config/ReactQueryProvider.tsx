'use client';

import { QueryClient, QueryClientProvider } from "react-query";
import Providers from "@/app/config/providers";

/*
? QueryClient
* 클라이언트 단에서 모든 값들을 관리해주는 가장 큰 스토어 같은 개념
*/
const queryClient = new QueryClient();

export default function ReactQueryProvider({
  children
}: { children: React.ReactNode }) {
  return <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>;
}


