// 테일윈드 연습용 페이지
export default function TailwindPage() {
  return (
    <div className="w-full h-screen bg-amber-200 py-10 overflow-scroll">
      <p className={"text-xl text-slate-900"}>Tailwind CSS 연습 페이지</p>
      <p className={"text-xl text-slate-500 font-serif font-bold"}>폰트를 살펴봅시다</p>
      <p className={"my-10 mr-10 border-2"}>Margin Test</p>
      <p className={"bg-green-400 text-white w-fit py-2 px-4"}>Padding Test</p>
      
      <h2 className={"text-2xl font-bold text-gray-800 mt-10"}>Flexbox Test</h2>
      <div className={"flex"}>
        <div className={"w-1/3 bg-red-400 text-white p-4"}>Flex Item 1</div>
        <div className={"w-1/3 bg-blue-400 text-white p-4"}>Flex Item 2</div>
        <div className={"w-1/3 bg-green-400 text-white p-4"}>Flex Item 3</div>
      </div>
      <div className={"flex-col items-center justify-center h-64 bg-gray-200 mt-10"}>
        <div className={"bg-purple-400 text-white p-4 mb-4"}>Flex Column Item 1</div>
        <div className={"bg-yellow-400 text-white p-4 mb-4"}>Flex Column Item 2</div>
        <div className={"bg-pink-400 text-white p-4"}>Flex Column Item 3</div>
      </div>
      
      <h2 className={"text-2xl font-bold text-gray-800 mt-10"}>Grid Test</h2>
      <div className={"grid grid-cols-2 gap-4 mt-4"}>
        <div className={"bg-red-400 text-white p-4"}>Grid Item 1</div>
        <div className={"bg-blue-400 text-white p-4"}>Grid Item 2</div>
        <div className={"bg-green-400 text-white p-4"}>Grid Item 3</div>
        <div className={"bg-purple-400 text-white p-4"}>Grid Item 4</div>
        <div className={"bg-yellow-400 text-white p-4"}>Grid Item 5</div>
        <div className={"bg-pink-400 text-white p-4"}>Grid Item 6</div>
      </div>
      
      <div className={"grid grid-rows-1/2 gap-4 mt-10 h-1/3 overflow-scroll"}>
        <div className={"bg-red-400 text-white p-4"}>Grid Item 1</div>
        <div className={"bg-blue-400 text-white p-4"}>Grid Item 2</div>
        <div className={"bg-green-400 text-white p-4"}>Grid Item 3</div>
        <div className={"bg-purple-400 text-white p-4"}>Grid Item 4</div>
        <div className={"bg-yellow-400 text-white p-4"}>Grid Item 5</div>
        <div className={"bg-pink-400 text-white p-4"}>Grid Item 6</div>
      </div>
      
      <div className={"w-28 h-28 bg-white shadow-lg shadow-blue-700"}>Shadow Test</div>
      
      <p className={"leading-loose"}>
        Lorem ipsum dolor sit amet, consectetur adipiscing elit.
        Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
        Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.
        Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.
        Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.
      </p>
      
      <div className={"relative w-full h-30 bg-white"}>
        <div className={"absolute top-0 left-0 w-10 h-10 bg-red-400 z-10"}>zIndex 10</div>
        <div className={"absolute top-5 left-5 w-10 h-10 bg-blue-400 z-20"}>zIndex 20</div>
      </div>
    </div>
  )
}