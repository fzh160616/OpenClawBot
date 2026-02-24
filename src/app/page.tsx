"use client";

import type { KeyboardEvent } from "react";
import { useEffect, useMemo, useState } from "react";
import { CheckCircle2, Circle, Inbox, Plus, Trash2 } from "lucide-react";

type Filter = "all" | "active" | "completed";

type Todo = {
  id: string;
  title: string;
  completed: boolean;
  createdAt: number;
};

const STORAGE_KEY = "openclawbot.todos";

const filterOptions: { label: string; value: Filter }[] = [
  { label: "全部", value: "all" },
  { label: "未完成", value: "active" },
  { label: "已完成", value: "completed" },
];

export default function Home() {
  const [todos, setTodos] = useState<Todo[]>(() => {
    if (typeof window === "undefined") return [];
    try {
      const stored = window.localStorage.getItem(STORAGE_KEY);
      return stored ? (JSON.parse(stored) as Todo[]) : [];
    } catch (error) {
      console.error("无法读取本地数据", error);
      return [];
    }
  });
  const [newTask, setNewTask] = useState("");
  const [filter, setFilter] = useState<Filter>("all");

  // Persist whenever todos change
  useEffect(() => {
    if (typeof window === "undefined") return;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(todos));
    } catch (error) {
      console.error("无法写入本地数据", error);
    }
  }, [todos]);

  const filteredTodos = useMemo(() => {
    switch (filter) {
      case "active":
        return todos.filter((todo) => !todo.completed);
      case "completed":
        return todos.filter((todo) => todo.completed);
      default:
        return todos;
    }
  }, [todos, filter]);

  const stats = useMemo(() => {
    const completed = todos.filter((todo) => todo.completed).length;
    const total = todos.length;
    return {
      total,
      completed,
      active: total - completed,
      completionRate: total === 0 ? 0 : Math.round((completed / total) * 100),
    };
  }, [todos]);

  const handleAddTodo = () => {
    const trimmed = newTask.trim();
    if (!trimmed) return;
    setTodos((prev) => [
      {
        id: crypto.randomUUID(),
        title: trimmed,
        completed: false,
        createdAt: Date.now(),
      },
      ...prev,
    ]);
    setNewTask("");
  };

  const handleToggle = (id: string) => {
    setTodos((prev) =>
      prev.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo,
      ),
    );
  };

  const handleDelete = (id: string) => {
    setTodos((prev) => prev.filter((todo) => todo.id !== id));
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    if (event.key === "Enter") {
      event.preventDefault();
      handleAddTodo();
    }
  };

  return (
    <div className="min-h-screen bg-[rgba(228,244,232,0.85)] px-4 py-12 text-stone-900">
      <div className="mx-auto max-w-3xl space-y-6">
        <header className="space-y-3">
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-stone-500">
            Daily focus
          </p>
          <h1 className="text-4xl font-semibold leading-tight text-stone-900">
            轻盈而现代的待办清单
          </h1>
          <p className="text-base text-stone-600">
            记录灵感、安排任务、保持节奏。所有状态实时同步并存储在本地，刷新页面也不会丢失。
          </p>
        </header>

        <section className="rounded-3xl border border-stone-200 bg-white/95 p-6 shadow-lg shadow-stone-200/60">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
            <div className="flex-1">
              <label className="text-sm font-medium text-stone-600" htmlFor="todo-input">
                计划下一步
              </label>
              <div className="mt-2 flex rounded-2xl border border-stone-200 bg-stone-50/80 px-4 py-3 shadow-inner shadow-white">
                <input
                  id="todo-input"
                  value={newTask}
                  onChange={(event) => setNewTask(event.target.value)}
                  onKeyDown={handleKeyDown}
                  placeholder="例如：完成产品回顾、准备周会资料"
                  className="flex-1 bg-transparent text-base text-stone-900 placeholder:text-stone-400 focus:outline-none"
                  aria-label="添加新的待办事项"
                />
                <button
                  type="button"
                  onClick={handleAddTodo}
                  className="inline-flex items-center gap-1 rounded-xl bg-emerald-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-emerald-500 disabled:cursor-not-allowed disabled:bg-emerald-300"
                  disabled={!newTask.trim()}
                >
                  <Plus size={16} /> 添加
                </button>
              </div>
            </div>
            <div className="rounded-2xl border border-stone-100 bg-white px-4 py-3 text-sm">
              <p className="font-medium text-stone-500">完成率</p>
              <p className="text-2xl font-semibold text-emerald-600">{stats.completionRate}%</p>
              <p className="text-xs text-stone-400">
                {stats.completed} / {stats.total || 0} 项完成
              </p>
            </div>
          </div>

          <div className="mt-6 flex flex-wrap gap-2">
            {filterOptions.map(({ label, value }) => {
              const isActive = filter === value;
              return (
                <button
                  key={value}
                  onClick={() => setFilter(value)}
                  className={`rounded-full border px-4 py-1 text-sm font-medium transition ${
                    isActive
                      ? "border-emerald-600 bg-emerald-50 text-emerald-700"
                      : "border-stone-200 bg-white text-stone-500 hover:border-stone-300"
                  }`}
                >
                  {label}
                </button>
              );
            })}
          </div>
        </section>

        <section className="rounded-3xl border border-stone-200 bg-white/85 p-6 shadow-lg shadow-stone-200/60">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-semibold text-stone-500">任务总览</p>
              <p className="text-3xl font-semibold text-stone-900">
                {stats.total} 项任务 · {stats.active} 项进行中
              </p>
            </div>
          </div>

          <div className="mt-6 divide-y divide-stone-100">
            {filteredTodos.length === 0 ? (
              <div className="flex flex-col items-center gap-3 px-4 py-12 text-center text-stone-400">
                <Inbox size={32} />
                <p className="text-base font-medium">当前筛选暂无内容</p>
                <p className="text-sm">添加新的待办，或切换筛选查看全部任务。</p>
              </div>
            ) : (
              filteredTodos.map((todo) => (
                <article
                  key={todo.id}
                  className="flex items-center gap-4 px-3 py-4 transition hover:bg-stone-50"
                >
                  <button
                    type="button"
                    onClick={() => handleToggle(todo.id)}
                    className="text-emerald-600"
                    aria-label={todo.completed ? "标记为未完成" : "标记为已完成"}
                  >
                    {todo.completed ? (
                      <CheckCircle2 size={24} />
                    ) : (
                      <Circle size={24} className="text-stone-400" />
                    )}
                  </button>
                  <div className="flex-1">
                    <p
                      className={`text-base font-medium ${
                        todo.completed ? "text-stone-400 line-through" : "text-stone-900"
                      }`}
                    >
                      {todo.title}
                    </p>
                    <p className="text-xs text-stone-400">
                      {new Date(todo.createdAt).toLocaleString("zh-CN", {
                        hour: "2-digit",
                        minute: "2-digit",
                        month: "short",
                        day: "numeric",
                      })}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleDelete(todo.id)}
                    className="rounded-full p-2 text-stone-300 transition hover:bg-stone-100 hover:text-stone-500"
                    aria-label="删除任务"
                  >
                    <Trash2 size={18} />
                  </button>
                </article>
              ))
            )}
          </div>
        </section>
      </div>
    </div>
  );
}
