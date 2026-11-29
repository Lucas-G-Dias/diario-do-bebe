/* ============ Bolsa maternidade: lista sugerida ============ */
/* Fontes: listas de maternidades (Rede D'Or, Unimed) e guias de drogarias e lojas de bebê.
   Prioridade: e = essencial, r = recomendado, o = opcional. [seção, nome, prioridade, quantidade, observação] */
const BOLSA_SEC=[['docs','Documentos','b_doc','var(--accent)','Numa pasta, fácil de pegar. Sem eles a internação pode atrasar.'],
 ['mae','Para a mãe','b_mae','var(--health)','Roupas abertas na frente facilitam amamentar.'],
 ['bebe','Para o bebê','b_bebe','var(--diaper)','Separe por troca em saquinhos identificados (dia 1, dia 2…).'],
 ['parto','Hora do parto','b_parto','var(--sleep)','O que ajuda a ficar confortável durante o trabalho de parto.'],
 ['acomp','Acompanhante','b_acomp','var(--feed)','Uma bolsa menor, separada da mãe e do bebê.'],
 ['saida','Saída da maternidade','b_saida','var(--impact)','Deixe pronto em casa ou no carro.']];
const BOLSA_SUGG=[
 ['docs','RG e CPF da mãe','e',1,''],['docs','RG e CPF do acompanhante','e',1,''],['docs','Carteirinha do plano ou Cartão SUS','e',1,''],
 ['docs','Caderneta da gestante (pré-natal)','e',1,''],['docs','Exames e ultrassons do pré-natal','e',1,'Tipo sanguíneo e sorologias'],
 ['docs','Guia ou autorização de internação','r',1,'Se o plano pedir'],['docs','Plano de parto','r',1,'Se tiver'],['docs','Certidão de casamento','o',1,'Ajuda no registro do bebê'],
 ['docs','Cartão e um pouco de dinheiro','r',1,''],['docs','Lista de contatos importantes','o',1,'Pediatra, família, trabalho'],
 ['mae','Camisolas ou pijamas abertos na frente','e',3,''],['mae','Sutiã de amamentação','e',3,''],['mae','Calcinhas grandes de algodão','e',6,'Pós-parto, de cintura alta'],
 ['mae','Absorvente pós-parto (noturno)','e',2,'Pacotes'],['mae','Chinelo antiderrapante','e',1,''],['mae','Roupão','r',1,''],['mae','Meias','r',3,'Pares'],
 ['mae','Absorvente para seios','r',1,'Caixa'],['mae','Kit de higiene','e',1,'Escova, pasta, sabonete, xampu, desodorante, pente'],
 ['mae','Toalha de banho','r',1,'Confirme se o hospital fornece'],['mae','Elástico ou prendedor de cabelo','r',2,''],['mae','Hidratante labial','r',1,''],
 ['mae','Remédios de uso contínuo, com receita','e',1,'Se usar algum'],['mae','Carregador de celular com cabo longo','e',1,''],
 ['mae','Cinta pós-parto','o',1,'Só se o médico indicar'],['mae','Pomada para mamilos','o',1,'Se o médico indicar'],['mae','Óculos ou lentes','o',1,''],
 ['mae','Travesseiro de casa','o',1,''],['mae','Roupa confortável para a saída','e',1,'Larga, de quando estava com uns 6 meses de gestação'],
 ['bebe','Bodies','e',6,'Tamanho RN e P'],['bebe','Mijões ou calças com pé','e',6,''],['bebe','Macacões','r',4,''],['bebe','Casaquinho ou pagão','r',3,''],
 ['bebe','Meias ou sapatinhos','e',4,'Pares'],['bebe','Touca','r',2,''],['bebe','Luvinhas','o',2,'Pares'],['bebe','Mantas','e',2,'Uma mais leve e uma mais quente'],
 ['bebe','Cueiros ou paninhos de enrolar','r',3,''],['bebe','Fraldas de pano','e',6,'Para golfadas e colo'],['bebe','Fraldas descartáveis RN','e',1,'Pacote. Confirme se o hospital fornece'],
 ['bebe','Algodão ou lenço umedecido','r',1,''],['bebe','Pomada para assaduras','r',1,''],['bebe','Toalha com capuz','r',1,'Confirme se o hospital fornece'],
 ['bebe','Saquinhos identificados por troca','r',6,'Tipo zip, com o dia escrito'],['bebe','Sabonete neutro de bebê','o',1,''],['bebe','Escovinha de cabelo','o',1,''],
 ['parto','Caixinha de som ou playlist','o',1,''],['parto','Óleo ou creme para massagem','o',1,''],['parto','Lanches leves permitidos','r',1,'Pergunte à maternidade o que pode'],
 ['parto','Garrafa de água com canudo','r',1,''],['parto','Meias quentinhas','o',1,''],['parto','Fone de ouvido','o',1,''],
 ['acomp','Muda de roupa','e',2,''],['acomp','Pijama','r',1,''],['acomp','Agasalho','r',1,'Hospital costuma ser frio'],['acomp','Kit de higiene','e',1,''],
 ['acomp','Chinelo','r',1,''],['acomp','Carregador portátil (power bank)','r',1,''],['acomp','Lanches e garrafa de água','r',1,''],['acomp','Remédios próprios','o',1,''],
 ['acomp','Câmera ou celular com espaço livre','o',1,'Para as primeiras fotos'],
 ['saida','Cadeirinha do bebê (bebê conforto) instalada','e',1,'Teste a instalação antes'],['saida','Roupa de saída do bebê','e',1,'Com uma troca extra'],
 ['saida','Manta para a saída','r',1,''],['saida','Sacola para roupa suja','r',1,''],['saida','Lembrancinhas da maternidade','o',1,'Se quiser'],
 ['saida','Almofada para a mãe no carro','o',1,'Ajuda depois da cesárea']];
Object.assign(ILL,{
 b_bolsa:'<path d="M14 24h36l4 30a4 4 0 0 1-4 4H14a4 4 0 0 1-4-4z" fill="#FF9B6A"/><path d="M24 24v-6a8 8 0 0 1 16 0v6" stroke="#2B7A70" stroke-width="3.6" fill="none" stroke-linecap="round"/><rect x="22" y="34" width="20" height="12" rx="4" fill="#FFE2D4"/><path d="M28 40c0-3 4-3 4 0 0-3 4-3 4 0 0 3-4 5-4 5s-4-2-4-5z" fill="#E5484D"/>',
 b_doc:'<path d="M8 18h18l4 5h26v29a4 4 0 0 1-4 4H12a4 4 0 0 1-4-4z" fill="#5CC2B3"/><rect x="16" y="10" width="30" height="34" rx="3" fill="#fff" stroke="#CFD8DE" stroke-width="2"/><path d="M21 18h20M21 24h20M21 30h12" stroke="#9AA6B2" stroke-width="2.4" stroke-linecap="round"/><path d="M8 28h48v24a4 4 0 0 1-4 4H12a4 4 0 0 1-4-4z" fill="#2B9C8E"/>',
 b_mae:'<circle cx="32" cy="20" r="11" fill="#F0B8A0"/><path d="M20 18c2-11 22-12 24 0" fill="#7A5640"/><path d="M14 58c0-14 8-24 18-24s18 10 18 24z" fill="#F07A9C"/><path d="M32 40v18" stroke="#fff" stroke-width="2" opacity=".6"/>',
 b_bebe:'<path d="M18 26h28l4 6-6 4v20H20V36l-6-4z" fill="#BFE3DD"/><path d="M26 26a6 6 0 0 0 12 0" fill="#fff"/><circle cx="32" cy="44" r="3" fill="#FFC531"/>',
 b_parto:'<path d="M32 54C16 44 8 34 8 24c0-7 5-12 12-12 5 0 9 3 12 7 3-4 7-7 12-7 7 0 12 5 12 12 0 10-8 20-24 30z" fill="#8D9AF0"/><path d="M30 24v14a4 4 0 1 1-3-4v-9l12-3v12a4 4 0 1 1-3-4v-8z" fill="#fff"/>',
 b_acomp:'<circle cx="24" cy="22" r="9" fill="#F6D2B8"/><circle cx="42" cy="24" r="8" fill="#F0B8A0"/><path d="M10 54c0-12 6-20 14-20s14 8 14 20z" fill="#FF9B6A"/><path d="M30 54c0-10 5-17 12-17s12 7 12 17z" fill="#5CC2B3"/>',
 b_saida:'<path d="M16 16c0-4 8-4 8 0v22h18l6 14H20c-3 0-4-2-4-4z" fill="#FF7A45"/><path d="M24 32h16" stroke="#FFC9B0" stroke-width="3"/><circle cx="26" cy="24" r="5" fill="#F6D2B8"/><path d="M12 56h40" stroke="#9AA6B2" stroke-width="3" stroke-linecap="round"/>'});
