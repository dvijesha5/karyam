import React from 'react';
import { Draggable } from '@hello-pangea/dnd';
import { GripVertical, MoreVertical, Calendar, Flag, Tag } from 'lucide-react';

const priorityColors = {
  High: 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400',
  Medium: 'bg-teal-100 text-teal-700 dark:bg-teal-900/30 dark:text-teal-400',
  Low: 'bg-slate-100 text-slate-700 dark:bg-slate-900/30 dark:text-slate-400',
};

const TaskCard = ({ task, index, onDelete }) => {
  return (
    <Draggable draggableId={task._id} index={index}>
      {(provided, snapshot) => (
        <div
          ref={provided.innerRef}
          {...provided.draggableProps}
          {...provided.dragHandleProps}
          className={`group bg-white dark:bg-slate-800 p-4 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 mb-3 transition-all ${
            snapshot.isDragging ? 'shadow-lg ring-2 ring-teal-500 border-transparent rotate-2 rotate-z-2 scale-105' : 'hover:border-teal-200'
          }`}
          style={{ ...provided.draggableProps.style }}
        >
          <div className="flex justify-between items-start mb-2 gap-2">
            <h4 className="font-semibold text-slate-800 dark:text-slate-100 text-sm break-words leading-tight">
              {task.title}
            </h4>
            <div className="flex gap-1 shrink-0 opacity-0 group-hover:opacity-100 transition-opacity">
              <button 
                onClick={() => onDelete(task._id)}
                className="text-slate-400 hover:text-red-500 rounded px-1"
              >
                &times;
              </button>
            </div>
          </div>
          
          {task.description && (
            <p className="text-xs text-slate-500 dark:text-slate-400 line-clamp-2 mb-3">
              {task.description}
            </p>
          )}

          <div className="flex flex-wrap items-center gap-2 mt-auto">
            <span className={`text-[10px] px-2 py-1 rounded-md font-medium flex items-center gap-1 ${priorityColors[task.priority]}`}>
              <Flag className="w-3 h-3" />
              {task.priority}
            </span>
            
            {task.dueDate && (
              <span className="text-[10px] px-2 py-1 rounded-md font-medium bg-slate-100 text-slate-600 flex items-center gap-1 dark:bg-slate-700 dark:text-slate-300">
                <Calendar className="w-3 h-3" />
                {new Date(task.dueDate).toLocaleDateString(undefined, { month: 'short', day: 'numeric' })}
              </span>
            )}

            {task.tags && task.tags.length > 0 && task.tags.map(tag => (
              <span key={tag} className="text-[10px] px-2 py-1 rounded-md font-medium bg-slate-100 text-slate-600 flex items-center gap-1 dark:bg-slate-700 dark:text-slate-300">
                <Tag className="w-3 h-3" />
                {tag}
              </span>
            ))}
          </div>
        </div>
      )}
    </Draggable>
  );
};

export default TaskCard;
