const baseConhecimento = {
  area: {
    pergunta: "Qual é a área de atuação da Engenharia Civil?",
    resposta: `<strong>1. Área de Atuação:</strong><br>
    A Engenharia Civil atua no planejamento, projeto, construção, manutenção e demolição de infraestruturas físicas. Os principais ramos incluem:<br>
    • <strong>Construção Civil:</strong> edifícios residenciais, comerciais e industriais.<br>
    • <strong>Infraestrutura e Transportes:</strong> rodovias, pontes, túneis, portos e aeroportos.<br>
    • <strong>Saneamento e Recursos Hídricos:</strong> redes de água, esgoto, barragens e drenagem.<br>
    • <strong>Geotecnia e Fundações:</strong> estudo de solos, contenções e estruturas subterrâneas.`
  },
  atividades: {
    pergunta: "Quais são as principais atividades do dia a dia?",
    resposta: `<strong>2. Principais Atividades:</strong><br>
    • Elaborar projetos estruturais, hidráulicos e de fundações.<br>
    • Calcular resistência de materiais e dimensionar estruturas.<br>
    • Gerenciar canteiros de obras, cronogramas, orçamentos e equipes.<br>
    • Realizar vistorias técnicas, laudos de segurança e controle de qualidade.<br>
    • Garantir que a obra siga normas técnicas e leis ambientais.`
  },
  habilidades: {
    pergunta: "Quais habilidades são necessárias para essa profissão?",
    resposta: `<strong>3. Habilidades Necessárias:</strong><br>
    • <strong>Técnicas (Hard Skills):</strong> raciocínio lógico, matemática, física, leitura de plantas e domínio de softwares como AutoCAD, Revit (BIM) e Excel.<br>
    • <strong>Comportamentais (Soft Skills):</strong> liderança de equipes, comunicação clara, organização, resolução de problemas sob pressão e atenção aos detalhes.`
  },
  formacao: {
    pergunta: "Qual a formação ou cursos recomendados?",
    resposta: `<strong>4. Formação e Cursos Recomendados:</strong><br>
    • <strong>Graduação:</strong> Bacharelado em Engenharia Civil (duração média de 5 anos) + registro profissional no <strong>CREA</strong>.<br>
    • <strong>Cursos Técnicos (antes ou durante):</strong> Técnico em Edificações ou Agrimensura.<br>
    • <strong>Cursos Complementares:</strong> Modelagem BIM (Revit), AutoCAD, Gestão de Projetos, MS Project e Segurança do Trabalho.`
  },
  mercado: {
    pergunta: "Quais são as possibilidades no mercado de trabalho?",
    resposta: `<strong>5. Possibilidades no Mercado de Trabalho:</strong><br>
    • <strong>Setor Privado:</strong> construtoras, incorporadoras, escritórios de projetos e consultorias.<br>
    • <strong>Setor Público:</strong> concursos para prefeituras, órgãos de infraestrutura, saneamento e fiscalização de obras.<br>
    • <strong>Empreendedorismo:</strong> atuar como engenheiro autônomo, abrir própria empresa de reformas, perícias ou gerenciamento de obras.<br>
    • <strong>Tendências em alta:</strong> construções sustentáveis, cidades inteligentes e digitalização com BIM.`
  }
};

const chatMessages = document.getElementById("chatMessages");
const userInput = document.getElementById("userInput");

function adicionarMensagem(texto, remetente) {
  const div = document.createElement("div");
  div.classList.add("message", remetente === "user" ? "user-message" : "bot-message");
  div.innerHTML = texto;
  chatMessages.appendChild(div);
  chatMessages.scrollTop = chatMessages.scrollHeight;
}

function selecionarTopico(chave) {
  const item = baseConhecimento[chave];
  adicionarMensagem(item.pergunta, "user");

  setTimeout(() => {
    adicionarMensagem(item.resposta, "bot");
  }, 400);
}

function enviarMensagem() {
  const texto = userInput.value.trim();
  if (!texto) return;

  adicionarMensagem(texto, "user");
  userInput.value = "";

  setTimeout(() => {
    const resposta = gerarRespostaPorTexto(texto.toLowerCase());
    adicionarMensagem(resposta, "bot");
  }, 450);
}

function gerarRespostaPorTexto(texto) {
  if (texto.includes("área") || texto.includes("area") || texto.includes("atuação") || texto.includes("atuacao") || texto.includes("ramo")) {
    return baseConhecimento.area.resposta;
  }
  if (texto.includes("atividade") || texto.includes("faz") || texto.includes("rotina") || texto.includes("trabalho")) {
    return baseConhecimento.atividades.resposta;
  }
  if (texto.includes("habilidade") || texto.includes("perfil") || texto.includes("precisa") || texto.includes("competência")) {
    return baseConhecimento.habilidades.resposta;
  }
  if (texto.includes("formação") || texto.includes("formacao") || texto.includes("curso") || texto.includes("faculdade") || texto.includes("estudar")) {
    return baseConhecimento.formacao.resposta;
  }
  if (texto.includes("mercado") || texto.includes("emprego") || texto.includes("oportunidade") || texto.includes("vaga") || texto.includes("salário")) {
    return baseConhecimento.mercado.resposta;
  }

  return `Posso te responder sobre os 5 pilares da <strong>Engenharia Civil</strong>! Tente perguntar sobre:<br>
  • <strong>Área de atuação</strong><br>
  • <strong>Principais atividades</strong><br>
  • <strong>Habilidades necessárias</strong><br>
  • <strong>Formação ou cursos</strong><br>
  • <strong>Mercado de trabalho</strong><br><br>
  Ou clique diretamente nos botões abaixo! 👇`;
}

function verificarEnter(event) {
  if (event.key === "Enter") {
    enviarMensagem();
  }
}
