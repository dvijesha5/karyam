import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { DragDropContext } from '@hello-pangea/dnd';
import { ChevronLeft, Plus } from 'lucide-react';
import api from '../utils/api';
import Column from '../components/Column';

const BoardView = () => {
  const { id } = useParams();
  const [board, setBoard] = useState(null);
  const [columns, setColumns] = useState([]);
  const [tasks, setTasks] = useState({}); // { columnId: [task1, task2] }
  const [loading, setLoading] = useState(true);
  const [isAddingCol, setIsAddingCol] = useState(false);
  const [newColTitle, setNewColTitle] = useState('');

  useEffect(() => {
    const fetchBoardData = async () => {
      try {
        const [boardRes, colRes, taskRes] = await Promise.all([
          api.get(`/boards/${id}`),
          api.get(`/columns/board/${id}`),
          api.get(`/tasks/board/${id}`),
        ]);

        setBoard(boardRes.data);
        setColumns(colRes.data);

        const taskMap = {};
        colRes.data.forEach(col => {
          taskMap[col._id] = taskRes.data
            .filter(t => t.columnId === col._id)
            .sort((a, b) => a.order - b.order);
        });
        setTasks(taskMap);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchBoardData();
  }, [id]);

  const handleAddColumn = async (e) => {
    e.preventDefault();
    if (!newColTitle.trim()) return;
    try {
      const res = await api.post('/columns', { title: newColTitle, boardId: id });
      setColumns([...columns, res.data]);
      setTasks({ ...tasks, [res.data._id]: [] });
      setNewColTitle('');
      setIsAddingCol(false);
    } catch(err) {
      console.error(err);
    }
  };

  const handleDeleteColumn = async (colId) => {
    if (!window.confirm('Delete this column?')) return;
    try {
      await api.delete(`/columns/${colId}`);
      setColumns(columns.filter(c => c._id !== colId));
      const newTasks = {...tasks};
      delete newTasks[colId];
      setTasks(newTasks);
    } catch(err) {
      console.error(err);
    }
  };

  const handleAddTask = async (columnId, title) => {
    try {
      const res = await api.post('/tasks', { title, columnId });
      setTasks({
        ...tasks,
        [columnId]: [...tasks[columnId], res.data]
      });
    } catch(err) {
      console.error(err);
    }
  };

  const handleDeleteTask = async (taskId) => {
    if (!window.confirm('Delete this task?')) return;
    try {
      await api.delete(`/tasks/${taskId}`);
      // Find and remove from state locally
      const newTasks = { ...tasks };
      for (const colId in newTasks) {
        newTasks[colId] = newTasks[colId].filter(t => t._id !== taskId);
      }
      setTasks(newTasks);
    } catch(err) {
      console.error(err);
    }
  }

  const onDragEnd = async (result) => {
    const { source, destination } = result;

    if (!destination) return;
    if (source.droppableId === destination.droppableId && source.index === destination.index) return;

    const sourceColId = source.droppableId;
    const destColId = destination.droppableId;

    const sourceTasks = [...tasks[sourceColId]];
    const destTasks = sourceColId === destColId ? sourceTasks : [...tasks[destColId]];

    const [draggedTask] = sourceTasks.splice(source.index, 1);

    if (sourceColId !== destColId) {
      draggedTask.columnId = destColId;
    }

    destTasks.splice(destination.index, 0, draggedTask);

    const newTasksState = {
      ...tasks,
      [sourceColId]: sourceTasks,
      [destColId]: destTasks,
    };

    setTasks(newTasksState);

    // Prepare batch update for server
    const updates = [];
    
    // Update orders for destination column
    destTasks.forEach((t, i) => {
      updates.push({ _id: t._id, order: i, columnId: destColId });
    });

    // If moved between columns, also update source column orders
    if (sourceColId !== destColId) {
      sourceTasks.forEach((t, i) => {
        updates.push({ _id: t._id, order: i, columnId: sourceColId });
      });
    }

    try {
      await api.put('/tasks/orders', { updates });
    } catch (err) {
      console.error('Failed to stick task orders', err);
      // rollback could be implemented here
    }
  };

  if (loading) return <div className="p-8">Loading board...</div>;
  if (!board) return <div className="p-8">Board not found</div>;

  return (
    <div className="flex-1 flex flex-col h-full overflow-hidden bg-slate-50 dark:bg-slate-900 absolute inset-0 pt-16">
      <header className="px-6 py-4 glass shrink-0 flex items-center justify-between z-10 border-b border-slate-200 dark:border-slate-800">
        <div className="flex items-center gap-4">
          <Link to="/" className="p-2 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg transition-colors text-slate-500">
            <ChevronLeft className="w-5 h-5" />
          </Link>
          <h1 className="text-xl font-bold text-slate-800 dark:text-white">{board.title}</h1>
        </div>
        
        <div className="flex items-center gap-3">
          <div className="text-sm font-medium text-slate-500">
            {columns.length} columns
          </div>
        </div>
      </header>

      <div className="flex-1 overflow-x-auto overflow-y-hidden p-6 relative">
        <DragDropContext onDragEnd={onDragEnd}>
          <div className="flex items-start gap-6 h-full absolute">
            {columns.map(column => (
              <Column 
                key={column._id} 
                column={column} 
                tasks={tasks[column._id] || []}
                onAddTask={handleAddTask}
                onDeleteColumn={handleDeleteColumn}
                onDeleteTask={handleDeleteTask}
              />
            ))}

            <div className="w-80 shrink-0">
              {isAddingCol ? (
                <form onSubmit={handleAddColumn} className="glass p-3 rounded-xl border border-primary/30 flex flex-col gap-2 shadow-sm">
                  <input
                    type="text"
                    autoFocus
                    value={newColTitle}
                    onChange={(e) => setNewColTitle(e.target.value)}
                    placeholder="Enter column name..."
                    className="w-full px-3 py-2 text-sm rounded-lg border border-slate-300 focus:ring-2 focus:ring-primary/50 outline-none"
                  />
                  <div className="flex gap-2">
                    <button type="submit" className="flex-1 bg-primary text-white py-1.5 rounded-lg text-sm font-medium">Add</button>
                    <button type="button" onClick={() => setIsAddingCol(false)} className="px-3 py-1.5 bg-slate-100 text-slate-600 rounded-lg text-sm font-medium hover:bg-slate-200">Cancel</button>
                  </div>
                </form>
              ) : (
                <button 
                  onClick={() => setIsAddingCol(true)}
                  className="flex items-center justify-center gap-2 w-full py-4 rounded-xl border-2 border-dashed border-slate-300 dark:border-slate-700 text-slate-500 hover:text-primary hover:border-primary hover:bg-primary/5 transition-colors font-medium backdrop-blur-sm"
                >
                  <Plus className="w-5 h-5" />
                  Add another column
                </button>
              )}
            </div>
          </div>
        </DragDropContext>
      </div>
    </div>
  );
};

export default BoardView;
