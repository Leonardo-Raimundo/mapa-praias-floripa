// buscarCoordenadas.js

// Usamos import() pois o node-fetch a partir da v3 é um ES Module
// e nosso projeto pode estar configurado como CommonJS.
const fetch = (...args) => import('node-fetch').then(({default: fetch}) => fetch(...args));

// Lista de nomes das praias que queremos encontrar
// buscarCoordenadas.js



const nomesPraias = [

    // === Praias do Norte ===

    "Praia de Canasvieiras",

    "Jurerê Internacional",

    "Praia dos Ingleses",

    "Praia do Santinho",

    "Praia Brava",

    "Praia da Lagoinha do Norte",

    "Ponta das Canas",

    "Cachoeira do Bom Jesus",

    "Praia da Daniela",

    "Praia do Forte",

    "Praia de Sambaqui",

    "Santo Antônio de Lisboa",

    "Cacupé",



    // === Praias do Leste ===

    "Praia Mole",

    "Praia da Joaquina",

    "Barra da Lagoa",

    "Praia do Moçambique",

    "Praia da Galheta",

    "Praia do Gravatá",



    // === Praias do Sul ===

    "Praia do Campeche",

    "Praia da Armação",

    "Praia do Matadeiro",

    "Pântano do Sul",

    "Praia dos Açores",

    "Praia da Solidão",

    "Lagoinha do Leste",

    "Morro das Pedras",

    "Praia de Naufragados",

    "Ribeirão da Ilha",

    "Praia da Tapera"

];

// Função para buscar as coordenadas de um local
async function buscarCoordenadas(nomePraia) {
  // Sempre adicionamos "Florianópolis" para dar mais contexto à busca
  const query = `${nomePraia}, Florianópolis, SC`;
  const url = `https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(query)}`;
  
  console.log(`Buscando por: ${query}`);

  try {
    const response = await fetch(url, {
      headers: { 'User-Agent': 'MapaApp/1.0 (leonardo.rraimundo95@gmail.com)' } // A API do Nominatim pede um User-Agent
    });
    const data = await response.json();

    if (data && data.length > 0) {
      // Pegamos o primeiro resultado, que geralmente é o mais relevante
      const { lat, lon } = data[0];
      return { nome: nomePraia, coords: [parseFloat(lat), parseFloat(lon)] };
    } else {
      console.warn(`AVISO: Nenhuma coordenada encontrada para ${nomePraia}`);
      return null;
    }
  } catch (error) {
    console.error(`ERRO ao buscar ${nomePraia}:`, error);
    return null;
  }
}

// Função principal que executa tudo
async function gerarDados() {
  const resultados = [];
  for (const nome of nomesPraias) {
    // Adicionamos um pequeno intervalo para não sobrecarregar a API gratuita
    await new Promise(resolve => setTimeout(resolve, 1000)); 
    const resultado = await buscarCoordenadas(nome);
    if (resultado) {
      resultados.push(resultado);
    }
  }

  // Formata a saída para ser copiada e colada diretamente no nosso arquivo
  console.log("\n\n--- COPIE E COLE ISSO NO SEU ARQUIVO 'src/dadosPraias.js' ---\n");
  let output = "export const praias = [\n";
  resultados.forEach(r => {
    output += `  {\n    nome: "${r.nome}",\n    coords: [${r.coords[0]}, ${r.coords[1]}]\n  },\n`;
  });
  output += "];";
  console.log(output);
}

gerarDados();