// app/api/tasks/[id]/toggle/route.ts
import { NextRequest, NextResponse } from 'next/server'
import { getTaskById, toggleTaskCompletion } from '@/lib/cosmic'

export async function PATCH(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    
    const currentTask = await getTaskById(id);
    
    if (!currentTask) {
      return NextResponse.json(
        { error: 'Task not found' },
        { status: 404 }
      );
    }
    
    const task = await toggleTaskCompletion(id, !currentTask.metadata.completed);
    
    return NextResponse.json({ task });
  } catch (error) {
    console.error('Error toggling task:', error);
    return NextResponse.json(
      { error: 'Failed to toggle task completion' },
      { status: 500 }
    );
  }
}