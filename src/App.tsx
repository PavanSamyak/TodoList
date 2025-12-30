import "./index.css";
import Header from "./Header";
import Footer from "./Footer";
import { Button, Input } from "react-aria-components";
import { useState, useRef } from "react";

export function App() {
  document.body.classList.add('dark')
  const [todos, setTodos] = useState("")
  const inputRef = useRef<HTMLInputElement>(null)

  function addTodo() {
    const newtodo = inputRef.current?.value
    setTodos(newtodo!)
  }

  return (
    <>
      <div className="flex flex-col min-h-screen">
        <Header className={"flex-0 select-none"} />
        <main className="h-full flex-1 flex flex-col p-8 items-center justify-end px-26">
          <div className="w-full px-9">
            <p className="text-left">{todos}</p>
          </div>
          <div className="flex shadow-[0_25px_40px_-10px_rgba(0,0,0,0.2)] dark:shadow-none gap-4 bg-linear-to-b from-grouped-2 from-0% to-8% to-grouped rounded-full border border-separator-nonopaque w-full p-1">
            <Input
              onKeyDown={(e) => (e.key == "Enter") && addTodo()}
              ref={inputRef}
              className="size-full placeholder:select-none focus-visible:outline-none py-4 px-8 placeholder:text-label-4" placeholder="Type what to do" />
            <Button
              onClick={() => addTodo()}
              className="select-none bg-fill-2 rounded-full h-15 w-16 hover:bg-fill-3 focus-visible:bg-fill-3 hover:text-label focus-visible:text-label cursor-pointer flex items-center justify-center text-2xl text-label-3">
              ↑
            </Button>
          </div>
          <p className="footnote text-label-3 mt-1 select-none">What do you want to-do today, happy working...😊</p>
        </main>
        <Footer className={"flex-0 select-none"} />
      </div>
    </>
  );
}

export default App;


// to-do next 
// 1. make to-dos an array
// 2. display it in table
// 3. add toggle functionality
// 4. add other capablities 