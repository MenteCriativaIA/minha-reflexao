import React, { useState, useEffect } from 'react';

function App() {
  const [currentChapter, setCurrentChapter] = useState(0);
  const [displayText, setDisplayText] = useState('');
  const [isTyping, setIsTyping] = useState(false);

  const chapters = [
    {
      title: 'O Ciclo Vicioso',
      content: 'Diagnóstico do Seu Padrão Comportamental: O Ciclo Vicioso de Hiperacúmulo e FOMO\n\nLeandro, vamos direto ao ponto: você está preso em um loop neuroquímico que eu vejo em dezenas de fundadores de startups e nômades digitais hiperativos como você. Com mais de 1.200 tarefas abertas, 168 sem responsáveis, e uma salada de projetos que vão de bots de criptomoedas a impressoras 3D eróticas, seu cérebro está operando em modo de sobrevivência primitiva, mas adaptado à era digital. Aqui está o porquê, baseado em neurociência aplicada.\n\nSeu FOMO extremo não é só medo de perder oportunidades — é uma resposta hiperativa do sistema límbico, onde o núcleo accumbens libera dopamina toda vez que você "captura" uma ideia nova. Desde os 13 anos, você treinou seu cérebro para ver oportunidades em tudo, o que é um traço genial para inovação, mas agora virou uma armadilha. Cada ideia não capturada ativa o córtex pré-frontal como uma ameaça existencial, disparando cortisol (hormônio do estresse) e criando ansiedade crônica. Isso explica por que você acumula: o cérebro interpreta "mais informação/projetos" como segurança contra o desconhecido. Psicologicamente, isso gera exaustão emocional — você se sente sobrecarregado, mas viciado na ilusão de controle. Produtivamente, é um desastre: dispersão severa leva a zero tração real, com projetos paralisados em fases iniciais, misturando pessoal (como "quebrar padrões") com profissional (como TikTok Shop), sem priorização. O impacto? Paralisia decisória, sono ruim, e uma autoimagem inflada de "produtivo" que mascara o burnout iminente. Você é talentoso, mas está à beira do colapso porque seu cérebro hipercriativo não tem freios — o FOMO alimenta isso, transformando curiosidade em compulsão, e cada aba do Chrome ou lista no ClickUp reforça o ciclo.'
    },
    {
      title: 'A Armadilha da Produtividade Falsa',
      content: 'A Armadilha da Produtividade Falsa: Dopamina, Ansiedade e Autoengano\n\nAqui está a verdade brutal: criar tarefas, listas e pastas no ClickUp não é produtividade — é um mecanismo de defesa que dá um hit rápido de dopamina sem custo real de execução. Neurocientificamente, registrar uma ideia ativa o circuito de recompensa (via dopamina no striatum), dando a sensação de progresso imediato, como se você estivesse "avançando". Mas é falso: é procrastinação disfarçada, onde você gasta energia em organização infinita em vez de fechamento. Isso eleva a ansiedade porque o cérebro acumula "dívidas cognitivas" — tarefas abertas criam ruído mental constante, ativando o modo de luta ou fuga, o que drena sua capacidade executiva (córtex pré-frontal). Relacionado à sua autoimagem: você se vê como um empreendedor multitarefa de alta performance, mas isso é autoengano — tarefas duplicadas (como múltiplas listas de planejamento de conteúdo) e projetos não finalizados reforçam uma narrativa de "potencial ilimitado", enquanto na realidade geram frustração e baixa autoeficácia. Eu vejo isso em clientes que, como você, usam ferramentas como ClickUp para "controlar o caos", mas acabam com mais caos, perpetuando um ciclo onde a dopamina da captura suplanta a satisfação da conclusão. Resultado? Você se sente "ocupado", mas vazio, com performance real perto de zero.'
    },
    {
      title: 'Plano de Ação Personalizado',
      content: 'Plano de Ação Personalizado: Reduza Ansiedade, Foque Execução e Construa Hierarquia\n\nVocê não precisa de motivação genérica — precisa de um sistema que respeite sua mente hipercriativa, mas imponha limites brutais. Vamos estruturar isso com base no seu ClickUp atual, transformando o caos em tração sequencial. Implemente isso imediatamente, uma etapa por dia, para evitar sobrecarga. O foco é reduzir ansiedade desligando o FOMO, criando critérios lógicos e sequenciando projetos para execução real.\n\n1. Reduza Ansiedade por Acúmulo: Desligue a Urgência de Captura\n- Técnica Imediata de Descompressão: Comece com uma "limpeza cerebral" diária de 10 minutos. Sente-se, respire fundo três vezes, e liste apenas 3 ideias flutuantes no dia — nada mais. Use um bloco de notas físico (não digital) para capturar, mas proíba adicionar ao ClickUp até o final do dia. Isso treina o cérebro a tolerar "perda" sem pânico, reduzindo picos de cortisol. Por quê? Seu FOMO é uma ilusão — 90% das ideias "urgentes" evaporam sem impacto real.\n- Limite Digital Rígido: Feche todas as abas do Chrome exceto 5 por sessão de trabalho. Use uma extensão como OneTab para agrupar o resto em uma lista "ver depois" — mas defina uma regra: revise apenas uma vez por semana, deletando 50% sem ler. Isso corta a dopamina da multitarefa e baixa a ansiedade em 30-40% em uma semana, baseado em estudos de neuroprodutividade.\n\n2. Critério Lógico para Manter ou Arquivar: Sem Culpa, Só Dados\n- Matriz de Decisão Simples: Para cada projeto/tarefa, avalie em 3 eixos (pontue de 1-10): (1) Potencial de Receita/Impacto (curto prazo, <6 meses); (2) Esforço Necessário (tempo/energia); (3) Alinhamento com Objetivo Principal (defina um agora, ex: "Gerar renda passiva via IA"). Se a soma <15, arquive. Aplique isso a todas as 1.200 tarefas: priorize as 168 sem responsáveis primeiro — atribua ou delete 80% delas hoje. Isso elimina autoengano, focando em valor real em vez de volume.\n- Regra de Arquivamento Sem Culpa: Crie uma pasta "Arquivado" no Space PMO. Mova projetos lá com uma nota: "Arquivado em [data] — revisitar se [condição específica, ex: receita >R$10k/mês]". Isso libera espaço mental, ensinando que "perder" é ganho — seu cérebro se adapta em 2-3 semanas, reduzindo FOMO via plasticidade neural.\n\n3. Sistema de Foco e Execução: Hierarquia Mental e Prática Baseada no Seu ClickUp\nRespeitando sua hipercriatividade, vamos hierarquizar seus Spaces e projetos existentes em uma estrutura sequencial: foque em 1-2 projetos por vez, transformando paralelos em fila. Baseado no que você compartilhou, eis a análise brutal:\n- Projetos a Congelar Imediatamente (Pausa Total, Sem Toque por 3 Meses): Impressora 3D - Produtos eróticos - TikTok Shop marca própria, Crir bot de Criptomoedas / Copy trader, Canal Dark de música / Yoga / Aleatório, Vídeo react de gringo - dublagem de graça, Projeto Priscila e Leandro.\n- Projetos com Potencial Real de Curto Prazo (Foco Sequencial Agora): Agência de Agentes de IA / Criar Agencia de Agentes de IA, TikTok Shop / Amazon KDP, MicroSaaS - IA´s personalizadas pra influenciadores.\n- Projetos a Arquivar Sem Culpa (Delete ou Mova para "Ideias Mortas"): Sites ganhar 300mil/mês - Funcionais podem, Dropshipping, Funil Grátis / Aplicação Direta / Sessão estratégica, Tarefas pessoais como "quebrar padrões".\n- Hierarquia Prática no ClickUp: Nível 1 (Core): Space PMO como centro. Nível 2 (Suporte): Integre Marketing e Comercial. Nível 3 (Pessoal): Isole Space Pessoal. Rotina Diária: Manhã: 1 hora para tarefa principal. Tarde: Execução. Noite: Review (conclua 3 tarefas/dia, mínimo).\n\n4. Lidando Tecnicamente com o Medo de Perder Oportunidades\n- Definir Timing Real (Não Ilusório): Use uma métrica objetiva: para cada ideia, calcule "Janela de Oportunidade" = (Tendência de Mercado x Sua Capacidade Atual) / Risco de Execução.\n- Transformar Projetos em Ativos Sequenciais: Pare o paralelismo — crie uma "fila de projetos" no Space PMO. Cada projeto vira um "ativo" só após MVP validado e renda inicial.'
    }
  ];

  useEffect(() => {
    try {
      setIsTyping(true);
      setDisplayText('');
      const text = chapters[currentChapter].content;
      let index = 0;

      const timer = setInterval(() => {
        if (index < text.length) {
          setDisplayText(text.substring(0, index + 1));
          index++;
        } else {
          setIsTyping(false);
          clearInterval(timer);
        }
      }, 15);

      return () => {
        clearInterval(timer);
        setIsTyping(false);
      };
    } catch (error) {
      console.error('Erro:', error);
      setDisplayText(chapters[currentChapter].content);
      setIsTyping(false);
    }
  }, [currentChapter]);

  return (
    <div className="app-container">
      <div className="sidebar">
        <h2 className="sidebar-title">
          DIAGNOSTICO NEURAL
        </h2>
        {chapters.map((chapter, idx) => (
          <button
            key={idx}
            onClick={() => setCurrentChapter(idx)}
            className={`chapter-button ${currentChapter === idx ? 'active' : ''}`}
          >
            Cap. {idx + 1}: {chapter.title}
          </button>
        ))}
      </div>

      <div className="main-content">
        <div className="content-wrapper">
          <h2 className="content-title">
            {chapters[currentChapter].title}
          </h2>
          <div className="content-text">
            {displayText}
            {isTyping && <span className="typing-cursor">|</span>}
          </div>
        </div>
      </div>
    </div>
  );
}
export default App;
