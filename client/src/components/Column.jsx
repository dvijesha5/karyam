import React, { useState } from 'react';
import { Droppable } from '@hello-pangea/dnd';
import TaskCard from './TaskCard';
import { Plus, MoreHorizontal } from 'lucide-react';

const Column = ({ column, tasks, onAddTask, onDeleteColumn, onDeleteTask }) => {
  const [isAdding, setIsAdding] = useState(false);
  const [newTaskTitle, setNewTaskTitle] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!newTaskTitle.trim()) return;
    onAddTask(column._id, newTaskTitle);
    setNewTaskTitle('');
    setIsAdding(false);
  };

  return (
    <div className="w-80 shrink-0 flex flex-col glass rounded-2xl max-h-full overflow-hidden">
      <div className="p-4 flex items-center justify-between border-b border-white/20 dark:border-slate-700/50">
        <div className="flex items-center gap-2">
          <h3 className="font-semibold text-slate-700 dark:text-slate-200">{column.title}</h3>
          <span className="bg-slate-200 dark:bg-slate-700 text-slate-600 dark:text-slate-300 text-xs font-semibold px-2 py-0.5 rounded-full">
            {tasks.length}
          </span>
        </div>
        <button 
          onClick={() => onDeleteColumn(column._id)}
          className="p-1.5 hover:bg-slate-200 dark:hover:bg-slate-700 rounded-md text-slate-500 transition-colors"
        >
          <MoreHorizontal className="w-4 h-4" />
        </button>
      </div>

      <Droppable droppableId={column._id}>
        {(provided, snapshot) => (
          <div
            ref={provided.innerRef}
            {...provided.droppableProps}
            className={`flex-1 overflow-y-auto p-3 min-h-[150px] transition-colors ${
              snapshot.isDraggingOver ? 'bg-primary/5 dark:bg-primary/10' : ''
            }`}
          >
            {tasks.map((task, index) => (
              <TaskCard 
                key={task._id} 
                task={task} 
                index={index} 
                onDelete={onDeleteTask} 
              />
            ))}
            {provided.placeholder}
          </div>
        )}
      </Droppable>

      <div className="p-3 border-t border-white/20 dark:border-slate-700/50 bg-slate-50/50 dark:bg-slate-900/50">
        {isAdding ? (
          <form onSubmit={handleSubmit} className="flex gap-2 isolate">
            <input
              type="text"
              autoFocus
              value={newTaskTitle}
              onChange={(e) => setNewTaskTitle(e.target.value)}
              placeholder="What needs to be done?"
              className="flex-1 px-3 py-2 text-sm rounded-lg border border-slate-300 bg-white focus:outline-none focus:ring-2 focus:ring-primary/50"
            />
            <button type="submit" className="bg-primary text-white p-2 rounded-lg hover:bg-primary-dark">
              <Plus className="w-4 h-4" />
            </button>
            <button type="button" onClick={() => setIsAdding(false)} className="bg-slate-200 text-slate-600 p-2 rounded-lg hover:bg-slate-300">
              &times;
            </button>
          </form>
        ) : (
          <button
            onClick={() => setIsAdding(true)}
            className="flex items-center gap-2 w-full px-3 py-2 text-sm text-slate-500 hover:text-slate-700 hover:bg-slate-200/50 dark:hover:bg-slate-700/50 dark:hover:text-slate-300 rounded-lg transition-colors font-medium"
          >
            <Plus className="w-4 h-4" />
            Add Task
          </button>
        )}
      </div>
    </div>
  );
};

export default Column;
