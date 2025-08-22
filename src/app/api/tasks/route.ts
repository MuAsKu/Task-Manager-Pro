import { NextRequest, NextResponse } from 'next/server';
import { Task } from '../../../types/task';

let tasks: Task[] = [];

export async function GET() {
  return NextResponse.json(tasks);
}

export async function POST(req: NextRequest) {
  const body = await req.json();
  const newTask: Task = { id: crypto.randomUUID(), title: body.title, completed: false };
  tasks.push(newTask);
  return NextResponse.json(newTask, { status: 201 });
}

export async function PUT(req: NextRequest) {
  const { id } = await req.json();
  tasks = tasks.map(t => t.id === id ? { ...t, completed: !t.completed } : t);
  return NextResponse.json({ success: true });
}
