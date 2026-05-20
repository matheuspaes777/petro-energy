const ProjectService = {
  // Mock dos posts do Feed
  getPosts() {
    return [
      {
        id: 1,
        titulo: 'Exploração Responsável na Margem Equatorial',
        resumo: 'Investimentos em tecnologia de ponta para garantir a máxima segurança ambiental e eficiência na nova fronteira exploratória.',
        conteudo: 'A Petro Energy investe continuamente em simulações digitais e monitoramento via satélite para garantir que a exploração de combustíveis fósseis na Margem Equatorial ocorra com risco zero, gerando empregos e energia para o país.'
      },
      {
        id: 2,
        titulo: 'Modernização de Refinarias e Baixa Emissão',
        resumo: 'Novos processos de refino reduzem o impacto ambiental e otimizam a produção de combustíveis essenciais.',
        conteudo: 'Através da implementação de catalisadores de última geração, conseguimos reduzir em 25% a emissão de gases de efeito estufa durante o refino do petróleo bruto, provando que o petróleo é a ponte para o desenvolvimento.'
      },
      {
        id: 3,
        titulo: 'Gás Natural: A Energia da Transição',
        resumo: 'Como nossos projetos de infraestrutura de gás garantem a segurança energética com menor pegada de carbono.',
        conteudo: 'O gás natural é um pilar estratégico da Petro Energy. Nossos novos gasodutos conectam as bacias produtoras diretamente aos centros industriais, garantindo energia firme e limpa para a transição industrial.'
      }
    ];
  },

  // Mock dos Projetos Sociais
  getProjetosSociais() {
    return [
      { nome: 'Energia para o Futuro', descricao: 'Capacitação técnica em TI e automação para jovens de comunidades carentes.' },
      { nome: 'Mar Limpo', descricao: 'Apoio financeiro e operacional a ONGs de preservação da fauna marinha no litoral.' },
      { nome: 'Esporte que Transforma', descricao: 'Patrocínio de escolinhas de esportes nas regiões periféricas próximas às refinarias.' }
    ];
  }
};