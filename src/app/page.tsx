"use client";

import AddTodo from "@/components/add-todo";
import Todos from "@/components/todos";

// import Image from "next/image";
// import { useState } from "react";


export default function Home() {

  return (
    <div className="flex flex-col items-center">
      <h1 className="font-bold text-7xl mt-20 mb-10" >To-Do App</h1>
      <AddTodo/>
      <Todos/>
          </div>
  );
}
 