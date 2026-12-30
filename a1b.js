// A1, unidades 9–16. Texto original. Linhas: inglês|francês|português
export default [
{ id: 'rotina', title: 'Rotina',
  gram: { en: 'No presente, he/she ganha "s": I work, she works. Negativa: I do not work, she does not work.', fr: 'Verbos em -er: je travaille, tu travailles, nous travaillons. Reflexivos: je me lève.' },
  rows: `I wake up early|Je me réveille tôt|Acordo cedo
I get up at six|Je me lève à six heures|Levanto às seis
I take a shower|Je prends une douche|Tomo banho
I get dressed|Je m'habille|Eu me visto
I eat breakfast|Je déjeune|Tomo café da manhã
I go to work|Je vais au travail|Vou para o trabalho
I work all day|Je travaille toute la journée|Trabalho o dia todo
I come home|Je rentre à la maison|Volto para casa
I cook dinner|Je prépare le souper|Preparo o jantar
I watch television|Je regarde la télévision|Assisto televisão
I read a book|Je lis un livre|Leio um livro
I study every day|J'étudie tous les jours|Estudo todos os dias
I go to bed|Je vais au lit|Vou para a cama
I sleep well|Je dors bien|Durmo bem
always|toujours|sempre
often|souvent|muitas vezes
sometimes|parfois|às vezes
never|jamais|nunca
in the morning|le matin|de manhã
at night|la nuit|de noite`,
  talk: `What time do you get up?|À quelle heure vous levez-vous ?|A que horas você se levanta?
I get up at six.|Je me lève à six heures.|Levanto às seis.
Do you study at night?|Étudiez-vous le soir ?|Você estuda à noite?
Yes, I study every day.|Oui, j'étudie tous les jours.|Sim, estudo todo dia.`,
  read: { en: 'Leo works in the morning. In the afternoon he studies French. He never works on Sunday.', fr: "Léo travaille le matin. L'après-midi, il étudie le français. Il ne travaille jamais le dimanche.", q: 'O que Leo faz à tarde?', o: ['Estuda francês', 'Trabalha', 'Dorme'] } },

{ id: 'trabalho', title: 'Trabalho',
  gram: { en: '"Can" + verbo sem "to": I can start on Monday. Experiência: I have worked here for two years.', fr: '"Je peux" + infinitivo: je peux commencer lundi. Duração que continua: depuis deux ans.' },
  rows: `a job|un emploi|um emprego
the boss|le patron|o chefe
a coworker|un collègue|um colega de trabalho
the office|le bureau|o escritório
the company|l'entreprise|a empresa
the salary|le salaire|o salário
a schedule|un horaire|um horário de trabalho
an interview|une entrevue|uma entrevista
a résumé|un curriculum vitae|um currículo
full time|à temps plein|período integral
part time|à temps partiel|meio período
I am looking for a job|Je cherche un emploi|Estou procurando um emprego
I have experience|J'ai de l'expérience|Tenho experiência
I can start on Monday|Je peux commencer lundi|Posso começar segunda
I work in a hospital|Je travaille dans un hôpital|Trabalho em um hospital
I am a cook|Je suis cuisinier|Sou cozinheiro
I am a driver|Je suis chauffeur|Sou motorista
a meeting|une réunion|uma reunião
a day off|un jour de congé|um dia de folga
I need training|J'ai besoin d'une formation|Preciso de treinamento`,
  talk: `Do you have experience?|Avez-vous de l'expérience ?|Você tem experiência?
Yes, I worked as a cook for five years.|Oui, j'ai travaillé comme cuisinier pendant cinq ans.|Sim, trabalhei como cozinheiro por cinco anos.
When can you start?|Quand pouvez-vous commencer ?|Quando pode começar?
I can start next week.|Je peux commencer la semaine prochaine.|Posso começar semana que vem.`,
  read: { en: 'A company is looking for a driver. The job is full time, from Monday to Friday.', fr: "Une entreprise cherche un chauffeur. L'emploi est à temps plein, du lundi au vendredi.", q: 'Que vaga está aberta?', o: ['Motorista', 'Cozinheiro', 'Enfermeiro'] } },

{ id: 'transporte', title: 'Transporte e direções',
  gram: { en: 'Instruções usam o verbo puro: Turn left. Go straight. "By bus", mas "on foot".', fr: 'Imperativo formal termina em -ez: tournez, continuez. "En autobus", mas "à pied".' },
  rows: `the bus|l'autobus|o ônibus
the subway|le métro|o metrô
the train|le train|o trem
the plane|l'avion|o avião
the airport|l'aéroport|o aeroporto
the station|la station|a estação
a ticket|un billet|uma passagem
the street|la rue|a rua
on the left|à gauche|à esquerda
on the right|à droite|à direita
straight ahead|tout droit|em frente
near|près|perto
far|loin|longe
Where is the bus stop?|Où est l'arrêt d'autobus ?|Onde fica o ponto de ônibus?
Turn left|Tournez à gauche|Vire à esquerda
I am lost|Je suis perdu|Estou perdido
I go on foot|J'y vais à pied|Vou a pé
What time does it leave?|À quelle heure part-il ?|A que horas sai?
The bus is late|L'autobus est en retard|O ônibus está atrasado
a map|une carte routière|um mapa`,
  talk: `Excuse me, where is the station?|Excusez-moi, où est la station ?|Com licença, onde fica a estação?
Go straight and turn right.|Continuez tout droit et tournez à droite.|Siga em frente e vire à direita.
Is it far?|C'est loin ?|É longe?
No, five minutes on foot.|Non, cinq minutes à pied.|Não, cinco minutos a pé.`,
  read: { en: 'Maria takes the subway to work. Today the train is late, so she takes a taxi.', fr: "Maria prend le métro pour aller au travail. Aujourd'hui, le train est en retard, alors elle prend un taxi.", q: 'Por que Maria pega um táxi?', o: ['O trem está atrasado', 'Ela está perdida', 'Está chovendo'] } },

{ id: 'saude', title: 'Saúde',
  gram: { en: 'Dores: I have a headache, a sore throat. Conselho: You should rest.', fr: 'Dor: "J\'ai mal à..." → à la tête, au ventre, aux dents.' },
  rows: `the doctor|le médecin|o médico
the hospital|l'hôpital|o hospital
the pharmacy|la pharmacie|a farmácia
medicine|le médicament|remédio
a prescription|une ordonnance|uma receita médica
an appointment|un rendez-vous|uma consulta marcada
the health card|la carte d'assurance maladie|o cartão de saúde
the head|la tête|a cabeça
the stomach|le ventre|a barriga
the throat|la gorge|a garganta
a fever|de la fièvre|febre
a cough|une toux|tosse
I am sick|Je suis malade|Estou doente
I have a headache|J'ai mal à la tête|Estou com dor de cabeça
My stomach hurts|J'ai mal au ventre|Estou com dor de barriga
I need a doctor|J'ai besoin d'un médecin|Preciso de um médico
I am allergic|Je suis allergique|Sou alérgico
Call an ambulance|Appelez une ambulance|Chame uma ambulância
It is an emergency|C'est une urgence|É uma emergência
I feel better|Je me sens mieux|Estou me sentindo melhor`,
  talk: `What is wrong?|Qu'est-ce qui ne va pas ?|O que está sentindo?
I have a fever and a cough.|J'ai de la fièvre et une toux.|Estou com febre e tosse.
Since when?|Depuis quand ?|Desde quando?
Since yesterday.|Depuis hier.|Desde ontem.`,
  read: { en: 'Pedro has a sore throat. He makes an appointment for Tuesday morning.', fr: 'Pedro a mal à la gorge. Il prend un rendez-vous pour mardi matin.', q: 'O que dói em Pedro?', o: ['A garganta', 'A cabeça', 'A barriga'] } },

{ id: 'clima', title: 'Clima e roupas',
  gram: { en: 'O tempo usa "it": It is cold. It is snowing (está nevando agora).', fr: 'O tempo usa "il": il fait froid, il neige, il pleut.' },
  rows: `It is cold|Il fait froid|Está frio
It is hot|Il fait chaud|Está calor
It is snowing|Il neige|Está nevando
It is raining|Il pleut|Está chovendo
It is windy|Il vente|Está ventando
the snow|la neige|a neve
the winter|l'hiver|o inverno
the summer|l'été|o verão
the spring|le printemps|a primavera
the fall|l'automne|o outono
a coat|un manteau|um casaco
boots|des bottes|botas
gloves|des gants|luvas
a hat|une tuque|um gorro
a sweater|un chandail|um suéter
pants|un pantalon|calças
shoes|des souliers|sapatos
minus ten degrees|moins dix degrés|dez graus negativos
I am cold|J'ai froid|Estou com frio
Wear a warm coat|Portez un manteau chaud|Use um casaco quente`,
  talk: `What is the weather like?|Quel temps fait-il ?|Como está o tempo?
It is very cold and it is snowing.|Il fait très froid et il neige.|Está muito frio e nevando.
Do you have boots?|Avez-vous des bottes ?|Você tem botas?
Yes, and warm gloves too.|Oui, et des gants chauds aussi.|Sim, e luvas quentes também.`,
  read: { en: 'In January it is minus twenty in our city. Children wear hats, gloves and boots.', fr: 'En janvier, il fait moins vingt dans notre ville. Les enfants portent des tuques, des gants et des bottes.', q: 'Que mês está sendo descrito?', o: ['Janeiro', 'Julho', 'Maio'] } },

{ id: 'moradia', title: 'Moradia',
  gram: { en: 'Perguntas com "to be" invertem: Is it available? Com outros verbos usam "do": Do you allow pets?', fr: 'Pergunta formal inverte verbo e sujeito: Est-il libre ? Acceptez-vous les animaux ?' },
  rows: `an apartment|un appartement|um apartamento
the rent|le loyer|o aluguel
the lease|le bail|o contrato de aluguel
the landlord|le propriétaire|o proprietário
the tenant|le locataire|o inquilino
the deposit|le dépôt|o depósito caução
the neighbourhood|le quartier|o bairro
a neighbour|un voisin|um vizinho
furnished|meublé|mobiliado
available|disponible|disponível
electricity|l'électricité|eletricidade
the laundry room|la buanderie|a lavanderia
the elevator|l'ascenseur|o elevador
parking|le stationnement|estacionamento
I need an apartment|J'ai besoin d'un appartement|Preciso de um apartamento
How much is the rent?|Combien coûte le loyer ?|Quanto é o aluguel?
Is it still available?|Est-il encore disponible ?|Ainda está disponível?
Can I visit it?|Puis-je le visiter ?|Posso visitar?
Is heating included?|Le chauffage est-il inclus ?|O aquecimento está incluído?
I will sign the lease|Je vais signer le bail|Vou assinar o contrato`,
  talk: `Is the apartment still available?|L'appartement est-il encore disponible ?|O apartamento ainda está disponível?
Yes. The rent is one thousand dollars.|Oui. Le loyer est de mille dollars.|Sim. O aluguel é de mil dólares.
Can I visit it on Saturday?|Puis-je le visiter samedi ?|Posso visitar no sábado?
Yes, at ten o'clock.|Oui, à dix heures.|Sim, às dez horas.`,
  read: { en: 'For rent: furnished apartment near the subway. Electricity included. No parking.', fr: 'À louer : appartement meublé près du métro. Électricité incluse. Pas de stationnement.', q: 'O que o anúncio NÃO oferece?', o: ['Estacionamento', 'Móveis', 'Eletricidade'] } },

{ id: 'canada', title: 'Chegando ao Canadá',
  gram: { en: 'Pedidos educados: "Can you...?" e, mais formal, "Could you...?".', fr: 'Pedidos educados: "Pouvez-vous...?" e, mais formal, "Pourriez-vous...?".' },
  rows: `Here is my passport|Voici mon passeport|Aqui está meu passaporte
I have a work permit|J'ai un permis de travail|Tenho uma permissão de trabalho
a study permit|un permis d'études|uma permissão de estudos
permanent residence|la résidence permanente|residência permanente
a visa|un visa|um visto
the border|la frontière|a fronteira
customs|la douane|a alfândega
a document|un document|um documento
a form|un formulaire|um formulário
the signature|la signature|a assinatura
the address|l'adresse|o endereço
a bank account|un compte bancaire|uma conta bancária
the social insurance number|le numéro d'assurance sociale|o número de seguro social
I am here to work|Je viens pour travailler|Vim para trabalhar
I am visiting my family|Je rends visite à ma famille|Estou visitando minha família
I will stay for one year|Je vais rester un an|Vou ficar um ano
Where do I sign?|Où dois-je signer ?|Onde eu assino?
Can you help me?|Pouvez-vous m'aider ?|Você pode me ajudar?
Could you speak slowly?|Pourriez-vous parler lentement ?|Poderia falar devagar?
I would like to open an account|Je voudrais ouvrir un compte|Gostaria de abrir uma conta`,
  talk: `Your passport, please.|Votre passeport, s'il vous plaît.|Seu passaporte, por favor.
Here is my passport and my work permit.|Voici mon passeport et mon permis de travail.|Aqui estão meu passaporte e minha permissão.
How long will you stay?|Combien de temps allez-vous rester ?|Quanto tempo vai ficar?
I will stay for two years.|Je vais rester deux ans.|Vou ficar dois anos.`,
  read: { en: 'After arriving, Sofia gets her social insurance number. Then she opens a bank account.', fr: "Après son arrivée, Sofia obtient son numéro d'assurance sociale. Ensuite, elle ouvre un compte bancaire.", q: 'O que Sofia faz primeiro?', o: ['Obtém o número de seguro social', 'Abre uma conta', 'Aluga um apartamento'] } },

{ id: 'planos', title: 'Planos e estudos',
  gram: { en: 'Futuro planejado: "I am going to study". Decisão na hora: "I will help".', fr: 'Futuro próximo: "je vais" + infinitivo: je vais étudier.' },
  rows: `the school|l'école|a escola
the university|l'université|a universidade
a course|un cours|um curso
a teacher|un professeur|um professor
an exam|un examen|um exame
a lesson|une leçon|uma lição
homework|les devoirs|dever de casa
a diploma|un diplôme|um diploma
the future|l'avenir|o futuro
a dream|un rêve|um sonho
I want to immigrate|Je veux immigrer|Quero imigrar
I want to live in Canada|Je veux vivre au Canada|Quero morar no Canadá
I am going to study|Je vais étudier|Vou estudar
I am going to take the exam|Je vais passer l'examen|Vou fazer o exame
next year|l'année prochaine|ano que vem
I need to practise|Je dois pratiquer|Preciso praticar
I like learning languages|J'aime apprendre les langues|Gosto de aprender línguas
It is difficult|C'est difficile|É difícil
It is easy|C'est facile|É fácil
I will not give up|Je ne vais pas abandonner|Não vou desistir`,
  talk: `What are your plans?|Quels sont vos projets ?|Quais são os seus planos?
I want to live in Canada with my family.|Je veux vivre au Canada avec ma famille.|Quero morar no Canadá com minha família.
When will you take the exam?|Quand allez-vous passer l'examen ?|Quando vai fazer o exame?
Next year. I study every day.|L'année prochaine. J'étudie tous les jours.|Ano que vem. Estudo todos os dias.`,
  read: { en: 'Rafael wants to immigrate next year. He studies one hour of English and two hours of French every day.', fr: "Rafael veut immigrer l'année prochaine. Il étudie une heure d'anglais et deux heures de français chaque jour.", q: 'Quanto Rafael estuda francês por dia?', o: ['Duas horas', 'Uma hora', 'Três horas'] } },
];
