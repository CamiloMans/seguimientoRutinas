import React, { useState, useEffect } from 'react';
import { Play, Square, RotateCcw, Clock, MapPin, Target, Plus, History, BarChart3, Settings } from 'lucide-react';
import { useTaskTimer } from '../hooks/useTaskTimer';
import { sections } from '../data/storeData';
import type { Store, Section, Location, Category, Task, TaskRecord } from '../types';

interface MainWorkspaceProps {
  initialConfig: {
    store: Store;
    collaboratorType: 'interno' | 'externo';
    section: Section;
  };
  onTaskComplete: (record: Omit<TaskRecord, 'id'>) => void;
  taskRecords: TaskRecord[];
  onNewSetup: () => void;
}

export function MainWorkspace({ initialConfig, onTaskComplete, taskRecords, onNewSetup }: MainWorkspaceProps) {
  const { isRunning, startTime, elapsedTime, startTimer, stopTimer, resetTimer, formatTime } = useTaskTimer();
  const [currentTask, setCurrentTask] = useState<{
    section: Section;
    location: Location | null;
    category: Category | null;
    task: Task | null;
  }>({
    section: initialConfig.section,
    location: null,
    category: null,
    task: null,
  });
  
  const [activeView, setActiveView] = useState<'timer' | 'history' | 'stats'>('timer');
  const [comments, setComments] = useState('');

  const handleStartTask = () => {
    if (currentTask.location && currentTask.category && currentTask.task) {
      startTimer();
    }
  };

  const handleStopTask = () => {
    if (startTime && currentTask.location && currentTask.category && currentTask.task) {
      const endTime = new Date();
      const record: Omit<TaskRecord, 'id'> = {
        collaboratorType: initialConfig.collaboratorType,
        storeBrand: initialConfig.store.brand,
        storeType: initialConfig.store.type,
        storeName: initialConfig.store.name,
        section: currentTask.section.name,
        location: currentTask.location.name,
        category: currentTask.category.name,
        task: currentTask.task.name,
        startTime: startTime.toISOString(),
        endTime: endTime.toISOString(),
        duration: elapsedTime,
        comments: comments || undefined,
        createdAt: new Date().toISOString(),
      };

      stopTimer();
      onTaskComplete(record);
      setComments('');
    }
  };

  const handleNextTask = () => {
    if (isRunning) {
      handleStopTask();
    }
    // Keep all current selections and auto-start new timer
    if (currentTask.location && currentTask.category && currentTask.task) {
      resetTimer();
      // Small delay to ensure timer is reset before starting
      setTimeout(() => {
        startTimer();
      }, 100);
    }
  };

  const canStartTask = currentTask.location && currentTask.category && currentTask.task && !isRunning;
  const canStopTask = isRunning;

  const getBrandColor = (brand: string) => {
    switch (brand) {
      case 'jumbo': return 'from-green-500 to-green-600';
      case 'santa-isabel': return 'from-red-500 to-red-600';
      case 'spid': return 'from-purple-500 to-purple-600';
      default: return 'from-gray-500 to-gray-600';
    }
  };

  const recentTasks = taskRecords.slice(-5).reverse();

  const todayStats = React.useMemo(() => {
    const today = new Date().toDateString();
    const todayRecords = taskRecords.filter(record => 
      new Date(record.createdAt).toDateString() === today
    );
    
    return {
      count: todayRecords.length,
      totalTime: todayRecords.reduce((sum, record) => sum + (record.duration || 0), 0),
      avgTime: todayRecords.length > 0 ? 
        todayRecords.reduce((sum, record) => sum + (record.duration || 0), 0) / todayRecords.length : 0
    };
  }, [taskRecords]);

  const formatDuration = (seconds: number): string => {
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    
    if (hours > 0) {
      return `${hours}h ${minutes}m`;
    }
    return `${minutes}m`;
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50 p-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="bg-white rounded-2xl shadow-lg p-6 mb-6">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div className="flex items-center space-x-4">
              <div className={`w-12 h-12 rounded-full bg-gradient-to-r ${getBrandColor(initialConfig.store.brand)} flex items-center justify-center`}>
                <span className="text-white font-bold text-lg">
                  {initialConfig.store.brand === 'jumbo' ? 'J' : 
                   initialConfig.store.brand === 'santa-isabel' ? 'SI' : 'S'}
                </span>
              </div>
              <div>
                <h1 className="text-2xl font-bold text-gray-800">{initialConfig.store.name}</h1>
                <p className="text-gray-600 capitalize">
                  {initialConfig.collaboratorType} • {currentTask.section.name}
                </p>
              </div>
            </div>
            
            <div className="flex items-center space-x-3">
              <div className="flex rounded-lg border border-gray-200 p-1">
                <button
                  onClick={() => setActiveView('timer')}
                  className={`flex items-center space-x-2 px-3 py-2 rounded transition-colors ${
                    activeView === 'timer' ? 'bg-blue-100 text-blue-700' : 'text-gray-600 hover:bg-gray-50'
                  }`}
                >
                  <Clock className="w-4 h-4" />
                  <span className="text-sm">Timer</span>
                </button>
                <button
                  onClick={() => setActiveView('history')}
                  className={`flex items-center space-x-2 px-3 py-2 rounded transition-colors ${
                    activeView === 'history' ? 'bg-blue-100 text-blue-700' : 'text-gray-600 hover:bg-gray-50'
                  }`}
                >
                  <History className="w-4 h-4" />
                  <span className="text-sm">Historial</span>
                </button>
                <button
                  onClick={() => setActiveView('stats')}
                  className={`flex items-center space-x-2 px-3 py-2 rounded transition-colors ${
                    activeView === 'stats' ? 'bg-blue-100 text-blue-700' : 'text-gray-600 hover:bg-gray-50'
                  }`}
                >
                  <BarChart3 className="w-4 h-4" />
                  <span className="text-sm">Stats</span>
                </button>
              </div>
              
              <button
                onClick={onNewSetup}
                className="flex items-center space-x-2 px-4 py-2 bg-gray-600 hover:bg-gray-700 text-white rounded-lg transition-colors"
              >
                <Settings className="w-4 h-4" />
                <span>Nueva Config</span>
              </button>
            </div>
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* Left Panel - Task Configuration */}
          <div className="lg:col-span-1 space-y-6">
            {/* Timer Display */}
            <div className="bg-white rounded-2xl shadow-lg p-6">
              <div className="text-center">
                <div className="text-5xl font-mono font-bold text-gray-800 mb-4">
                  {formatTime(elapsedTime)}
                </div>
                
                <div className="flex items-center justify-center space-x-3 mb-4">
                  {canStartTask && (
                    <button
                      onClick={handleStartTask}
                      className="flex items-center space-x-2 px-6 py-3 bg-green-600 hover:bg-green-700 text-white rounded-xl transition-all transform hover:scale-105"
                    >
                      <Play className="w-5 h-5" />
                      <span>Iniciar</span>
                    </button>
                  )}

                  {canStopTask && (
                    <button
                      onClick={handleStopTask}
                      className="flex items-center space-x-2 px-6 py-3 bg-red-600 hover:bg-red-700 text-white rounded-xl transition-all transform hover:scale-105"
                    >
                      <Square className="w-5 h-5" />
                      <span>Finalizar</span>
                    </button>
                  )}
                </div>

                <button
                  onClick={handleNextTask}
                  className="flex items-center space-x-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors mx-auto"
                >
                  <Plus className="w-4 h-4" />
                  <span>Siguiente Tarea</span>
                </button>

                <div className="mt-4 inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-gray-100">
                  <div className={`w-2 h-2 rounded-full ${isRunning ? 'bg-green-500 animate-pulse' : 'bg-gray-400'}`} />
                  <span className="text-sm text-gray-700">
                    {isRunning ? 'En progreso' : 'Detenido'}
                  </span>
                </div>
              </div>
            </div>

            {/* Task Selection */}
            <div className="bg-white rounded-2xl shadow-lg p-6">
              <h3 className="text-lg font-semibold text-gray-800 mb-4">Configurar Tarea</h3>
              
              {/* Section */}
              <div className="mb-4">
                <label className="block text-sm font-medium text-gray-700 mb-2">Sección</label>
                <select
                  value={currentTask.section.id}
                  onChange={(e) => {
                    const section = sections.find(s => s.id === e.target.value);
                    if (section) {
                      setCurrentTask({
                        section,
                        location: null,
                        category: null,
                        task: null,
                      });
                    }
                  }}
                  className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                >
                  {sections.map(section => (
                    <option key={section.id} value={section.id}>{section.name}</option>
                  ))}
                </select>
              </div>

              {/* Location */}
              <div className="mb-4">
                <label className="block text-sm font-medium text-gray-700 mb-2">Ubicación</label>
                <select
                  value={currentTask.location?.id || ''}
                  onChange={(e) => {
                    const location = currentTask.section.locations.find(l => l.id === e.target.value);
                    setCurrentTask({
                      ...currentTask,
                      location: location || null,
                    });
                  }}
                  className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                >
                  <option value="">Seleccionar ubicación</option>
                  {currentTask.section.locations.map(location => (
                    <option key={location.id} value={location.id}>{location.name}</option>
                  ))}
                </select>
              </div>

              {/* Category */}
              <div className="mb-4">
                <label className="block text-sm font-medium text-gray-700 mb-2">Categoría</label>
                <select
                  value={currentTask.category?.id || ''}
                  onChange={(e) => {
                    const category = currentTask.section.categories.find(c => c.id === e.target.value);
                    setCurrentTask({
                      ...currentTask,
                      category: category || null,
                      task: null,
                    });
                  }}
                  className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                >
                  <option value="">Seleccionar categoría</option>
                  {currentTask.section.categories.map(category => (
                    <option key={category.id} value={category.id}>{category.name}</option>
                  ))}
                </select>
              </div>

              {/* Task */}
              {currentTask.category && (
                <div className="mb-4">
                  <label className="block text-sm font-medium text-gray-700 mb-2">Tarea</label>
                  <select
                    value={currentTask.task?.id || ''}
                    onChange={(e) => {
                      const task = currentTask.category?.tasks.find(t => t.id === e.target.value);
                      setCurrentTask({
                        ...currentTask,
                        task: task || null,
                      });
                    }}
                    className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="">Seleccionar tarea</option>
                    {currentTask.category.tasks.map(task => (
                      <option key={task.id} value={task.id}>{task.name}</option>
                    ))}
                  </select>
                </div>
              )}

              {/* Comments */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Comentarios (Opcional)</label>
                <textarea
                  value={comments}
                  onChange={(e) => setComments(e.target.value)}
                  placeholder="Observaciones sobre la tarea..."
                  className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 resize-none"
                  rows={3}
                />
              </div>
            </div>
          </div>

          {/* Right Panel - Content */}
          <div className="lg:col-span-2">
            {activeView === 'timer' && (
              <div className="space-y-6">
                {/* Today's Stats */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="bg-white rounded-xl shadow-lg p-6 text-center">
                    <div className="text-2xl font-bold text-blue-600 mb-2">{todayStats.count}</div>
                    <div className="text-gray-600">Tareas Hoy</div>
                  </div>
                  <div className="bg-white rounded-xl shadow-lg p-6 text-center">
                    <div className="text-2xl font-bold text-green-600 mb-2">{formatDuration(todayStats.totalTime)}</div>
                    <div className="text-gray-600">Tiempo Total</div>
                  </div>
                  <div className="bg-white rounded-xl shadow-lg p-6 text-center">
                    <div className="text-2xl font-bold text-purple-600 mb-2">{formatDuration(todayStats.avgTime)}</div>
                    <div className="text-gray-600">Promedio</div>
                  </div>
                </div>

                {/* Recent Tasks */}
                <div className="bg-white rounded-xl shadow-lg p-6">
                  <h3 className="text-lg font-semibold text-gray-800 mb-4">Tareas Recientes</h3>
                  {recentTasks.length === 0 ? (
                    <p className="text-gray-500 text-center py-8">No hay tareas registradas aún</p>
                  ) : (
                    <div className="space-y-3">
                      {recentTasks.map((record) => (
                        <div key={record.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                          <div>
                            <p className="font-medium text-gray-800">{record.task}</p>
                            <p className="text-sm text-gray-500">{record.location} • {record.category}</p>
                          </div>
                          <div className="text-right">
                            <p className="font-medium text-gray-800">{formatDuration(record.duration || 0)}</p>
                            <p className="text-xs text-gray-500">
                              {new Date(record.createdAt).toLocaleTimeString('es-ES', { 
                                hour: '2-digit', 
                                minute: '2-digit' 
                              })}
                            </p>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            )}

            {activeView === 'history' && (
              <div className="bg-white rounded-xl shadow-lg p-6">
                <h3 className="text-lg font-semibold text-gray-800 mb-4">Historial Completo</h3>
                {taskRecords.length === 0 ? (
                  <p className="text-gray-500 text-center py-8">No hay registros disponibles</p>
                ) : (
                  <div className="space-y-3 max-h-96 overflow-y-auto">
                    {taskRecords.slice().reverse().map((record) => (
                      <div key={record.id} className="border border-gray-200 rounded-lg p-4">
                        <div className="flex items-center justify-between mb-2">
                          <h4 className="font-medium text-gray-800">{record.task}</h4>
                          <span className="text-sm font-medium text-blue-600">{formatDuration(record.duration || 0)}</span>
                        </div>
                        <div className="text-sm text-gray-600 space-y-1">
                          <p><MapPin className="w-3 h-3 inline mr-1" />{record.section} • {record.location}</p>
                          <p><Target className="w-3 h-3 inline mr-1" />{record.category}</p>
                          <p className="text-xs text-gray-500">
                            {new Date(record.createdAt).toLocaleDateString('es-ES')} {new Date(record.createdAt).toLocaleTimeString('es-ES')}
                          </p>
                          {record.comments && (
                            <p className="text-xs text-gray-600 italic">"{record.comments}"</p>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {activeView === 'stats' && (
              <div className="space-y-6">
                <div className="bg-white rounded-xl shadow-lg p-6">
                  <h3 className="text-lg font-semibold text-gray-800 mb-4">Estadísticas Generales</h3>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    <div className="text-center">
                      <div className="text-2xl font-bold text-blue-600">{taskRecords.length}</div>
                      <div className="text-sm text-gray-600">Total Tareas</div>
                    </div>
                    <div className="text-center">
                      <div className="text-2xl font-bold text-green-600">
                        {formatDuration(taskRecords.reduce((sum, r) => sum + (r.duration || 0), 0))}
                      </div>
                      <div className="text-sm text-gray-600">Tiempo Total</div>
                    </div>
                    <div className="text-center">
                      <div className="text-2xl font-bold text-purple-600">
                        {taskRecords.length > 0 ? 
                          formatDuration(taskRecords.reduce((sum, r) => sum + (r.duration || 0), 0) / taskRecords.length) : 
                          '0m'
                        }
                      </div>
                      <div className="text-sm text-gray-600">Promedio</div>
                    </div>
                    <div className="text-center">
                      <div className="text-2xl font-bold text-orange-600">
                        {new Set(taskRecords.map(r => r.section)).size}
                      </div>
                      <div className="text-sm text-gray-600">Secciones</div>
                    </div>
                  </div>
                </div>

                {/* Top Tasks */}
                <div className="bg-white rounded-xl shadow-lg p-6">
                  <h3 className="text-lg font-semibold text-gray-800 mb-4">Tareas Más Realizadas</h3>
                  {taskRecords.length === 0 ? (
                    <p className="text-gray-500 text-center py-4">No hay datos disponibles</p>
                  ) : (
                    <div className="space-y-2">
                      {Object.entries(
                        taskRecords.reduce((acc, record) => {
                          const key = record.task;
                          if (!acc[key]) acc[key] = { count: 0, totalTime: 0 };
                          acc[key].count += 1;
                          acc[key].totalTime += record.duration || 0;
                          return acc;
                        }, {} as Record<string, { count: number; totalTime: number }>)
                      )
                        .sort(([,a], [,b]) => b.count - a.count)
                        .slice(0, 5)
                        .map(([task, stats]) => (
                          <div key={task} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                            <div>
                              <p className="font-medium text-gray-800">{task}</p>
                              <p className="text-sm text-gray-500">{stats.count} veces</p>
                            </div>
                            <div className="text-right">
                              <p className="font-medium text-gray-800">{formatDuration(stats.totalTime)}</p>
                              <p className="text-sm text-gray-500">total</p>
                            </div>
                          </div>
                        ))}
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}