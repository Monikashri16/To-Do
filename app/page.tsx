"use client";
import { useEffect, useState } from "react";
import Link from "next/link";

type Task = {
  id: string;
  title: string;
  completed: boolean;
};

const TASKS_KEY = "todo-tasks";

export default function Home() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [title, setTitle] = useState("");
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(TASKS_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) {
          setTasks(parsed);
        }
      }
    } catch (e) {
      console.error("Failed to load tasks", e);
    } finally {
      setLoaded(true);
    }}, []);

  useEffect(() => {
    if (!loaded) return;
    localStorage.setItem(TASKS_KEY, JSON.stringify(tasks));
  }, [tasks, loaded]);

  const addTask = () => {
    if (!title.trim()) return;

    setTasks(prev => [...prev,
      {
        id: Date.now().toString(),
        title,
        completed: false,
      },]);

    setTitle("");
  };

  return (
    <main className="max-w-3xl mx-auto p-6">
      <h1 className="text-3xl font-bold mb-6">My Tasks</h1>
      <div className="flex gap-3 mb-6">
        <input
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Add a new task"
          className="flex-1 px-4 py-2 border rounded-lg"/>
        <button onClick={addTask} className="bg-blue-600 text-white px-5 rounded-lg">Add</button>
      </div>

      <div className="space-y-3">
        {tasks.length === 0 && (
          <p className="text-gray-500 text-center">
            No tasks yet
          </p>
        )}

        {tasks.map(task => (
          <div
            key={task.id}
            className="bg-white rounded-xl p-4 shadow flex justify-between items-center"
          >
            <Link
              href={`/task/${task.id}`}
              className={`flex-1 ${task.completed ? "line-through text-gray-400" : ""}`}>
              {task.title}
            </Link>

            <div className="flex items-center gap-3">
              <input
                type="checkbox"
                checked={task.completed}
                onChange={() =>setTasks(prev =>prev.map(t =>t.id === task.id? { ...t, completed: !t.completed }: t))}
              />
              <button onClick={() =>setTasks(prev =>prev.filter(t => t.id !== task.id))}className="text-red-500 text-sm">
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </main>
  );
}
