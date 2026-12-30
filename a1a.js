// A1, unidades 1–8. Texto original. Linhas: inglês|francês|português
export default [
{ id: 'cumprimentos', title: 'Cumprimentos',
  gram: { en: 'O inglês usa "you" para "você" e também para "o senhor". O verbo "to be" muda: I am, you are, he/she is.', fr: '"Tu" é informal (amigos e família). "Vous" é formal ou plural. No Canadá, comece com "vous" com desconhecidos.' },
  rows: `Hello|Bonjour|Olá
Good morning|Bon matin|Bom dia
Good evening|Bonsoir|Boa noite (ao chegar)
Good night|Bonne nuit|Boa noite (ao dormir)
Hi|Salut|Oi
How are you?|Comment allez-vous ?|Como vai o senhor?
I am fine, thank you|Je vais bien, merci|Estou bem, obrigado
And you?|Et vous ?|E o senhor?
Please|S'il vous plaît|Por favor
Thank you very much|Merci beaucoup|Muito obrigado
You are welcome|De rien|De nada
Excuse me|Excusez-moi|Com licença
I am sorry|Je suis désolé|Sinto muito
Yes|Oui|Sim
No|Non|Não
Goodbye|Au revoir|Adeus
See you tomorrow|À demain|Até amanhã
See you soon|À bientôt|Até logo
Nice to meet you|Enchanté|Prazer em conhecer
Have a nice day|Bonne journée|Tenha um bom dia`,
  talk: `Hello, how are you?|Bonjour, comment allez-vous ?|Olá, como vai?
I am fine, thank you. And you?|Je vais bien, merci. Et vous ?|Vou bem, obrigado. E o senhor?
Very well. Have a nice day!|Très bien. Bonne journée !|Muito bem. Tenha um bom dia!
Thank you, goodbye.|Merci, au revoir.|Obrigado, até logo.`,
  read: { en: 'It is eight in the morning. Paul sees a neighbour and says good morning. She is fine.', fr: "Il est huit heures du matin. Paul voit une voisine et lui dit bonjour. Elle va bien.", q: 'Quando Paul cumprimenta a vizinha?', o: ['De manhã', 'À noite', 'À tarde'] } },

{ id: 'quem-sou', title: 'Quem sou eu',
  gram: { en: 'Profissões levam artigo: "I am a nurse", "I am an engineer" ("an" antes de vogal).', fr: 'Profissões não levam artigo: "Je suis infirmière". Muitas mudam no feminino: étudiant → étudiante.' },
  rows: `My name is Ana|Je m'appelle Ana|Meu nome é Ana
What is your name?|Comment vous appelez-vous ?|Qual é o seu nome?
I am from Brazil|Je viens du Brésil|Eu venho do Brasil
Where are you from?|D'où venez-vous ?|De onde você é?
I am Brazilian|Je suis brésilien|Eu sou brasileiro
I live in São Paulo|J'habite à São Paulo|Eu moro em São Paulo
I speak Portuguese|Je parle portugais|Eu falo português
I speak a little French|Je parle un peu français|Eu falo um pouco de francês
I am learning English|J'apprends l'anglais|Estou aprendendo inglês
I am learning French|J'apprends le français|Estou aprendendo francês
I am thirty years old|J'ai trente ans|Tenho trinta anos
How old are you?|Quel âge avez-vous ?|Quantos anos o senhor tem?
I am married|Je suis marié|Sou casado
I am single|Je suis célibataire|Sou solteiro
I am a nurse|Je suis infirmière|Sou enfermeira
I am an engineer|Je suis ingénieur|Sou engenheiro
I am a student|Je suis étudiant|Sou estudante
My last name is Silva|Mon nom de famille est Silva|Meu sobrenome é Silva
Do you speak English?|Parlez-vous anglais ?|O senhor fala inglês?
I do not understand|Je ne comprends pas|Eu não entendo`,
  talk: `What is your name?|Comment vous appelez-vous ?|Qual é o seu nome?
My name is Carlos. I am from Brazil.|Je m'appelle Carlos. Je viens du Brésil.|Meu nome é Carlos. Venho do Brasil.
Do you speak French?|Parlez-vous français ?|Você fala francês?
A little. I am learning.|Un peu. J'apprends.|Um pouco. Estou aprendendo.`,
  read: { en: 'My name is Julia. I am twenty-five. I am a teacher and I live in Recife.', fr: "Je m'appelle Julia. J'ai vingt-cinq ans. Je suis professeure et j'habite à Recife.", q: 'Qual é a profissão de Julia?', o: ['Professora', 'Enfermeira', 'Engenheira'] } },

{ id: 'familia', title: 'Família',
  gram: { en: 'Posse: my, your, his (dele), her (dela). "Ana\'s brother" = irmão da Ana.', fr: 'O possessivo concorda com a coisa possuída: mon frère, ma sœur, mes enfants.' },
  rows: `my family|ma famille|minha família
my mother|ma mère|minha mãe
my father|mon père|meu pai
my parents|mes parents|meus pais
my brother|mon frère|meu irmão
my sister|ma sœur|minha irmã
my son|mon fils|meu filho
my daughter|ma fille|minha filha
my husband|mon mari|meu marido
my wife|ma femme|minha esposa
my children|mes enfants|meus filhos
the baby|le bébé|o bebê
my grandmother|ma grand-mère|minha avó
my grandfather|mon grand-père|meu avô
a friend|un ami|um amigo
I have two children|J'ai deux enfants|Tenho dois filhos
I do not have children|Je n'ai pas d'enfants|Não tenho filhos
Do you have brothers?|Avez-vous des frères ?|O senhor tem irmãos?
She is my sister|C'est ma sœur|Ela é minha irmã
We live together|Nous habitons ensemble|Nós moramos juntos`,
  talk: `Do you have children?|Avez-vous des enfants ?|Você tem filhos?
Yes, I have a son and a daughter.|Oui, j'ai un fils et une fille.|Sim, tenho um filho e uma filha.
How old are they?|Quel âge ont-ils ?|Quantos anos eles têm?
He is six and she is three.|Il a six ans et elle a trois ans.|Ele tem seis e ela tem três.`,
  read: { en: 'Marc has a wife and two daughters. His parents live in another city.', fr: 'Marc a une femme et deux filles. Ses parents habitent dans une autre ville.', q: 'Quantas filhas Marc tem?', o: ['Duas', 'Uma', 'Três'] } },

{ id: 'numeros', title: 'Números',
  gram: { en: '13–19 terminam em "-teen" e as dezenas em "-ty": thirteen (13) ≠ thirty (30).', fr: 'No Canadá e na França: 70 = soixante-dix, 80 = quatre-vingts, 90 = quatre-vingt-dix.' },
  rows: `one|un|um
two|deux|dois
three|trois|três
four|quatre|quatro
five|cinq|cinco
six|six|seis
seven|sept|sete
eight|huit|oito
nine|neuf|nove
ten|dix|dez
eleven|onze|onze
twelve|douze|doze
fifteen|quinze|quinze
twenty|vingt|vinte
thirty|trente|trinta
fifty|cinquante|cinquenta
seventy|soixante-dix|setenta
eighty|quatre-vingts|oitenta
one hundred|cent|cem
one thousand|mille|mil`,
  talk: `What is your phone number?|Quel est votre numéro de téléphone ?|Qual é o seu número de telefone?
It is five, one, four, two, two.|C'est le cinq, un, quatre, deux, deux.|É cinco, um, quatro, dois, dois.
Can you repeat, please?|Pouvez-vous répéter, s'il vous plaît ?|Pode repetir, por favor?
Of course. Five, one, four, two, two.|Bien sûr. Cinq, un, quatre, deux, deux.|Claro. Cinco, um, quatro, dois, dois.`,
  read: { en: 'The bus number is fifteen. The ticket costs three dollars.', fr: "Le numéro de l'autobus est le quinze. Le billet coûte trois dollars.", q: 'Qual é o número do ônibus?', o: ['15', '50', '3'] } },

{ id: 'horas', title: 'Horas e datas',
  gram: { en: 'Use "at" para horas, "on" para dias e "in" para meses: at five, on Monday, in May.', fr: 'Horas: "à cinq heures". Dias e meses são escritos com minúscula: lundi, mai.' },
  rows: `What time is it?|Quelle heure est-il ?|Que horas são?
It is three o'clock|Il est trois heures|São três horas
It is half past two|Il est deux heures et demie|São duas e meia
noon|midi|meio-dia
midnight|minuit|meia-noite
today|aujourd'hui|hoje
tomorrow|demain|amanhã
yesterday|hier|ontem
Monday|lundi|segunda-feira
Tuesday|mardi|terça-feira
Wednesday|mercredi|quarta-feira
Thursday|jeudi|quinta-feira
Friday|vendredi|sexta-feira
Saturday|samedi|sábado
Sunday|dimanche|domingo
the week|la semaine|a semana
next week|la semaine prochaine|semana que vem
January|janvier|janeiro
July|juillet|julho
My birthday is in May|Mon anniversaire est en mai|Meu aniversário é em maio`,
  talk: `What day is it today?|Quel jour sommes-nous ?|Que dia é hoje?
Today is Friday.|Nous sommes vendredi.|Hoje é sexta.
What time is the class?|À quelle heure est le cours ?|A que horas é a aula?
At seven in the evening.|À sept heures du soir.|Às sete da noite.`,
  read: { en: 'The office opens on Monday at nine. It is closed on Sunday.', fr: 'Le bureau ouvre lundi à neuf heures. Il est fermé le dimanche.', q: 'Quando o escritório está fechado?', o: ['No domingo', 'Na segunda', 'No sábado'] } },

{ id: 'casa', title: 'Casa',
  gram: { en: '"There is" (há um) e "there are" (há vários): There is a bed. There are two chairs.', fr: '"Il y a" serve para singular e plural. Todo substantivo tem gênero: le lit, la table.' },
  rows: `the house|la maison|a casa
the room|la pièce|o cômodo
the bedroom|la chambre|o quarto
the kitchen|la cuisine|a cozinha
the bathroom|la salle de bain|o banheiro
the living room|le salon|a sala
the door|la porte|a porta
the window|la fenêtre|a janela
the table|la table|a mesa
the chair|la chaise|a cadeira
the bed|le lit|a cama
the fridge|le réfrigérateur|a geladeira
the stove|la cuisinière|o fogão
the key|la clé|a chave
the heating|le chauffage|o aquecimento
There is a bed|Il y a un lit|Há uma cama
Where is the bathroom?|Où est la salle de bain ?|Onde fica o banheiro?
The kitchen is small|La cuisine est petite|A cozinha é pequena
The room is clean|La pièce est propre|O cômodo está limpo
I am at home|Je suis chez moi|Estou em casa`,
  talk: `Is there a fridge?|Y a-t-il un réfrigérateur ?|Tem geladeira?
Yes, there is a fridge and a stove.|Oui, il y a un réfrigérateur et une cuisinière.|Sim, tem geladeira e fogão.
And the heating?|Et le chauffage ?|E o aquecimento?
The heating is included.|Le chauffage est inclus.|O aquecimento está incluído.`,
  read: { en: 'Our house has two bedrooms and one bathroom. The kitchen is big.', fr: 'Notre maison a deux chambres et une salle de bain. La cuisine est grande.', q: 'Como é a cozinha?', o: ['Grande', 'Pequena', 'Velha'] } },

{ id: 'comida', title: 'Comida',
  gram: { en: 'Para pedir com educação: "I would like...". Líquidos são incontáveis: some water, a glass of water.', fr: 'Partitivos: du pain, de la soupe, de l\'eau. Na negativa viram "de": je ne veux pas de pain.' },
  rows: `water|l'eau|água
bread|le pain|pão
milk|le lait|leite
coffee|le café|café
tea|le thé|chá
rice|le riz|arroz
beans|les haricots|feijão
meat|la viande|carne
chicken|le poulet|frango
fish|le poisson|peixe
fruit|les fruits|frutas
vegetables|les légumes|legumes
an apple|une pomme|uma maçã
breakfast|le déjeuner|café da manhã
lunch|le dîner|almoço
dinner|le souper|jantar
I am hungry|J'ai faim|Estou com fome
I am thirsty|J'ai soif|Estou com sede
I would like a coffee|Je voudrais un café|Eu gostaria de um café
The bill, please|L'addition, s'il vous plaît|A conta, por favor`,
  talk: `What would you like?|Qu'est-ce que vous désirez ?|O que deseja?
I would like chicken with rice.|Je voudrais du poulet avec du riz.|Gostaria de frango com arroz.
Something to drink?|Quelque chose à boire ?|Algo para beber?
Water, please.|De l'eau, s'il vous plaît.|Água, por favor.`,
  read: { en: 'For breakfast, Nina eats bread and an apple. She drinks tea, not coffee.', fr: 'Au déjeuner, Nina mange du pain et une pomme. Elle boit du thé, pas de café.', q: 'O que Nina bebe?', o: ['Chá', 'Café', 'Leite'] } },

{ id: 'compras', title: 'Compras e dinheiro',
  gram: { en: '"How much is it?" para um item e "How much are they?" para vários. No Canadá, o imposto costuma ser somado no caixa.', fr: '"Combien ça coûte ?" serve para quase tudo. Adjetivos de cor vêm depois: un manteau noir.' },
  rows: `the store|le magasin|a loja
the market|le marché|o mercado
the money|l'argent|o dinheiro
the price|le prix|o preço
the receipt|le reçu|o recibo
a bag|un sac|uma sacola
cash|l'argent comptant|dinheiro em espécie
a credit card|une carte de crédit|um cartão de crédito
the taxes|les taxes|os impostos
How much is it?|Combien ça coûte ?|Quanto custa?
It is expensive|C'est cher|É caro
It is cheap|Ce n'est pas cher|É barato
I would like to pay|Je voudrais payer|Gostaria de pagar
Do you take cards?|Acceptez-vous les cartes ?|Vocês aceitam cartão?
I am just looking|Je regarde seulement|Só estou olhando
I will take it|Je le prends|Vou levar
Do you have a smaller one?|En avez-vous un plus petit ?|Tem um menor?
open|ouvert|aberto
closed|fermé|fechado
on sale|en solde|em promoção`,
  talk: `How much is this bag?|Combien coûte ce sac ?|Quanto custa esta bolsa?
Twenty dollars plus taxes.|Vingt dollars plus les taxes.|Vinte dólares mais impostos.
Do you take cards?|Acceptez-vous les cartes ?|Aceitam cartão?
Yes, no problem.|Oui, pas de problème.|Sim, sem problema.`,
  read: { en: 'The market is open on Saturday. Apples are on sale today.', fr: "Le marché est ouvert le samedi. Les pommes sont en solde aujourd'hui.", q: 'O que está em promoção?', o: ['Maçãs', 'Bolsas', 'Pães'] } },
];
