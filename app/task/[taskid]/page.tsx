"use client";

import { useParams } from "next/navigation";
import { useEffect, useReducer } from "react";
import Link from "next/link";
import { useRef } from "react";

function reducer(state: string, action: any) {
  if (action.type === "LOAD") {
    return action.value;
  }

  if (action.type === "UPDATE") {
    return action.value;
  }

  return state;
}

export default function TaskDetails() {
  const params = useParams();
  const taskid = params.taskid as string;
  const isFirstLoad = useRef(true);

  const [text, dispatch] = useReducer(reducer, "");

  useEffect(() => {
    if (!taskid) return;

    const saved = localStorage.getItem("task-" + taskid);
    dispatch({ type: "LOAD", value: saved || "" });
  }, [taskid]);

  useEffect(() => {
  if (!taskid) return;

  if (isFirstLoad.current) {
    isFirstLoad.current = false;
    return;
  }

  localStorage.setItem("task-" + taskid, text);
}, [text, taskid]);


  console.log("params:", params);
  return (
    <div className="max-w-3xl mx-auto p-6">
      <Link href="/" className="text-blue-600">
        Back
      </Link>

      <h2 className="text-xl font-bold mt-4">
        Task Content
      </h2>

      <textarea
        value={text}
        onChange={(e) =>
          dispatch({ type: "UPDATE", value: e.target.value })
        }
        placeholder="Write task notes here"
        className="w-full h-60 border p-3 mt-3 rounded"
      />

    </div>
  );
}
