import { NextRequest, NextResponse } from 'next/server'
import { createTask } from '@/lib/cosmic'
import type { CreateTaskData } from '@/types'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const data: CreateTaskData = body;
    
    const task = await createTask(data);
    
    return NextResponse.json({ task }, { status: 201 });
  } catch (error) {
    console.error('Error creating task:', error);
    return NextResponse.json(
      { error: 'Failed to create task' },
      { status: 500 }
    );
  }
}