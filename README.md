# Forja de Heróis

Builder de fichas de personagem para **Tormenta20**, feito por fã. Roda no navegador, sem instalar nada.

**Acesse:** abra o `index.html` no navegador ou publique esta pasta em qualquer hospedagem estática (GitHub Pages, Vercel, Netlify).

## O que faz
- Monta o personagem em 12 etapas: início, raça (com tamanho de Minúsculo a Colossal), classe, origem, divindade, atributos, perícias, distinção, poderes, magias, equipamento e ataques.
- Confere pré-requisitos, calcula PV, PM, Defesa, perícias e resistências.
- **Equipamento**: melhorias, materiais especiais e encantos, com o efeito nos cálculos.
- **Ataques**: soma dados e bônus das habilidades automaticamente (Ataque Furtivo, Fúria, Golpe Divino, passos de dano, tamanho…), com dano médio, mínimo e máximo, e monta a sequência do turno (Golpe Relâmpago, Trocação, Estilo de Duas Armas…) com o custo em PM de cada golpe.
- **Magias de poderes e itens** para qualquer classe, e **armadura editável** (bônus extras e penalidade), com itens mágicos de Defesa somados sozinhos.
- **Ficha** pronta na tela (com equipamento e efeitos de cada item), para imprimir sem cortes entre páginas ou baixar em **PDF editável com cálculos automáticos**: mudou o nível, um atributo ou o treino de uma perícia, e os totais, PV, PM, Defesa e ataques se refazem (Acrobat Reader, Foxit ou Firefox).
- **Origem** com lista, filtro por livro e painel de itens, perícias e benefícios; **ícones** próprios em etapas, classes, perícias e atributos, e um brasão com símbolo para cada raça.
- **Multiclasse**, distinções e encantos avançados.
- **Efeitos de itens, comidas e poções**: o bônus fixo entra sozinho na conta (Hidromel uivante +2 de dano, Rondel +1 de Defesa, Condecoração militar com PV temporários…). Cada item tem botão de ativar e de ajustar, e dá para criar efeitos manuais (bênçãos, magias, condições).
- **Arcanista com caminhos**: Bruxo (foco), Feiticeiro (linhagens Dracônica, Feérica, Rubra e Abençoada, com heranças) e Mago (grimório e magias memorizadas), cada um com atributo-chave, magias conhecidas e efeitos próprios na ficha.
- **Magias** em cartões por círculo, com CD, dano médio e aprimoramentos. Na aba Ataques, cada magia é conjurada com os aprimoramentos escolhidos (os de "aumenta" podem ser repetidos), mostrando custo final, limite de PM, CD e dano. Toque Chocante e similares viram golpe com arma + magia, e Arma Mágica, Bênção, Oração e outras magias de combate entram nos golpes.
- **Ilustrações** oficiais de raças e classes nos cartões, no painel da escolha e no painel de informação (ícone "i").
- **Esotéricos** com painel próprio no equipamento: o item em punho aplica sozinho os efeitos nas magias (CD, limite de PM, dados extras, redução de custo).
- **Magias de raça, origem e poderes** (Sátiro, Sereia, Sílfide, Duplo Feérico…) entram na aba Magias como cartões, e um painel reúne as escolhas que mudam magias (Foco em Magia, Especialização, Teurgista Místico, elemento da linhagem, mestre do Dracomante Real, Gênese Elemental), com a conta do dano parte por parte e bônus de elemento só no tipo certo.
- **Catalisadores** do inventário viram opção ao conjurar (um por magia), inclusive os que sobem os dados de categoria.
- **Duplo Feérico** com habilidade de 1º nível de outra classe aplicada na ficha.
- **Equipamento e magias de Ameaças de Arton**: armas, armaduras (Veste de teia de aranha, Armadura de quitina…), itens gerais, materiais especiais, itens mágicos e as 7 magias novas.
- **Golpe Pessoal** montável dentro do ataque, com custo em PM e efeitos no dano e no crítico.
- **Parceiros e montarias** (iniciante, veterano, mestre) com os bônus aplicados nos golpes, Defesa, perícias e deslocamento.
- Efeitos com **dados de dano** e efeitos tirados de **habilidades, poderes e magias** da ficha.
- **Raças de Ameaças de Arton e Bestiário de Arton** (33 novas, como Orc, Hobgoblin, Centauro, Kallyanach, Kobolds, Moreau, Golem desperto, Elfo-do-gelo, Lâmia e Vampiro), com as escolhas de cada uma (herança do moreau, chassi, fonte de energia e tamanho do golem, bênçãos do kallyanach e do vampiro, talentos dos kobolds) aplicadas nos atributos, tamanho e deslocamento. Também a **Besta de carga** (novo tipo de parceiro, soma espaços de carga) e os parceiros especiais e montarias das Tabelas A-2, com bônus de deslocamento e dano extra aplicados.
- **Armadura e magia arcana**: teste de Misticismo (CD 20 + custo em PM, com penalidade de armadura) avisado na aba Magias e em cada magia dos Ataques, com as exceções do Bardo em armadura leve, Magia Discreta e Encouraçado Místico.
- **Armas naturais** das raças (garras, chifres, mordida, cascos) viram ataque com um clique.
- **Crítico** com chance e dano médio em cada golpe, e o poder **Destruidor** na média de dano.
- Ataques por **resistência do alvo** (CD, custo, área), CD de cada magia, melhorias em itens esotéricos e realocação dos treinos de perícia (contribuição de ViniMata).
- **Resistências e imunidades**: redução de dano por tipo, imunidades e bônus em resistências vindos da raça, dos poderes, do Adamante, dos itens e dos efeitos ativos, na tela, na ficha e no PDF.
- **Devoto fundamentalista** explicado em cartões, com o dogma de cada divindade por classe e o aviso de armas fora do dogma.
- Ícones desenhados em CSS (nada de emoji, igual no iPhone e no computador).
- **Custo das magias** segue a regra do Livro Básico para reduções (não se somam, salvo as cumulativas), com opção de regra da casa para somar tudo. Harmonizado escolhido no cartão do esotérico, parceiros Adepto, Magivocador e especiais nas magias, Gênese Elemental e outros poderes de aprimoramento na lista de aprimoramentos, Magia Ilimitada no limite de PM e a marca do Dracomante Real (+2 de dano) no cálculo.
- Animações leves nas trocas de etapa, nos cartões e nos números do topo, e ficha com tabela de magias (custo, CD e dano).
- Raça, origem, classe, distinção e divindade mostram **o que cada escolha te dá**: ganhos fixos já somados, poderes e magias "à sua escolha" (Gladiador, Qareen…) escolhidos ali mesmo e contados nas abas Poderes e Magias; Aumentar Repertório soma magias conhecidas. Um aviso no topo leva às **escolhas em aberto**.
- Origens do Atlas de Arton e de Heróis de Arton e distinções revisadas contra os livros, e ícone na aba do navegador.
- Resumos mais claros: cada habilidade mostra o efeito principal e o resultado completo, sem frases só de clima. Quando o texto é um resumo, aparece a marca **resumo**; ao tocar nela, o site mostra onde está a regra completa no livro.
- Fichas ficam salvas no próprio navegador. **Importar ficha** aceita o .json e o PDF do próprio site (volta completa) e **PDFs editáveis de outras fichas de Tormenta20**: o site lê os campos, sugere onde cada um entra e você confere antes de importar.

`forja-de-herois.html` é a versão em arquivo único, para abrir sem internet.
- Bônus raciais que dividem frase com uma parte condicional (como +2 em Fortitude do Rato das Ruas) passam a contar na ficha.
- Manopla e Garra feroz aceitam melhorias e encantos de arma, somados aos ataques desarmados; mais itens com bônus fixo passam a contar na ficha.
- Habilidades de classe com bônus fixo (Casca Grossa, Esquiva Sagaz, Instinto Selvagem, RD do bárbaro e outras) entram na ficha; a lista das buscas fica acima dos campos seguintes.
- Escolhas de classe (Caminho do Cavaleiro, Bênção da Justiça, Escola de Duelo, Lorde do Vassalo, Treino Especializado) ficam na aba Classe e o que muda números entra na ficha.
- Ataques: poderes e habilidades da ficha entram sozinhos em cada golpe em que servem (Quadridestria, Fúria, Ataque Furtivo, Golpe Divino…); materiais, melhorias e encantos da arma ou da Manopla (Adamante, Harmonizada, Dilacerante, Cristalina, Madeira Tollon) entram no cálculo.

## Sobre o conteúdo
Esta é a versão pública. As regras aparecem como **resumos curtos**, com a página do livro de onde vêm, para quem já tem os livros consultar o texto completo. Números, nomes e pré-requisitos seguem os livros, e os cálculos são os mesmos.

Tormenta20, Heróis de Arton, Deuses de Arton, Atlas de Arton, Ameaças de Arton e Bestiário de Arton © Jambô Editora. Ferramenta de fã, gratuita e sem fins comerciais, sem vínculo com a editora. Apoie comprando os livros.
 
