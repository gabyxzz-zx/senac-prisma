export const formatDate = (date) => date;

export const getStatusColor = (status) => {
  if (status === 'Ativa' || status === 'Concluída') return '#3CC9A3';
  if (status === 'Encerrada') return '#E05E5E';
  return '#2D7EF7';
};