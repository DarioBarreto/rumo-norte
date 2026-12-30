// B2 de francês, unidades 1–8. Texto original. Linhas: francês|português
export default [
{ id: 'b2-opinion', title: 'Defender uma opinião',
  gram: 'Depois de "je pense que" usa-se o indicativo; na negativa, "je ne pense pas que" pede subjuntivo: ce soit, il faille.',
  rows: `Il me semble que la question est mal posée|Parece-me que a questão está mal formulada
Je ne pense pas que ce soit la meilleure solution|Não acho que seja a melhor solução
Je suis persuadé du contraire|Estou convencido do contrário
Force est de constater que rien n'a changé|É forçoso constatar que nada mudou
Cela dit, il faut nuancer|Dito isso, é preciso ponderar
Je vous l'accorde volontiers|Concordo com você nesse ponto
Vous n'avez pas tout à fait tort|Você não está de todo errado
En revanche, les coûts sont élevés|Em compensação, os custos são altos
Autrement dit, tout reste à faire|Em outras palavras, está tudo por fazer
Quoi qu'il en soit, il faut agir|Seja como for, é preciso agir
à plus forte raison|com mais razão ainda
un point de vue partagé|um ponto de vista compartilhado
une idée reçue|uma ideia preconcebida
un enjeu majeur|uma questão crucial
soulever une objection|levantar uma objeção
remettre en question|questionar
faire valoir ses arguments|fazer valer seus argumentos
prendre position|posicionar-se
peser le pour et le contre|pesar os prós e os contras
trancher la question|decidir a questão`,
  talk: `Êtes-vous favorable à la semaine de quatre jours ?|Você é a favor da semana de quatro dias?
Sur le principe, oui, à condition que le salaire soit maintenu.|Em princípio sim, desde que o salário seja mantido.
Ne craignez-vous pas une surcharge de travail ?|Não teme uma sobrecarga de trabalho?
C'est un risque réel, mais une bonne organisation permet de l'éviter.|É um risco real, mas uma boa organização permite evitá-lo.`,
  read: { text: "La semaine de quatre jours séduit de nombreux salariés. Ses partisans soulignent qu'elle réduit la fatigue et les déplacements. Ses détracteurs répondent que tous les métiers ne s'y prêtent pas et que les journées plus longues pèsent sur les familles. Les expériences menées jusqu'ici invitent à juger au cas par cas.", q: 'Qual é a conclusão do texto?', o: ['Avaliar caso a caso', 'Adotar em todos os setores', 'Abandonar a ideia'] },
  listen: { text: "Je comprends l'enthousiasme de mon collègue, mais je voudrais nuancer. Travailler quatre jours, très bien, à condition de ne pas faire le travail de cinq.", q: 'Qual é a ressalva de quem fala?', o: ['Não concentrar cinco dias de trabalho em quatro', 'Reduzir o salário', 'Trabalhar aos sábados'] },
  write: { task: 'Você é a favor da semana de quatro dias? Argumente com um contra-argumento e conclua.', model: "La semaine de quatre jours me paraît prometteuse. Elle permettrait de mieux concilier travail et famille. Certes, certains services doivent rester ouverts chaque jour. Toutefois, des horaires en alternance résoudraient ce problème. En somme, j'y suis favorable, pourvu que la charge de travail soit revue." } },

{ id: 'b2-conflits', title: 'Conflitos no trabalho',
  gram: 'Condicional de cortesia e de sugestão: "il serait préférable de", "nous pourrions", "j\'aurais aimé que" + subjuntivo.',
  rows: `un différend|um desentendimento
une mise au point|um esclarecimento franco
mettre les choses au clair|esclarecer as coisas
prendre du recul|distanciar-se para pensar
faire un compromis|fazer uma concessão
désamorcer une situation|desarmar uma situação
J'aurais aimé être consulté|Eu gostaria de ter sido consultado
J'ai l'impression de ne pas être écouté|Tenho a impressão de não ser ouvido
Ce n'est pas ce que j'ai voulu dire|Não foi isso que eu quis dizer
Il serait préférable d'en discuter en privé|Seria melhor discutir isso em particular
Essayons de repartir sur de bonnes bases|Vamos tentar recomeçar bem
Je tiens à ce que chacun puisse s'exprimer|Faço questão de que todos possam falar
Qu'attendez-vous de moi exactement ?|O que exatamente você espera de mim?
un reproche injustifié|uma crítica injusta
une charge mal répartie|uma carga mal distribuída
la médiation|a mediação
garder son sang-froid|manter a calma
s'emporter|exaltar-se
présenter des excuses|pedir desculpas formalmente
tourner la page|virar a página`,
  talk: `J'ai l'impression que mes idées sont ignorées en réunion.|Sinto que minhas ideias são ignoradas nas reuniões.
Je regrette que vous le ressentiez ainsi. Avez-vous un exemple ?|Lamento que se sinta assim. Tem um exemplo?
Lundi, on m'a coupé la parole à deux reprises.|Na segunda, me interromperam duas vezes.
Je veillerai à ce que chacun puisse terminer ses phrases.|Vou cuidar para que todos possam concluir o que dizem.`,
  read: { text: "Un désaccord au travail n'est pas forcément négatif. Il peut révéler un problème d'organisation que personne n'avait vu. Ce qui le rend nuisible, c'est le silence qui s'installe ou les reproches adressés à la personne plutôt qu'aux faits. Une conversation préparée, en privé, suffit souvent à éviter qu'il ne s'envenime.", q: 'O que torna um desacordo prejudicial?', o: ['O silêncio e os ataques pessoais', 'A existência de opiniões diferentes', 'Conversar em particular'] },
  listen: { text: "Avant d'aller voir la direction, j'ai préféré parler directement à mon collègue. Nous avons constaté que le problème venait d'un horaire mal communiqué.", q: 'Qual era a origem do problema?', o: ['Um horário mal comunicado', 'Uma diferença salarial', 'Uma ordem da direção'] },
  write: { task: 'Escreva à chefia descrevendo um problema de divisão de tarefas e propondo uma solução.', model: "Madame la directrice, je souhaiterais attirer votre attention sur la répartition des tâches dans notre équipe. Depuis deux mois, les fermetures reposent surtout sur les mêmes personnes. Il serait souhaitable d'établir un horaire en rotation. Je reste disponible pour en discuter. Veuillez agréer mes salutations distinguées." } },

{ id: 'b2-negocier', title: 'Negociar',
  gram: 'Condições: "à condition que" e "pourvu que" + subjuntivo; "à condition de" + infinitivo.',
  rows: `les pourparlers|as negociações
une contrepartie|uma contrapartida
une offre ferme|uma proposta firme
revoir à la hausse|rever para cima
revoir à la baisse|rever para baixo
accorder un rabais|conceder um desconto
obtenir gain de cause|conseguir o que se reivindica
une marge de manœuvre|uma margem de manobra
à condition que les délais soient respectés|desde que os prazos sejam cumpridos
Je serais disposé à accepter|Eu estaria disposto a aceitar
Pourriez-vous faire un effort sur le prix ?|Poderia melhorar o preço?
Nous étions convenus d'un autre montant|Havíamos combinado outro valor
Laissez-moi y réfléchir jusqu'à demain|Deixe-me pensar até amanhã
C'est à prendre ou à laisser|É pegar ou largar
Trouvons un terrain d'entente|Vamos achar um meio-termo
une clause avantageuse|uma cláusula vantajosa
les conditions d'embauche|as condições de contratação
une prime|um bônus
un horaire flexible|um horário flexível
conclure une affaire|fechar um negócio`,
  talk: `Nous sommes prêts à vous offrir le poste.|Estamos prontos para oferecer a vaga.
J'en suis ravi. Y a-t-il une marge de manœuvre sur le salaire ?|Fico muito feliz. Há margem para negociar o salário?
Pas cette année, mais nous pourrions vous accorder une semaine de vacances de plus.|Este ano não, mas poderíamos dar uma semana a mais de férias.
Cela me conviendrait, pourvu que ce soit inscrit au contrat.|Serve para mim, desde que conste no contrato.`,
  read: { text: "Négocier ne consiste pas à obtenir le maximum à tout prix. Il s'agit plutôt de connaître ses priorités et de comprendre celles de l'autre. Un employeur incapable d'augmenter un salaire peut parfois offrir une formation, un horaire souple ou des congés. Encore faut-il que ces promesses soient écrites.", q: 'O que o texto recomenda quanto às promessas?', o: ['Que sejam registradas por escrito', 'Que sejam recusadas', 'Que fiquem apenas verbais'] },
  listen: { text: "Nous pouvons baisser le loyer de cinquante dollars, mais seulement si vous signez pour deux ans au lieu d'un.", q: 'Qual é a condição para o desconto?', o: ['Assinar por dois anos', 'Pagar adiantado', 'Não ter animais'] },
  write: { task: 'Responda a uma proposta de emprego pedindo uma melhoria, com educação.', model: "Monsieur, je vous remercie de votre offre, qui m'intéresse vivement. Compte tenu de mon expérience, serait-il possible de revoir le salaire proposé ? À défaut, un horaire flexible serait pour moi un atout important. Dans l'attente de votre réponse, je vous prie d'agréer mes salutations distinguées." } },

{ id: 'b2-sante', title: 'Debater a saúde pública',
  gram: 'Causa: "en raison de", "faute de", "étant donné que". Consequência: "si bien que", "d\'où".',
  rows: `la santé publique|a saúde pública
la prévention|a prevenção
un engorgement|uma sobrecarga de atendimento
une pénurie de personnel|uma falta de profissionais
faute de ressources|por falta de recursos
si bien que les délais s'allongent|de modo que os prazos aumentam
la santé mentale|a saúde mental
l'épuisement professionnel|o esgotamento profissional
un dépistage|um exame de rastreamento
la télémédecine|a telemedicina
les aînés|as pessoas idosas
le maintien à domicile|o cuidado em casa
un proche aidant|um familiar cuidador
désengorger les hôpitaux|desafogar os hospitais
investir en amont|investir antes que o problema surja
un mode de vie sédentaire|uma vida sedentária
une campagne de sensibilisation|uma campanha de conscientização
accessible à tous|ao alcance de todos
On ne saurait négliger la prévention|Não se pode descuidar da prevenção
Cela soulage le système|Isso alivia o sistema`,
  talk: `Pourquoi l'attente est-elle si longue ?|Por que a espera é tão longa?
En partie à cause d'une pénurie de personnel.|Em parte por falta de profissionais.
La télémédecine pourrait-elle aider ?|A telemedicina poderia ajudar?
Pour les suivis, sans doute, mais elle ne remplace pas un examen.|Para acompanhamentos, sem dúvida, mas não substitui um exame.`,
  read: { text: "Face à l'engorgement des urgences, plusieurs solutions sont évoquées. Certains réclament davantage de personnel. D'autres proposent d'élargir le rôle des pharmaciens et des infirmières pour les problèmes courants. Aucune mesure ne suffira à elle seule, et la prévention, souvent oubliée, mériterait autant d'attention.", q: 'O que o texto diz sobre a prevenção?', o: ['Merece mais atenção', 'Resolve tudo sozinha', 'É cara demais'] },
  listen: { text: "À compter de janvier, notre clinique offrira des consultations à distance pour les renouvellements d'ordonnance et le suivi des résultats.", q: 'Para que servirão as consultas à distância?', o: ['Renovar receitas e acompanhar resultados', 'Fazer cirurgias', 'Atender emergências'] },
  write: { task: 'Que medida melhoraria o sistema de saúde? Justifique.', model: "À mon sens, il faudrait investir davantage dans la prévention. En effet, beaucoup de maladies pourraient être évitées ou détectées plus tôt. Cela suppose des campagnes d'information et un accès facile à un professionnel. Certes, les résultats ne sont pas immédiats, mais le système s'en trouverait soulagé à long terme." } },

{ id: 'b2-ecologie', title: 'Políticas ambientais',
  gram: 'Voz passiva e forma pronominal com sentido passivo: "des mesures ont été prises", "ce produit se recycle".',
  rows: `la transition écologique|a transição ecológica
les gaz à effet de serre|os gases de efeito estufa
l'empreinte carbone|a pegada de carbono
une taxe sur le carbone|um imposto sobre o carbono
les énergies fossiles|os combustíveis fósseis
une subvention|um subsídio
un véhicule électrique|um veículo elétrico
la sobriété énergétique|o consumo moderado de energia
des mesures ont été prises|foram tomadas medidas
ce matériau se recycle|este material é reciclável
préserver la biodiversité|preservar a biodiversidade
l'étalement urbain|a expansão urbana desordenada
un emballage à usage unique|uma embalagem descartável
interdire progressivement|proibir gradualmente
inciter plutôt que punir|incentivar em vez de punir
à l'échelle mondiale|em escala mundial
les générations futures|as gerações futuras
Les gestes individuels ne suffisent pas|As ações individuais não bastam
Qui doit payer la facture ?|Quem deve pagar a conta?
On ne peut plus remettre à plus tard|Não se pode mais adiar`,
  talk: `Faut-il interdire les voitures au centre-ville ?|Deveriam proibir carros no centro?
Pas sans offrir d'abord un transport en commun fiable.|Não sem antes oferecer transporte coletivo confiável.
Les commerçants craignent de perdre des clients.|Os comerciantes temem perder clientes.
Une phase d'essai permettrait de vérifier si cette crainte est fondée.|Uma fase de teste permitiria ver se o temor procede.`,
  read: { text: "Plusieurs villes réservent certaines rues aux piétons pendant l'été. Les riverains apprécient le calme, et des terrasses animent les trottoirs. En revanche, les livraisons et le stationnement deviennent plus compliqués. Le succès dépend souvent de la consultation menée avant le projet.", q: 'De que costuma depender o sucesso?', o: ['Da consulta feita antes', 'Do número de terraços', 'Da duração do inverno'] },
  listen: { text: "La municipalité offrira une aide de trois cents dollars aux ménages qui remplacent leur système de chauffage au mazout.", q: 'Quem recebe a ajuda?', o: ['Quem troca o aquecimento a óleo', 'Quem compra bicicleta', 'Quem instala terraço'] },
  write: { task: 'Argumente: incentivos ou proibições para proteger o meio ambiente?', model: "Les incitations me semblent mieux acceptées que les interdictions. Une subvention encourage les familles à changer leurs habitudes sans les pénaliser. Cela dit, certaines pratiques très polluantes devraient être interdites progressivement. Il convient donc de combiner les deux, en tenant compte des revenus de chacun." } },

{ id: 'b2-education', title: 'Debater a educação',
  gram: 'Concessão: "bien que" e "quoique" + subjuntivo; "même si" + indicativo.',
  rows: `le décrochage scolaire|a evasão escolar
l'apprentissage par projets|a aprendizagem por projetos
le redoublement|a repetência
l'égalité des chances|a igualdade de oportunidades
un parcours atypique|um percurso fora do comum
la réussite scolaire|o sucesso escolar
les devoirs à la maison|as tarefas de casa
une classe surchargée|uma turma superlotada
l'enseignement à distance|o ensino à distância
acquérir des connaissances|adquirir conhecimentos
développer l'esprit critique|desenvolver o senso crítico
quoique les avis divergent|embora as opiniões divirjam
même si cela demande des moyens|mesmo que isso exija recursos
la formation des enseignants|a formação dos professores
un tuteur|um tutor
s'orienter vers un métier|encaminhar-se para uma profissão
apprendre tout au long de la vie|aprender ao longo da vida
Les notes ne disent pas tout|As notas não dizem tudo
Chaque élève avance à son rythme|Cada aluno avança no seu ritmo
Il faudrait alléger les programmes|Seria preciso enxugar os currículos`,
  talk: `Que pensez-vous des devoirs au primaire ?|O que acha das tarefas no ensino fundamental?
Ils sont utiles à petite dose, mais ils peuvent creuser les inégalités.|São úteis em pequena dose, mas podem aumentar as desigualdades.
Pour quelle raison ?|Por que motivo?
Tous les parents n'ont pas le temps ni les moyens d'aider.|Nem todos os pais têm tempo ou condições de ajudar.`,
  read: { text: "Supprimer le redoublement ne fait pas l'unanimité. Plusieurs enseignants observent que recommencer une année décourage souvent l'élève. D'autres craignent qu'un passage automatique ne masque des lacunes. Un soutien ciblé, offert dès les premières difficultés, apparaît comme une voie prometteuse.", q: 'Que caminho o texto considera promissor?', o: ['Apoio dirigido desde cedo', 'Repetir sempre o ano', 'Aprovação automática'] },
  listen: { text: "L'école offrira une aide aux devoirs les mardis et jeudis après la classe. L'inscription est gratuite, mais les places sont limitées.", q: 'O que é dito sobre as vagas?', o: ['São limitadas', 'São pagas', 'São só para adultos'] },
  write: { task: 'O ensino à distância pode substituir a sala de aula? Dê sua posição.', model: "L'enseignement à distance offre une souplesse précieuse, surtout aux adultes qui travaillent. Cependant, il exige beaucoup d'autonomie et limite les échanges. Pour les enfants, la présence en classe demeure à mon avis irremplaçable. La formule hybride mériterait d'être envisagée pour les plus âgés." } },

{ id: 'b2-techno', title: 'Tecnologia e sociedade',
  gram: '"Plus... moins...", "d\'autant plus que". Perguntas retóricas ajudam a argumentar, com moderação.',
  rows: `l'intelligence artificielle|a inteligência artificial
les données personnelles|os dados pessoais
la vie privée|a privacidade
les réseaux sociaux|as redes sociais
la dépendance aux écrans|a dependência de telas
la fracture numérique|a exclusão digital
l'automatisation|a automação
des emplois menacés|empregos ameaçados
un outil à double tranchant|uma faca de dois gumes
le droit à la déconnexion|o direito de se desconectar
encadrer l'usage|regulamentar o uso
vérifier ses sources|checar as fontes
la cybersécurité|a segurança digital
rester vigilant|manter-se atento
d'autant plus que tout s'accélère|ainda mais porque tudo se acelera
Sommes-nous encore libres de choisir ?|Ainda somos livres para escolher?
La technologie n'est ni bonne ni mauvaise en soi|A tecnologia não é boa nem má em si
Tout dépend de l'usage qu'on en fait|Tudo depende do uso que se faz
se passer de son téléphone|ficar sem o celular
gagner en efficacité|ganhar eficiência`,
  talk: `L'intelligence artificielle vous inquiète-t-elle ?|A inteligência artificial preocupa você?
Elle me préoccupe surtout pour l'emploi et la vie privée.|Preocupa-me sobretudo pelo emprego e pela privacidade.
Ne crée-t-elle pas aussi de nouveaux métiers ?|Ela também não cria novas profissões?
Sans doute, encore faut-il former les gens à temps.|Sem dúvida, mas é preciso capacitar as pessoas a tempo.`,
  read: { text: "Le droit à la déconnexion vise à protéger le temps personnel des salariés. Recevoir des messages le soir entretient une tension difficile à mesurer. Certaines entreprises demandent désormais de différer les courriels non urgents. La règle n'a toutefois d'effet que si les gestionnaires la respectent eux-mêmes.", q: 'Do que depende a eficácia da regra?', o: ['De a chefia também cumpri-la', 'De multas altas', 'De proibir o e-mail'] },
  listen: { text: "Attention, un faux message circule au nom de notre banque. Ne cliquez sur aucun lien et communiquez avec nous au numéro inscrit au dos de votre carte.", q: 'Qual número usar?', o: ['O do verso do cartão', 'O que está na mensagem', 'O de um colega'] },
  write: { task: 'As redes sociais aproximam ou isolam as pessoas?', model: "Les réseaux sociaux rapprochent ceux qui sont éloignés, ce qui compte beaucoup pour les immigrants. Pourtant, ils peuvent donner l'illusion d'une relation sans véritable échange. Tout dépend de la place qu'on leur accorde. Rien ne remplace, selon moi, une rencontre en personne." } },

{ id: 'b2-medias', title: 'Mídia e desinformação',
  gram: 'Condicional jornalístico para informação não confirmada: "le suspect serait en fuite" = estaria.',
  rows: `la désinformation en ligne|a desinformação na internet
une rumeur|um boato
un reportage|uma reportagem
un éditorial|um editorial
la liberté de presse|a liberdade de imprensa
un titre accrocheur|um título chamativo
recouper l'information|cruzar informações
prendre pour argent comptant|aceitar como verdade sem checar
l'incendie aurait fait deux blessés|o incêndio teria deixado dois feridos
selon des sources non confirmées|segundo fontes não confirmadas
démentir une nouvelle|desmentir uma notícia
un parti pris|um viés assumido
l'esprit de synthèse|a capacidade de síntese
le grand public|o público em geral
un lectorat|um público leitor
faire la une|sair na primeira página
L'affaire a fait grand bruit|O caso teve grande repercussão
Méfiez-vous des images sorties de leur contexte|Cuidado com imagens fora de contexto
Qui a intérêt à diffuser cela ?|A quem interessa divulgar isso?
La prudence s'impose|A prudência se impõe`,
  talk: `Avez-vous lu que la ligne de métro serait fermée tout l'été ?|Você leu que a linha do metrô ficaria fechada o verão todo?
J'ai vu la rumeur, mais la société de transport l'a démentie.|Vi o boato, mas a empresa de transporte desmentiu.
Comment vérifiez-vous ce genre de chose ?|Como você checa esse tipo de coisa?
Je consulte la source officielle avant de partager quoi que ce soit.|Consulto a fonte oficial antes de compartilhar qualquer coisa.`,
  read: { text: "Une fausse nouvelle se propage souvent plus vite que sa correction. Elle joue sur la peur ou l'indignation, qui incitent à partager sans réfléchir. Avant de relayer un message, il est utile d'en chercher l'origine, de vérifier la date et de voir si d'autres médias rapportent les mêmes faits.", q: 'Por que boatos são compartilhados sem reflexão?', o: ['Porque apelam ao medo e à indignação', 'Porque são longos', 'Porque vêm da imprensa oficial'] },
  listen: { text: "Selon les premières informations, qui restent à confirmer, la panne aurait touché environ deux mille foyers dans le nord de la ville.", q: 'Como a informação é apresentada?', o: ['Ainda não confirmada', 'Oficial e definitiva', 'Desmentida'] },
  write: { task: 'Como as pessoas podem se proteger da desinformação?', model: "Il faut d'abord prendre l'habitude de vérifier l'origine d'une information. Ensuite, il convient de lire au-delà du titre et de comparer plusieurs sources. L'école a également un rôle à jouer. Enfin, lorsqu'un doute subsiste, mieux vaut ne rien partager." } },
];
