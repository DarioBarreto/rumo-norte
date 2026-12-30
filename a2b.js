// A2, unidades 11–20. Texto original. Linhas: inglês|francês|português
export default [
{ id: 'vizinhos', title: 'Vizinhança',
  gram: { en: '"Would you mind" + -ing é um pedido muito educado. "Let us" (let\'s) propõe algo.', fr: '"Ça vous dérange de..." é um pedido educado. "Voulez-vous..." propõe algo.' },
  rows: `I just moved in|Je viens d'emménager|Acabei de me mudar
Welcome to the building|Bienvenue dans l'immeuble|Bem-vindo ao prédio
next door|à côté|ao lado
upstairs|en haut|no andar de cima
downstairs|en bas|no andar de baixo
the backyard|la cour arrière|o quintal
the garbage|les ordures|o lixo
recycling|le recyclage|a reciclagem
garbage day|le jour des ordures|o dia da coleta
It is too noisy|C'est trop bruyant|Está barulhento demais
Could you lower the music?|Pourriez-vous baisser la musique ?|Poderia abaixar a música?
Sorry for the noise|Désolé pour le bruit|Desculpe o barulho
Do you need a hand?|Avez-vous besoin d'un coup de main ?|Precisa de uma mão?
Can I borrow a shovel?|Puis-je emprunter une pelle ?|Posso pegar uma pá emprestada?
Come over for coffee|Venez prendre un café|Venha tomar um café
a community centre|un centre communautaire|um centro comunitário
a volunteer|un bénévole|um voluntário
a park|un parc|um parque
quiet hours|les heures de silêncio|o horário de silêncio
See you around|À la prochaine|A gente se vê`,
  talk: `Hi, I live next door.|Salut, j'habite à côté.|Oi, eu moro ao lado.
Nice to meet you. When is garbage day?|Enchanté. C'est quand, le jour des ordures ?|Prazer. Quando é a coleta de lixo?
Every Tuesday morning.|Chaque mardi matin.|Toda terça de manhã.
Thanks. Come over for coffee one day.|Merci. Venez prendre un café un jour.|Obrigado. Venha tomar um café um dia.`,
  read: { en: 'Please put recycling bins outside on Monday night. Do not leave furniture on the sidewalk.', fr: "Veuillez sortir les bacs de recyclage le lundi soir. Ne laissez pas de meubles sur le trottoir.", q: 'Quando colocar a reciclagem para fora?', o: ['Segunda à noite', 'Terça de manhã', 'Domingo à noite'] } },

{ id: 'escola', title: 'A escola dos filhos',
  gram: { en: '"Have to" = precisar, por obrigação: she has to bring lunch.', fr: '"Il faut" + infinitivo = é preciso: il faut apporter un dîner.' },
  rows: `primary school|l'école primaire|a escola primária
daycare|la garderie|a creche
the principal|le directeur|o diretor
a classroom|une classe|uma sala de aula
the school bus|l'autobus scolaire|o ônibus escolar
a lunch box|une boîte à lunch|uma lancheira
a backpack|un sac à dos|uma mochila
the report card|le bulletin|o boletim
a parents meeting|une réunion de parents|uma reunião de pais
registration|l'inscription|a matrícula
the vaccination record|le carnet de vaccination|a carteira de vacinação
the birth certificate|le certificat de naissance|a certidão de nascimento
I want to register my daughter|Je veux inscrire ma fille|Quero matricular minha filha
What time does school start?|À quelle heure commence l'école ?|A que horas começam as aulas?
He is in grade three|Il est en troisième année|Ele está no terceiro ano
She is shy|Elle est timide|Ela é tímida
He is learning quickly|Il apprend vite|Ele aprende rápido
He will be absent today|Il sera absent aujourd'hui|Ele vai faltar hoje
a school trip|une sortie scolaire|um passeio escolar
a permission slip|un formulaire d'autorisation|uma autorização assinada`,
  talk: `I would like to register my son.|Je voudrais inscrire mon fils.|Gostaria de matricular meu filho.
How old is he?|Quel âge a-t-il ?|Quantos anos ele tem?
He is eight. He speaks a little French.|Il a huit ans. Il parle un peu français.|Tem oito. Fala um pouco de francês.
He can join a welcome class.|Il peut aller dans une classe d'accueil.|Ele pode entrar em uma classe de acolhimento.`,
  read: { en: 'The school trip to the museum is on Friday. Each child needs a signed permission slip and a lunch.', fr: "La sortie au musée est vendredi. Chaque enfant doit apporter un formulaire signé et un dîner.", q: 'O que cada criança precisa levar?', o: ['Autorização e almoço', 'Dinheiro e mochila', 'Boletim e almoço'] } },

{ id: 'consulta', title: 'Consulta médica',
  gram: { en: '"Have been" + -ing: I have been coughing for a week (tusso há uma semana).', fr: '"Depuis" + presente: je tousse depuis une semaine.' },
  rows: `I would like to book an appointment|Je voudrais prendre un rendez-vous|Gostaria de marcar uma consulta
the walk-in clinic|la clinique sans rendez-vous|a clínica sem hora marcada
the family doctor|le médecin de famille|o médico de família
the nurse practitioner|l'infirmière praticienne|a enfermeira clínica
the waiting room|la salle d'attente|a sala de espera
a blood test|une prise de sang|um exame de sangue
an X-ray|une radiographie|um raio-X
a vaccine|un vaccin|uma vacina
I have been coughing for a week|Je tousse depuis une semaine|Estou tossindo há uma semana
I feel dizzy|J'ai des étourdissements|Sinto tontura
I feel nauseous|J'ai mal au cœur|Estou enjoado
My back hurts|J'ai mal au dos|Minhas costas doem
I broke my arm|Je me suis cassé le bras|Quebrei o braço
I take this medicine|Je prends ce médicament|Tomo este remédio
twice a day|deux fois par jour|duas vezes por dia
with food|avec de la nourriture|junto com comida
side effects|les effets secondaires|os efeitos colaterais
You should rest|Vous devriez vous reposer|Você deveria descansar
Drink plenty of water|Buvez beaucoup d'eau|Beba bastante água
Come back if it gets worse|Revenez si ça empire|Volte se piorar`,
  talk: `What brings you in today?|Qu'est-ce qui vous amène aujourd'hui ?|O que o traz aqui hoje?
My back has hurt for three days.|J'ai mal au dos depuis trois jours.|Minhas costas doem há três dias.
Did you lift something heavy?|Avez-vous soulevé quelque chose de lourd ?|Levantou algo pesado?
Yes, boxes. We were moving.|Oui, des boîtes. Nous déménagions.|Sim, caixas. Estávamos de mudança.`,
  read: { en: 'Take one pill twice a day with food for seven days. Do not stop early, even if you feel better.', fr: "Prenez un comprimé deux fois par jour avec de la nourriture pendant sept jours. N'arrêtez pas avant, même si vous allez mieux.", q: 'Por quantos dias tomar o remédio?', o: ['Sete', 'Dois', 'Três'] } },

{ id: 'viagem', title: 'Viagens',
  gram: { en: '"Have you ever...?" pergunta sobre experiências. Resposta: Yes, I have / No, never.', fr: '"Avez-vous déjà...?" pergunta sobre experiências. Negativa: je n\'ai jamais...' },
  rows: `a suitcase|une valise|uma mala
the luggage|les bagages|a bagagem
a boarding pass|une carte d'embarquement|um cartão de embarque
the gate|la porte d'embarquement|o portão de embarque
a flight|un vol|um voo
a layover|une escale|uma escala
The flight is delayed|Le vol est retardé|O voo está atrasado
The flight is cancelled|Le vol est annulé|O voo foi cancelado
I lost my suitcase|J'ai perdu ma valise|Perdi minha mala
a one-way ticket|un aller simple|uma passagem só de ida
a round trip|un aller-retour|uma passagem de ida e volta
a window seat|un siège côté hublot|um assento na janela
an aisle seat|un siège côté couloir|um assento no corredor
the hotel|l'hôtel|o hotel
a reservation for three nights|une réservation de trois nuits|uma reserva de três noites
Have you ever been there?|Y êtes-vous déjà allé ?|Você já esteve lá?
I have never seen snow|Je n'ai jamais vu la neige|Nunca vi neve
Enjoy your trip|Bon voyage|Boa viagem
How long is the flight?|Combien de temps dure le vol ?|Quanto dura o voo?
I need to change my ticket|Je dois changer mon billet|Preciso mudar minha passagem`,
  talk: `May I see your boarding pass?|Puis-je voir votre carte d'embarquement ?|Posso ver seu cartão de embarque?
Here it is. Is the flight on time?|La voici. Le vol est-il à l'heure ?|Aqui está. O voo está no horário?
No, it is delayed by one hour.|Non, il est retardé d'une heure.|Não, atrasou uma hora.
Where is gate twelve?|Où est la porte douze ?|Onde fica o portão doze?`,
  read: { en: 'Flight 208 to Montreal is now boarding at gate six. Please have your passport ready.', fr: "Le vol 208 pour Montréal embarque maintenant à la porte six. Veuillez préparer votre passeport.", q: 'Qual é o portão de embarque?', o: ['6', '208', '12'] } },

{ id: 'entrevista', title: 'Entrevista de emprego',
  gram: { en: 'Present perfect para experiência: I have managed a team. Passado simples quando há data.', fr: 'Passé composé para experiências: j\'ai dirigé une équipe.' },
  rows: `Tell me about yourself|Parlez-moi de vous|Fale sobre você
my strengths|mes points forts|meus pontos fortes
my weaknesses|mes points faibles|meus pontos fracos
I am organized|Je suis organisé|Sou organizado
I am reliable|Je suis fiable|Sou confiável
I learn fast|J'apprends rapidement|Aprendo rápido
I work well in a team|Je travaille bien en équipe|Trabalho bem em equipe
I have managed a team|J'ai dirigé une équipe|Já liderei uma equipe
a reference|une référence|uma referência profissional
a cover letter|une lettre de motivation|uma carta de apresentação
the position|le poste|o cargo
the duties|les tâches|as tarefas
the wage per hour|le salaire horaire|o valor por hora
benefits|les avantages sociaux|os benefícios
a probation period|une période d'essai|um período de experiência
Why do you want this job?|Pourquoi voulez-vous cet emploi ?|Por que quer este emprego?
I am available on weekends|Je suis disponible la fin de semaine|Estou disponível nos fins de semana
Do you have any questions?|Avez-vous des questions ?|Tem alguma pergunta?
When will I hear from you?|Quand aurai-je de vos nouvelles ?|Quando terei um retorno?
Thank you for your time|Merci de m'avoir reçu|Obrigado pela atenção`,
  talk: `Why do you want to work here?|Pourquoi voulez-vous travailler ici ?|Por que quer trabalhar aqui?
I like your company and I have experience.|J'aime votre entreprise et j'ai de l'expérience.|Gosto da empresa e tenho experiência.
Can you work evenings?|Pouvez-vous travailler le soir ?|Pode trabalhar à noite?
Yes, except on Thursdays.|Oui, sauf le jeudi.|Sim, menos às quintas.`,
  read: { en: 'We offer a full-time position at twenty-two dollars an hour, with a three-month probation period.', fr: "Nous offrons un poste à temps plein à vingt-deux dollars l'heure, avec une période d'essai de trois mois.", q: 'Quanto dura o período de experiência?', o: ['Três meses', 'Um mês', 'Seis meses'] } },

{ id: 'no-trabalho', title: 'No trabalho',
  gram: { en: '"Must" e "have to" indicam obrigação; "must not" indica proibição.', fr: '"Il faut" e "devoir" indicam obrigação; "il ne faut pas" indica proibição.' },
  rows: `a shift|un quart de travail|um turno
overtime|des heures supplémentaires|horas extras
the lunch break|la pause dîner|o intervalo do almoço
payday|le jour de paie|o dia do pagamento
the pay stub|le talon de paie|o holerite
a deadline|une échéance|um prazo
a task|une tâche|uma tarefa
the equipment|l'équipement|o equipamento
safety boots|des bottes de sécurité|botas de segurança
Wear your helmet|Portez votre casque|Use o capacete
Can you cover my shift?|Pouvez-vous me remplacer ?|Pode cobrir meu turno?
I will be late|Je serai en retard|Vou me atrasar
I need a day off|J'ai besoin d'un congé|Preciso de uma folga
I finished the report|J'ai terminé le rapport|Terminei o relatório
I am not sure how to do it|Je ne sais pas trop comment le faire|Não sei bem como fazer
Could you show me?|Pourriez-vous me montrer ?|Poderia me mostrar?
Good job|Beau travail|Bom trabalho
vacation|les vacances|as férias
a raise|une augmentation|um aumento de salário
a workplace accident|un accident de travail|um acidente de trabalho`,
  talk: `Can you work overtime today?|Pouvez-vous faire des heures supplémentaires aujourd'hui ?|Pode fazer hora extra hoje?
I can stay until seven.|Je peux rester jusqu'à sept heures.|Posso ficar até as sete.
Great. Do not forget your break.|Parfait. N'oubliez pas votre pause.|Ótimo. Não esqueça o intervalo.
I will take it at five.|Je la prendrai à cinq heures.|Vou fazer às cinco.`,
  read: { en: 'All employees must wear safety boots in the warehouse. Report any accident to your supervisor the same day.', fr: "Tous les employés doivent porter des bottes de sécurité dans l'entrepôt. Signalez tout accident à votre superviseur le jour même.", q: 'Quando comunicar um acidente?', o: ['No mesmo dia', 'Na semana seguinte', 'No dia do pagamento'] } },

{ id: 'lazer', title: 'Lazer',
  gram: { en: 'Depois de "like", "love" e "enjoy", use -ing: I enjoy swimming.', fr: '"Faire de" + atividade: faire du vélo, faire de la natation.' },
  rows: `What do you do for fun?|Que faites-vous pour vous divertir ?|O que faz para se divertir?
I enjoy swimming|J'aime nager|Gosto de nadar
I love cooking|J'adore cuisiner|Adoro cozinhar
I go cycling|Je fais du vélo|Ando de bicicleta
skating|le patinage|a patinação
skiing|le ski|o esqui
hockey|le hockey|o hóquei
hiking|la randonnée|a trilha
camping|le camping|o acampamento
a concert|un spectacle|um show
a museum|un musée|um museu
the movie theatre|le cinéma|o cinema
a festival|un festival|um festival
on weekends|la fin de semaine|nos fins de semana
I have no time|Je n'ai pas le temps|Não tenho tempo
Would you like to come?|Voulez-vous venir ?|Quer vir?
I would love to|Avec plaisir|Adoraria
I cannot make it|Je ne pourrai pas venir|Não vou poder ir
It sounds fun|Ça a l'air amusant|Parece divertido
What a great idea|Quelle bonne idée|Que ótima ideia`,
  talk: `Would you like to go skating on Sunday?|Voulez-vous aller patiner dimanche ?|Quer patinar no domingo?
I would love to, but I have never tried.|Avec plaisir, mais je n'ai jamais essayé.|Adoraria, mas nunca tentei.
I will teach you. It is easy.|Je vais vous apprendre. C'est facile.|Eu ensino. É fácil.
All right, see you Sunday.|D'accord, à dimanche.|Combinado, até domingo.`,
  read: { en: 'The winter festival starts on Saturday. Entry is free, and skate rental costs eight dollars.', fr: "Le festival d'hiver commence samedi. L'entrée est gratuite et la location de patins coûte huit dollars.", q: 'O que é pago no festival?', o: ['O aluguel de patins', 'A entrada', 'O estacionamento'] } },

{ id: 'opinioes', title: 'Sentimentos e opiniões',
  gram: { en: '"I think", "in my opinion". Concordar: I agree. Não se diz "I am agree".', fr: '"Je pense que", "à mon avis". Concordar: je suis d\'accord.' },
  rows: `I think so|Je pense que oui|Acho que sim
I do not think so|Je ne pense pas|Acho que não
in my opinion|à mon avis|na minha opinião
I agree|Je suis d'accord|Concordo
I disagree|Je ne suis pas d'accord|Discordo
You are right|Vous avez raison|Você tem razão
It depends|Ça dépend|Depende
I am happy|Je suis content|Estou contente
I am sad|Je suis triste|Estou triste
I am tired|Je suis fatigué|Estou cansado
I am worried|Je suis inquiet|Estou preocupado
I am excited|J'ai très hâte|Estou animado
I am proud of you|Je suis fier de vous|Tenho orgulho de você
I am surprised|Je suis surpris|Estou surpreso
Do not worry|Ne vous inquiétez pas|Não se preocupe
That is a pity|C'est dommage|Que pena
Congratulations|Félicitations|Parabéns
Good luck|Bonne chance|Boa sorte
because|parce que|porque
however|cependant|porém`,
  talk: `How do you feel about moving?|Comment vous sentez-vous à l'idée de déménager ?|Como se sente sobre a mudança?
I am excited but a little worried.|J'ai hâte, mais je suis un peu inquiet.|Animado, mas um pouco preocupado.
Why are you worried?|Pourquoi êtes-vous inquiet ?|Por que está preocupado?
Because of the winter and the language.|À cause de l'hiver et de la langue.|Por causa do inverno e do idioma.`,
  read: { en: 'Paula thinks winter is beautiful. Her husband disagrees because he hates driving in the snow.', fr: "Paula pense que l'hiver est beau. Son mari n'est pas d'accord parce qu'il déteste conduire dans la neige.", q: 'Por que o marido discorda?', o: ['Não gosta de dirigir na neve', 'Não gosta de roupas pesadas', 'Sente falta da praia'] } },

{ id: 'formularios', title: 'Documentos de imigração',
  gram: { en: 'Instruções formais usam "please" + verbo e "must": Applicants must include two photos.', fr: 'Instruções formais usam "veuillez" + infinitivo: veuillez joindre deux photos.' },
  rows: `an application|une demande|um pedido formal
the applicant|le demandeur|o requerente
the spouse|le conjoint|o cônjuge
a dependant child|un enfant à charge|um filho dependente
marital status|l'état civil|o estado civil
date of birth|la date de naissance|a data de nascimento
place of birth|le lieu de naissance|o local de nascimento
citizenship|la citoyenneté|a cidadania
a certified translation|une traduction certifiée|uma tradução certificada
a police certificate|un certificat de police|um atestado de antecedentes
a medical exam|un examen médical|um exame médico
proof of funds|une preuve de fonds|uma comprovação de recursos
work experience|l'expérience de travail|a experiência profissional
level of education|le niveau de scolarité|o nível de escolaridade
the deadline is Friday|la date limite est vendredi|o prazo final é sexta
Attach a copy|Joignez une copie|Anexe uma cópia
It expires next month|Il expire le mois prochain|Vence no mês que vem
I need to renew my permit|Je dois renouveler mon permis|Preciso renovar minha permissão
Your application is being processed|Votre demande est en traitement|Seu pedido está em análise
It was approved|Elle a été approuvée|Foi aprovado`,
  talk: `Is your application complete?|Votre demande est-elle complète ?|Seu pedido está completo?
Almost. I still need the translations.|Presque. Il me manque les traductions.|Quase. Faltam as traduções.
Did you do the medical exam?|Avez-vous passé l'examen médical ?|Fez o exame médico?
Yes, I did it last week.|Oui, je l'ai passé la semaine dernière.|Sim, fiz na semana passada.`,
  read: { en: 'Applicants must send certified translations of all documents that are not in English or French.', fr: "Les demandeurs doivent envoyer des traductions certifiées de tous les documents qui ne sont ni en français ni en anglais.", q: 'O que precisa de tradução certificada?', o: ['Documentos em outros idiomas', 'Somente o passaporte', 'Somente os diplomas'] } },

{ id: 'emergencias', title: 'Emergências e segurança',
  gram: { en: 'No Canadá, o número de emergência é 911. Ordens curtas: Stay calm. Do not move.', fr: 'No Canadá, o número de emergência é o 911. Ordens formais: Restez calme. Ne bougez pas.' },
  rows: `Help me|Aidez-moi|Socorro, me ajude
There is a fire|Il y a un feu|Há um incêndio
Call the police|Appelez la police|Chame a polícia
the firefighters|les pompiers|os bombeiros
There was an accident|Il y a eu un accident|Houve um acidente
Someone is hurt|Quelqu'un est blessé|Há um ferido
He is not breathing|Il ne respire pas|Ele não está respirando
Stay calm|Restez calme|Fique calmo
Do not move|Ne bougez pas|Não se mexa
Get out quickly|Sortez vite|Saia depressa
the emergency exit|la sortie de secours|a saída de emergência
I was robbed|Je me suis fait voler|Fui roubado
My car broke down|Ma voiture est en panne|Meu carro quebrou
The road is icy|La route est glacée|A pista está com gelo
Be careful|Faites attention|Tome cuidado
a snowstorm|une tempête de neige|uma nevasca
a power outage|une panne de courant|uma queda de energia
a flashlight|une lampe de poche|uma lanterna
What is your location?|Où êtes-vous exactement ?|Onde você está exatamente?
Help is on the way|Les secours arrivent|O socorro está a caminho`,
  talk: `Emergency services, what is happening?|Service d'urgence, que se passe-t-il ?|Emergência, o que está acontecendo?
There is smoke in my building.|Il y a de la fumée dans mon immeuble.|Há fumaça no meu prédio.
Are you outside now?|Êtes-vous dehors maintenant ?|Você está do lado de fora?
Yes, with my family. We are safe.|Oui, avec ma famille. Nous sommes en sécurité.|Sim, com minha família. Estamos a salvo.`,
  read: { en: 'A snowstorm is expected tonight. Stay home if possible and keep a flashlight nearby in case of a power outage.', fr: "Une tempête de neige est prévue ce soir. Restez à la maison si possible et gardez une lampe de poche en cas de panne.", q: 'O que o aviso recomenda?', o: ['Ficar em casa', 'Sair cedo', 'Ligar para o 911'] } },
];
