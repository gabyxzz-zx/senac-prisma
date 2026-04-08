export const avaliacoes = [
  { id: '1', titulo: 'Prova de Matemática', envio: '10/05/2024', status: 'Ativa' },
  { id: '2', titulo: 'Trabalho de História', envio: '05/05/2024', status: 'Encerrada' },
  { id: '3', titulo: 'Teste de Geografia', envio: '01/05/2024', status: 'Encerrada' },
  { id: '4', titulo: 'Questionário de Inglês', envio: '15/04/2024', status: 'Encerrada' },
];

export const atividadesPendentes = [
  { id: '1', titulo: 'Prova de Matemática', envio: '10/05/2024', status: 'Pendente' },
  { id: '2', titulo: 'Trabalho de História', envio: '05/05/2024', status: 'Pendente' },
  { id: '3', titulo: 'Teste de Geografia', envio: '01/05/2024', status: 'Pendente' },
];

export const atividadesConcluidas = [
  { id: '4', titulo: 'Trabalho de Ciências', envio: '01/05/2024', nota: '8,5', status: 'Concluída' },
  { id: '5', titulo: 'Trabalho de Inglês', envio: '15/04/2024', nota: '5,5', status: 'Concluída' },
  { id: '6', titulo: 'Trabalho de Geografia', envio: '01/05/2024', nota: '4,0', status: 'Concluída' },
];

export const medias = [
  { disciplina: 'Matemática', valor: 0.86 },
  { disciplina: 'História', valor: 0.72 },
  { disciplina: 'Geografia', valor: 0.65 },
  { disciplina: 'Inglês', valor: 0.79 },
  { disciplina: 'Ciências', valor: 0.52 },
];

export const desempenhoTurma = {
  mediaGeral: 7.5,
  frequenciaMedia: '88%',
  atividadesEntregues: 145,
  totalEsperado: 180,
  topDificuldades: ['Equações de 2º Grau', 'Interpretação de Texto', 'Revolução Industrial'],
};

export const alunosDestaque = [
  { id: '1', nome: 'Ana Costa', media: 9.5, progresso: 1.0 },
  { id: '2', nome: 'João Silva', media: 7.8, progresso: 0.8 },
  { id: '3', nome: 'Beatriz Lima', media: 5.2, progresso: 0.4, alerta: true },
];

export const metricasIndividuaisAluno = {
  pontosFortes: ['Raciocínio Lógico', 'Participação'],
  pontosMelhoria: ['Gestão de Tempo', 'Escrita'],
  evolucaoMensal: [6.0, 6.5, 7.8, 7.5], // Notas dos últimos 4 meses
};

export const tarefasConcluidas = [
  { id: '1', titulo: 'Trabalho de Ciências', envio: '01/05/2024', nota: '8,5' },
  { id: '2', titulo: 'Trabalho de Inglês', envio: '15/04/2024', nota: '5,5' },
  { id: '3', titulo: 'Trabalho de Geografia', envio: '01/05/2024', nota: '4,0' },
];

export const notificacoes = [
  { id: '1', titulo: 'Nova avaliação publicada', texto: 'A Prova de Matemática foi disponibilizada.', hora: '08:30' },
  { id: '2', titulo: 'Prazo próximo', texto: 'O Trabalho de História vence amanhã.', hora: '11:15' },
  { id: '3', titulo: 'Atividade corrigida', texto: 'Seu Trabalho de Ciências recebeu nota 8,5.', hora: '14:40' },
];