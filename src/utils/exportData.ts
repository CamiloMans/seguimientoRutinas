import type { TaskRecord } from '../types';

export function exportToCSV(records: TaskRecord[], filename: string = 'tareas_jumbo') {
  if (records.length === 0) {
    alert('No hay registros para exportar');
    return;
  }

  const headers = [
    'ID',
    'Tipo de Colaborador',
    'Bandera',
    'Tipo de Local',
    'Local',
    'Sección',
    'Ubicación',
    'Categoría',
    'Tarea',
    'Fecha de Inicio',
    'Hora de Inicio',
    'Fecha de Término',
    'Hora de Término',
    'Duración (minutos)',
    'Comentarios',
    'Fecha de Creación'
  ];

  const csvContent = [
    headers.join(','),
    ...records.map(record => {
      const startDate = record.startTime ? new Date(record.startTime) : null;
      const endDate = record.endTime ? new Date(record.endTime) : null;
      const createdDate = new Date(record.createdAt);
      
      return [
        record.id,
        record.collaboratorType === 'externo' ? 'Externo' : 'Interno',
        record.storeBrand,
        record.storeType,
        `"${record.storeName}"`,
        `"${record.section}"`,
        `"${record.location}"`,
        `"${record.category}"`,
        `"${record.task}"`,
        startDate ? startDate.toLocaleDateString('es-ES') : '',
        startDate ? startDate.toLocaleTimeString('es-ES') : '',
        endDate ? endDate.toLocaleDateString('es-ES') : '',
        endDate ? endDate.toLocaleTimeString('es-ES') : '',
        record.duration ? Math.round(record.duration / 60) : '',
        record.comments ? `"${record.comments.replace(/"/g, '""')}"` : '',
        createdDate.toLocaleDateString('es-ES') + ' ' + createdDate.toLocaleTimeString('es-ES')
      ].join(',');
    })
  ].join('\n');

  const blob = new Blob(['\uFEFF' + csvContent], { type: 'text/csv;charset=utf-8;' });
  const link = document.createElement('a');
  const url = URL.createObjectURL(blob);
  link.setAttribute('href', url);
  link.setAttribute('download', `${filename}_${new Date().toISOString().split('T')[0]}.csv`);
  link.style.visibility = 'hidden';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}

export function exportToJSON(records: TaskRecord[], filename: string = 'tareas_jumbo') {
  if (records.length === 0) {
    alert('No hay registros para exportar');
    return;
  }

  const jsonContent = JSON.stringify(records, null, 2);
  const blob = new Blob([jsonContent], { type: 'application/json' });
  const link = document.createElement('a');
  const url = URL.createObjectURL(blob);
  link.setAttribute('href', url);
  link.setAttribute('download', `${filename}_${new Date().toISOString().split('T')[0]}.json`);
  link.style.visibility = 'hidden';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}