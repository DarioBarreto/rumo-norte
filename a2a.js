// A2, unidades 1–10. Texto original. Linhas: inglês|francês|português
export default [
{ id: 'ontem', title: 'O que aconteceu ontem',
  gram: { en: 'Passado simples: verbos regulares ganham "-ed" (worked). Muitos são irregulares: go → went, see → saw.', fr: 'Passé composé: "avoir" ou "être" + particípio: j\'ai travaillé, je suis allé.' },
  rows: `I worked late|J'ai travaillé tard|Trabalhei até tarde
I went to the market|Je suis allé au marché|Fui ao mercado
I saw a movie|J'ai vu un film|Vi um filme
I called my mother|J'ai appelé ma mère|Liguei para minha mãe
I made a cake|J'ai fait un gâteau|Fiz um bolo
I woke up late|Je me suis réveillé tard|Acordei tarde
I missed the bus|J'ai manqué l'autobus|Perdi o ônibus
I stayed home|Je suis resté à la maison|Fiquei em casa
We had a good time|Nous avons passé un bon moment|Nós nos divertimos
She arrived early|Elle est arrivée tôt|Ela chegou cedo
He left at noon|Il est parti à midi|Ele saiu ao meio-dia
I forgot my keys|J'ai oublié mes clés|Esqueci minhas chaves
I found my wallet|J'ai trouvé mon portefeuille|Achei minha carteira
I bought a gift|J'ai acheté un cadeau|Comprei um presente
What did you do?|Qu'est-ce que vous avez fait ?|O que você fez?
Did you sleep well?|Avez-vous bien dormi ?|Você dormiu bem?
last night|hier soir|ontem à noite
last week|la semaine dernière|semana passada
two days ago|il y a deux jours|há dois dias
already|déjà|já`,
  talk: `What did you do on Saturday?|Qu'avez-vous fait samedi ?|O que você fez no sábado?
I went to the park with my children.|Je suis allé au parc avec mes enfants.|Fui ao parque com meus filhos.
Did you have fun?|Vous êtes-vous bien amusés ?|Vocês se divertiram?
Yes, we played all afternoon.|Oui, nous avons joué tout l'après-midi.|Sim, brincamos a tarde toda.`,
  read: { en: 'Yesterday Bruno missed the bus, so he walked to work. He arrived twenty minutes late.', fr: "Hier, Bruno a manqué l'autobus, alors il est allé au travail à pied. Il est arrivé vingt minutes en retard.", q: 'Como Bruno foi trabalhar?', o: ['A pé', 'De ônibus', 'De táxi'] } },

{ id: 'historia', title: 'Minha história',
  gram: { en: '"I used to" = eu costumava. "Since" indica o começo, "for" a duração: since 2020, for six years.', fr: 'Imperfeito para hábitos antigos: j\'habitais, je jouais. "Depuis" = desde ou há.' },
  rows: `I was born in Brazil|Je suis né au Brésil|Nasci no Brasil
I grew up in a small town|J'ai grandi dans une petite ville|Cresci em uma cidade pequena
When I was a child|Quand j'étais enfant|Quando eu era criança
I used to play soccer|Je jouais au soccer|Eu costumava jogar futebol
I studied accounting|J'ai étudié la comptabilité|Estudei contabilidade
I finished high school|J'ai terminé mes études secondaires|Terminei o ensino médio
I got married in 2020|Je me suis marié en 2020|Casei em 2020
We moved last year|Nous avons déménagé l'an dernier|Nós nos mudamos ano passado
I changed jobs|J'ai changé d'emploi|Mudei de emprego
for six years|pendant six ans|durante seis anos
since January|depuis janvier|desde janeiro
my childhood|mon enfance|minha infância
my hometown|ma ville natale|minha cidade natal
a memory|un souvenir|uma lembrança
before|avant|antes
after|après|depois
then|ensuite|em seguida
finally|enfin|finalmente
Where did you grow up?|Où avez-vous grandi ?|Onde você cresceu?
I miss my friends|Mes amis me manquent|Sinto falta dos meus amigos`,
  talk: `Where did you grow up?|Où avez-vous grandi ?|Onde você cresceu?
I grew up near Belo Horizonte.|J'ai grandi près de Belo Horizonte.|Cresci perto de Belo Horizonte.
How long have you been here?|Depuis combien de temps êtes-vous ici ?|Há quanto tempo está aqui?
I have been here for three months.|Je suis ici depuis trois mois.|Estou aqui há três meses.`,
  read: { en: 'Carla was born in Salvador. She studied nursing and worked there for eight years before moving.', fr: "Carla est née à Salvador. Elle a étudié les soins infirmiers et y a travaillé pendant huit ans avant de déménager.", q: 'Por quanto tempo Carla trabalhou em Salvador?', o: ['Oito anos', 'Três anos', 'Dez anos'] } },

{ id: 'projetos', title: 'Projetos e futuro',
  gram: { en: '"Will" para previsões e promessas. "If" + presente, depois "will": If I pass, I will apply.', fr: 'Futur simple: je ferai, je serai. "Si" + presente, depois futuro: si je réussis, je ferai la demande.' },
  rows: `I will apply next year|Je ferai la demande l'année prochaine|Farei o pedido ano que vem
I hope so|Je l'espère|Espero que sim
I plan to move|Je prévois de déménager|Pretendo me mudar
We will save money|Nous allons économiser de l'argent|Vamos economizar dinheiro
If I pass the test|Si je réussis le test|Se eu passar no teste
It will take time|Ça prendra du temps|Vai levar tempo
I will be ready|Je serai prêt|Estarei pronto
I promise|Je le promets|Eu prometo
maybe|peut-être|talvez
probably|probablement|provavelmente
soon|bientôt|em breve
in two years|dans deux ans|daqui a dois anos
a goal|un objectif|um objetivo
a plan|un projet|um projeto
an opportunity|une occasion|uma oportunidade
a choice|un choix|uma escolha
I would like to study there|J'aimerais étudier là-bas|Gostaria de estudar lá
What will you do?|Que ferez-vous ?|O que você fará?
I have not decided yet|Je n'ai pas encore décidé|Ainda não decidi
We are preparing|Nous nous préparons|Estamos nos preparando`,
  talk: `What will you do after the exam?|Que ferez-vous après l'examen ?|O que fará depois do exame?
I will create my online profile.|Je créerai mon profil en ligne.|Vou criar meu perfil on-line.
And if your score is low?|Et si votre note est basse ?|E se a nota for baixa?
I will study more and try again.|J'étudierai davantage et je réessaierai.|Vou estudar mais e tentar de novo.`,
  read: { en: 'Daniel and Lia want to move in two years. First they will take the language tests, then they will save money.', fr: "Daniel et Lia veulent déménager dans deux ans. D'abord ils passeront les tests de langue, ensuite ils économiseront.", q: 'O que eles farão primeiro?', o: ['Os testes de idioma', 'Economizar', 'Mudar de casa'] } },

{ id: 'comparar', title: 'Comparações',
  gram: { en: 'Adjetivos curtos: bigger, the biggest. Longos: more expensive. Irregular: good → better → the best.', fr: 'plus... que, moins... que, aussi... que. "Bon" vira "meilleur"; "bien" vira "mieux".' },
  rows: `bigger than|plus grand que|maior que
smaller than|plus petit que|menor que
more expensive|plus cher|mais caro
less expensive|moins cher|menos caro
as good as|aussi bon que|tão bom quanto
better|meilleur|melhor
worse|pire|pior
the best|le meilleur|o melhor
the worst|le pire|o pior
This one is closer|Celui-ci est plus proche|Este é mais perto
Which do you prefer?|Lequel préférez-vous ?|Qual você prefere?
I prefer this one|Je préfère celui-ci|Prefiro este
It is the same|C'est pareil|É a mesma coisa
It is different|C'est différent|É diferente
faster|plus rapide|mais rápido
quieter|plus calme|mais tranquilo
safer|plus sécuritaire|mais seguro
colder than in Brazil|plus froid qu'au Brésil|mais frio que no Brasil
too expensive|trop cher|caro demais
cheap enough|assez abordable|barato o suficiente`,
  talk: `Which apartment do you prefer?|Quel appartement préférez-vous ?|Qual apartamento você prefere?
The second one. It is bigger.|Le deuxième. Il est plus grand.|O segundo. É maior.
But it is more expensive.|Mais il est plus cher.|Mas é mais caro.
Yes, but it is closer to work.|Oui, mais il est plus près du travail.|Sim, mas é mais perto do trabalho.`,
  read: { en: 'The bus is cheaper than the taxi, but the subway is the fastest way to the office.', fr: "L'autobus est moins cher que le taxi, mais le métro est le moyen le plus rapide pour aller au bureau.", q: 'Qual é o meio mais rápido?', o: ['O metrô', 'O ônibus', 'O táxi'] } },

{ id: 'telefone', title: 'Ao telefone',
  gram: { en: 'Ao telefone: "This is Ana" (aqui é a Ana). "Could I speak to...?" é o pedido formal.', fr: '"C\'est Ana à l\'appareil." "Pourrais-je parler à... ?" é o pedido formal.' },
  rows: `This is Ana speaking|C'est Ana à l'appareil|Aqui é a Ana
Could I speak to the manager?|Pourrais-je parler au gérant ?|Posso falar com o gerente?
Hold on, please|Ne quittez pas, s'il vous plaît|Aguarde na linha, por favor
He is not available|Il n'est pas disponible|Ele não está disponível
Can I take a message?|Puis-je prendre un message ?|Quer deixar recado?
I will call back later|Je rappellerai plus tard|Ligo de volta mais tarde
The line is busy|La ligne est occupée|A linha está ocupada
wrong number|mauvais numéro|número errado
voicemail|la boîte vocale|o correio de voz
a text message|un texto|uma mensagem de texto
an email|un courriel|um e-mail
Please leave a message|Veuillez laisser un message|Deixe uma mensagem
I cannot hear you well|Je ne vous entends pas bien|Não estou ouvindo bem
Please speak louder|Parlez plus fort, s'il vous plaît|Fale mais alto, por favor
Can you spell your name?|Pouvez-vous épeler votre nom ?|Pode soletrar seu nome?
Who is calling?|Qui est à l'appareil ?|Quem está falando?
I am calling about the job|J'appelle au sujet de l'emploi|Estou ligando sobre a vaga
Call me tonight|Appelez-moi ce soir|Me ligue hoje à noite
my cell phone|mon cellulaire|meu celular
The battery is dead|La pile est morte|A bateria acabou`,
  talk: `Good afternoon, how can I help you?|Bonjour, comment puis-je vous aider ?|Boa tarde, como posso ajudar?
I am calling about the apartment.|J'appelle au sujet de l'appartement.|Estou ligando sobre o apartamento.
The owner is not here right now.|Le propriétaire n'est pas là en ce moment.|O proprietário não está agora.
I will call back at five.|Je rappellerai à cinq heures.|Ligo de volta às cinco.`,
  read: { en: 'Hello, this is the dental clinic. Your appointment is moved to Thursday at two. Please call us back.', fr: 'Bonjour, ici la clinique dentaire. Votre rendez-vous est déplacé à jeudi à quatorze heures. Veuillez nous rappeler.', q: 'Para quando foi mudada a consulta?', o: ['Quinta às 14h', 'Terça às 14h', 'Quinta às 10h'] } },

{ id: 'banco', title: 'No banco',
  gram: { en: '"Would you like...?" é uma oferta educada. "I need to" + verbo = preciso.', fr: '"Voulez-vous...?" é uma oferta. "Il me faut" + substantivo = preciso de.' },
  rows: `a savings account|un compte d'épargne|uma conta poupança
a chequing account|un compte chèques|uma conta corrente
a debit card|une carte de débit|um cartão de débito
the bank machine|le guichet automatique|o caixa eletrônico
a password|un mot de passe|uma senha
a transfer|un virement|uma transferência
a deposit slip|un bordereau de dépôt|um comprovante de depósito
a fee|des frais|uma tarifa
the balance|le solde|o saldo
the interest rate|le taux d'intérêt|a taxa de juros
a loan|un prêt|um empréstimo
the credit history|les antécédents de crédit|o histórico de crédito
I need to withdraw money|Je dois retirer de l'argent|Preciso sacar dinheiro
I want to deposit a cheque|Je veux déposer un chèque|Quero depositar um cheque
My card does not work|Ma carte ne fonctionne pas|Meu cartão não funciona
I lost my card|J'ai perdu ma carte|Perdi meu cartão
Is there a monthly fee?|Y a-t-il des frais mensuels ?|Há tarifa mensal?
How do I send money?|Comment envoyer de l'argent ?|Como envio dinheiro?
identification|une pièce d'identité|um documento de identificação
the exchange rate|le taux de change|a taxa de câmbio`,
  talk: `I would like to open a savings account.|Je voudrais ouvrir un compte d'épargne.|Gostaria de abrir uma poupança.
Do you have two pieces of identification?|Avez-vous deux pièces d'identité ?|Tem dois documentos?
Yes, my passport and my permit.|Oui, mon passeport et mon permis.|Sim, passaporte e permissão.
Perfect. Please sign here.|Parfait. Signez ici, s'il vous plaît.|Ótimo. Assine aqui, por favor.`,
  read: { en: 'This account has no monthly fee for the first year. After that, it costs eleven dollars a month.', fr: "Ce compte est sans frais mensuels la première année. Ensuite, il coûte onze dollars par mois.", q: 'Quanto custa a conta no primeiro ano?', o: ['Nada', 'Onze dólares por mês', 'Onze dólares por ano'] } },

{ id: 'servicos', title: 'Correio e serviços',
  gram: { en: 'Voz passiva simples: It will be delivered (será entregue).', fr: 'A forma impessoal com "on" é muito usada: on vous enverra une lettre.' },
  rows: `the post office|le bureau de poste|o correio
a parcel|un colis|uma encomenda
a letter|une lettre|uma carta
a stamp|un timbre|um selo
an envelope|une enveloppe|um envelope
the postal code|le code postal|o código postal
the sender|l'expéditeur|o remetente
the recipient|le destinataire|o destinatário
I want to send this|Je veux envoyer ceci|Quero enviar isto
When will it arrive?|Quand arrivera-t-il ?|Quando vai chegar?
the city hall|l'hôtel de ville|a prefeitura
the library|la bibliothèque|a biblioteca
a library card|une carte de bibliothèque|uma carteira de biblioteca
the counter|le comptoir|o balcão
a waiting line|une file d'attente|uma fila
Take a number|Prenez un numéro|Pegue uma senha numerada
proof of address|une preuve d'adresse|um comprovante de endereço
It is free|C'est gratuit|É de graça
the opening hours|les heures d'ouverture|o horário de funcionamento
Fill out this form|Remplissez ce formulaire|Preencha este formulário`,
  talk: `I want to send this parcel to Brazil.|Je veux envoyer ce colis au Brésil.|Quero enviar esta encomenda para o Brasil.
What is inside?|Qu'est-ce qu'il y a dedans ?|O que tem dentro?
Clothes and a book.|Des vêtements et un livre.|Roupas e um livro.
It will take about two weeks.|Cela prendra environ deux semaines.|Vai levar cerca de duas semanas.`,
  read: { en: 'The library card is free for residents. Bring proof of address and one piece of identification.', fr: "La carte de bibliothèque est gratuite pour les résidents. Apportez une preuve d'adresse et une pièce d'identité.", q: 'Para quem a carteira é gratuita?', o: ['Para residentes', 'Para crianças', 'Para turistas'] } },

{ id: 'restaurante', title: 'No restaurante',
  gram: { en: '"I will have..." é comum ao pedir. A gorjeta (tip) é esperada no Canadá.', fr: '"Je vais prendre..." é comum ao pedir. No Quebec, a gorjeta é "le pourboire".' },
  rows: `a table for two|une table pour deux|uma mesa para dois
the menu|le menu|o cardápio
the waiter|le serveur|o garçom
an appetizer|une entrée|uma entrada
the main course|le plat principal|o prato principal
dessert|le dessert|sobremesa
the special of the day|le plat du jour|o prato do dia
I have a reservation|J'ai une réservation|Tenho uma reserva
I will have the soup|Je vais prendre la soupe|Vou querer a sopa
without onions|sans oignons|sem cebola
Is it spicy?|Est-ce que c'est épicé ?|É apimentado?
I am vegetarian|Je suis végétarien|Sou vegetariano
It was delicious|C'était délicieux|Estava delicioso
The food is cold|Le plat est froid|A comida está fria
This is not my order|Ce n'est pas ma commande|Este não é o meu pedido
the tip|le pourboire|a gorjeta
Separate bills, please|Des factures séparées, s'il vous plaît|Contas separadas, por favor
to go|pour emporter|para viagem
a glass of juice|un verre de jus|um copo de suco
a fork|une fourchette|um garfo`,
  talk: `Are you ready to order?|Êtes-vous prêts à commander ?|Prontos para pedir?
I will have the fish without sauce.|Je vais prendre le poisson sans sauce.|Vou querer o peixe sem molho.
And for dessert?|Et comme dessert ?|E de sobremesa?
Nothing, thank you. Just coffee.|Rien, merci. Seulement un café.|Nada, obrigado. Só um café.`,
  read: { en: 'Today the special is chicken soup with bread for twelve dollars. Coffee is included.', fr: "Aujourd'hui, le plat du jour est une soupe au poulet avec du pain pour douze dollars. Le café est inclus.", q: 'O que está incluído?', o: ['O café', 'A sobremesa', 'A gorjeta'] } },

{ id: 'roupas', title: 'Comprar e trocar',
  gram: { en: '"Too" = demais; "enough" = suficiente: too small, big enough.', fr: '"Trop" = demais; "assez" = suficiente. Pronomes: je le prends, je la prends.' },
  rows: `What size is this?|C'est quelle taille ?|Que tamanho é este?
Can I try it on?|Puis-je l'essayer ?|Posso experimentar?
the fitting room|la cabine d'essayage|o provador
It is too tight|C'est trop serré|Está apertado demais
It is too loose|C'est trop ample|Está largo demais
It fits well|Ça me va bien|Serve bem
a larger size|une taille plus grande|um tamanho maior
a smaller size|une taille plus petite|um tamanho menor
another colour|une autre couleur|outra cor
black|noir|preto
white|blanc|branco
blue|bleu|azul
red|rouge|vermelho
I want to return this|Je veux retourner cet article|Quero devolver isto
Can I exchange it?|Puis-je l'échanger ?|Posso trocar?
a refund|un remboursement|um reembolso
It is damaged|C'est endommagé|Está danificado
the warranty|la garantie|a garantia
within thirty days|dans les trente jours|em até trinta dias
Keep the receipt|Gardez le reçu|Guarde o recibo`,
  talk: `I want to exchange these boots.|Je veux échanger ces bottes.|Quero trocar estas botas.
What is the problem?|Quel est le problème ?|Qual é o problema?
They are too small for my son.|Elles sont trop petites pour mon fils.|Estão pequenas para meu filho.
No problem. Do you have the receipt?|Pas de problème. Avez-vous le reçu ?|Sem problema. Tem o recibo?`,
  read: { en: 'Returns are accepted within thirty days with the receipt. Items on sale cannot be returned.', fr: "Les retours sont acceptés dans les trente jours avec le reçu. Les articles en solde ne peuvent pas être retournés.", q: 'O que não pode ser devolvido?', o: ['Itens em promoção', 'Botas', 'Itens com recibo'] } },

{ id: 'reparos', title: 'Problemas em casa',
  gram: { en: 'Presente contínuo para problemas em andamento: the tap is leaking. "Has been" + -ing para a duração.', fr: '"Depuis" + presente para um problema que continua: ça coule depuis lundi.' },
  rows: `The tap is leaking|Le robinet coule|A torneira está vazando
The toilet is clogged|La toilette est bouchée|O vaso está entupido
There is no hot water|Il n'y a pas d'eau chaude|Não há água quente
The heating does not work|Le chauffage ne fonctionne pas|O aquecimento não funciona
The window is broken|La fenêtre est brisée|A janela está quebrada
the ceiling|le plafond|o teto
the floor|le plancher|o piso
the wall|le mur|a parede
a light bulb|une ampoule|uma lâmpada
mould|de la moisissure|mofo
mice|des souris|ratos
the plumber|le plombier|o encanador
the electrician|l'électricien|o eletricista
the janitor|le concierge|o zelador
Can you fix it?|Pouvez-vous le réparer ?|Pode consertar?
It is urgent|C'est urgent|É urgente
since Monday|depuis lundi|desde segunda
The smoke alarm is beeping|Le détecteur de fumée sonne|O alarme de fumaça está apitando
When can you come?|Quand pouvez-vous venir ?|Quando pode vir?
I am locked out|Je suis enfermé dehors|Fiquei trancado para fora`,
  talk: `The heating has not worked since yesterday.|Le chauffage ne fonctionne pas depuis hier.|O aquecimento não funciona desde ontem.
I am sorry. Is it very cold inside?|Je suis désolé. Fait-il très froid à l'intérieur ?|Desculpe. Está muito frio aí dentro?
Yes, and we have a baby.|Oui, et nous avons un bébé.|Sim, e temos um bebê.
I will send someone this morning.|J'enverrai quelqu'un ce matin.|Vou mandar alguém hoje de manhã.`,
  read: { en: 'Dear tenants, the water will be off on Wednesday from nine to noon for repairs.', fr: "Chers locataires, l'eau sera coupée mercredi de neuf heures à midi pour des réparations.", q: 'O que vai acontecer na quarta?', o: ['Vai faltar água', 'Vai faltar luz', 'O elevador vai parar'] } },
];
