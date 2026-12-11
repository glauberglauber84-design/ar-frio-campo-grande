export interface BairroProfile {
  name: string;
  region: string;
  profile: string;
  environment: string;
  serviceAngle: string;
  keywords: string[];
}

export const allBairros = [
  'Aero Rancho', 'Aeroporto', 'Alves Pereira', 'Amambaí', 'América', 'Autonomista', 'Bandeirantes',
  'Batistão', 'Bela Vista', 'Cabreúva', 'Caiçara', 'Carandá', 'Carandá Bosque', 'Carlota', 'Carvalho',
  'Centenário', 'Centro', 'Centro Oeste', 'Chácara Cachoeira', 'Chácara das Mansões', 'Conjunto Aero Rancho',
  'Conjunto José Abrão', 'Conjunto Residencial Estrela do Sul', 'Conjunto Residencial Mata Jacinto', 'Coophafe',
  'Coophasul', 'Coophatrabalho', 'Coophavila II', 'Coronel Antonino', 'Cruzeiro', 'Doutor Albuquerque', 'Glória',
  'Guanandi', 'Guanandi II', 'Itanhangá', 'Itanhangá Park', 'Jacy', 'Jardim Aero Rancho', 'Jardim Aeroporto',
  'Jardim América', 'Jardim Bela Vista', 'Jardim Campo Alto', 'Jardim Centenário', 'Jardim Columbia',
  'Jardim dos Estados', 'Jardim Estados', 'Jardim Ima', 'Jardim Itamaracá', 'Jardim Jacy', 'Jardim Jóquei Club',
  'Jardim Leblon', 'Jardim Monte Líbano', 'Jardim Monumento', 'Jardim Nhanhã', 'Jardim Noroeste', 'Jardim Parati',
  'Jardim Paulista', 'Jardim Santa Emília', 'Jardim São Bento', 'Jardim São Conrado', 'Jardim São Lourenço',
  'Jardim Tarumã', 'Jardim Tijuca', 'Jardim Travessa Morena', 'Jardim Veraneio', 'Jardim Zé Pereira', 'Jockey Club',
  'José Abrão', 'Lageado', 'Lar Trabalhador', 'Leblon', 'Los Angeles', 'Margarida', 'Maria Aparecida',
  'Mata do Jacinto', 'Mata do Segredo', 'Monte Carlo', 'Monte Castelo', 'Monte Líbano', 'Moreninha', 'Nasser',
  'Noroeste', 'Nova Campo Grande', 'Nova Lima', 'Novos Estados', 'Núcleo Habitacional Universitárias',
  'Núcleo Industrial', 'Panamá', 'Parati', 'Parque dos Novos Estados', 'Parque dos Poderes', 'Parque Novos Estados',
  'Parque Residencial Rita Vieira', 'Parque Residencial União', 'Pioneiros', 'Piratininga', 'Planalto', 'Polo Empresarial',
  'Popular', 'Rita Vieira', 'Santa Fé', 'Santo Amaro', 'Santo Antônio', 'São Bento', 'São Conrado', 'São Francisco',
  'São Lourenço', 'Seminário', 'Sobrinho', 'Sobº', 'Taquarussu', 'Tarumã', 'Taveirópolis', 'Tijuca', 'Tiradentes',
  'Tv Morena', 'União', 'Universitário', 'Vila Alba', 'Vila Albuquerque', 'Vila Almeida', 'Vila Antônio Vendas',
  'Vila Bandeirante', 'Vila Carlota', 'Vila Carvalho', 'Vila Celia', 'Vila Cidade Morena', 'Vila Glória', 'Vila Gomes',
  'Vila Ipiranga', 'Vila Maciel', 'Vila Manoel Costa Lima', 'Vila Manoel Taveira', 'Vila Marcos Roberto',
  'Vila Margarida', 'Vila Moreninha II', 'Vila Moreninha III', 'Vila Morumbi', 'Vila Nasser',
  'Vila Nossa Senhora das Graças', 'Vila Nova Campo Grande', 'Vila Olinda', 'Vila Palmira', 'Vila Piratininga',
  'Vila Planalto', 'Vila Popular', 'Vila Progresso', 'Vila Rica', 'Vila Rosa Pires', 'Vila Santa Dorothéia',
  'Vila Santo Amaro', 'Vila São Jorge da Lagoa', 'Vila Sílvia Regina', 'Vila Sobº', 'Vila Taquarussu',
  'Vila Taveiropolis', 'Vila Vilas Boas', 'Vilas Boas', 'Zona Rural',
];

const slugOf = (value: string) => value.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const central = /centro|amambai|aeroporto|cruzeiro|gloria|cabreu|caicara|carvalho|bandeirante|tv-morena|seminario/i;
const north = /noroeste|monte|nasser|coronel|planalto|nova-lima|novos-estados|parque-dos-poderes|universit/i;
const southEast = /tiradentes|rita|moreninha|guanandi|parati|pioneiros|aero-rancho|tijuca|taquarussu|lageado/i;
const commercial = /centro|polo|industrial|loja|bandeirante|aeroporto|parque-dos-poderes/i;
const special: Record<string, BairroProfile> = {
  centro: { name: 'Centro', region: 'região central', profile: 'Área de comércio, serviços e circulação intensa durante o dia, com residências e imóveis comerciais na malha central.', environment: 'lojas, salas comerciais, apartamentos e imóveis antigos que podem exigir cuidado com elétrica, ruído e drenagem.', serviceAngle: 'No Centro, o planejamento precisa respeitar a rotina do comércio, o acesso ao imóvel e o acabamento de fachadas e salas.', keywords: ['comércio', 'salas comerciais', 'apartamentos', 'infraestrutura elétrica'] },
  'jardim-dos-estados': { name: 'Jardim dos Estados', region: 'região pericentral', profile: 'Bairro tradicional próximo ao Centro, com residências, escritórios, clínicas e serviços em diferentes tipos de imóvel.', environment: 'casas, apartamentos, clínicas e salas profissionais com exigências distintas de conforto e acabamento.', serviceAngle: 'No Jardim dos Estados, a visita técnica equilibra posição do aparelho, circulação de pessoas, ruído e infraestrutura existente.', keywords: ['escritórios', 'clínicas', 'casas', 'apartamentos'] },
  'caranda-bosque': { name: 'Carandá Bosque', region: 'região nordeste', profile: 'Área residencial com condomínios, casas e empreendimentos próximos ao eixo do Prosa.', environment: 'condomínios, residências amplas e áreas de convivência com possibilidade de mais de um equipamento.', serviceAngle: 'No Carandá Bosque, avaliamos a distância entre as unidades, a condensadora e as regras do condomínio antes da execução.', keywords: ['condomínios', 'residências', 'área do Prosa', 'mais de um aparelho'] },
  'chacara-cachoeira': { name: 'Chácara Cachoeira', region: 'região nordeste', profile: 'Área residencial valorizada, com condomínios, casas e empreendimentos próximos ao Parque dos Poderes.', environment: 'casas, apartamentos e ambientes integrados onde ruído, acabamento e drenagem influenciam a solução.', serviceAngle: 'Na Chácara Cachoeira, o percurso da tubulação e o local da unidade externa são avaliados antes de definir o serviço.', keywords: ['condomínios', 'casas', 'apartamentos', 'acabamento'] },
  'jardim-veraneio': { name: 'Jardim Veraneio', region: 'região nordeste', profile: 'Bairro próximo ao Parque dos Poderes, com áreas arborizadas, imóveis residenciais e expansão de empreendimentos.', environment: 'casas, condomínios e imóveis com área externa para condensadoras, acesso técnico e proteção de tubulação.', serviceAngle: 'No Jardim Veraneio, o atendimento observa exposição da unidade externa, acesso para manutenção e percurso da tubulação.', keywords: ['Parque dos Poderes', 'arborização', 'condomínios', 'área externa'] },
};

export function getBairroProfile(slug: string): BairroProfile {
  if (special[slug]) return special[slug];
  const name = allBairros.find((bairro) => slugOf(bairro) === slug) ?? slug.replace(/-/g, ' ');
  const region = central.test(slug) ? 'região central' : north.test(slug) ? 'região norte e nordeste' : southEast.test(slug) ? 'região sul e leste' : 'Campo Grande e região';
  const property = commercial.test(slug) ? 'salas, lojas, galpões, escritórios e imóveis residenciais próximos a eixos de circulação' : /chacara|parque|rural|mata|bosque|mansoes/i.test(slug) ? 'casas, condomínios, chácaras e imóveis com áreas externas' : 'casas, apartamentos, condomínios e pequenos comércios';
  const angle = commercial.test(slug) ? 'O horário de atendimento, o acesso ao imóvel e a continuidade da operação entram no planejamento.' : /rural|chacara|mata|parque/i.test(slug) ? 'A distância entre as unidades, a exposição da condensadora e o acesso para manutenção merecem atenção.' : 'A posição do aparelho, a capacidade, o dreno e a infraestrutura elétrica orientam a solução mais segura.';
  return { name, region, profile: `${name} reúne ${property}, com necessidades diferentes de climatização conforme o uso do ambiente.`, environment: property, serviceAngle: `Em ${name}, ${angle}`, keywords: [name, region, 'ar-condicionado', commercial.test(slug) ? 'atendimento comercial' : 'atendimento residencial'] };
}
