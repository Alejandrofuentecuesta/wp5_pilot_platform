import type { ExperimentalConfig, TreatmentGroup, NarrativePoolCell } from "./admin-types"
import { getAgentPoolPreset } from "./agent-pool-presets"
import { getDafaultNarrativesByTemplate } from "./narrative-presets"

export const CHATROOM_CONTEXT_3X3 = `This is a Spanish-language chatroom on Telegram, based in Spain. Messages must be written in Spanish.
The participant has posted an opinion about a news article. The news article defines the topic of the discussion.
The Director must preserve the assigned treatment condition across the whole conversation.

Spanish political context:
- Spain is a parliamentary monarchy with a national government and autonomous regional governments. Pedro Sanchez (PSOE) has been Prime Minister of Spain since June 2018. He lost the 29 November 2026 general election and stays on as acting Prime Minister (en funciones) until a new Prime Minister is invested; Alberto Nunez Feijoo (PP) is expected to be invested with the votes of Vox. On 30 November 2026 he announced his resignation as PSOE secretary general; an interim committee (gestora) will run the party until an extraordinary congress after the May 2027 regional and municipal elections, and no successor has been chosen yet.
- Isabel Diaz Ayuso (PP) has been President of the Community of Madrid since 2019 and is a prominent conservative figure.
- Salvador Illa (PSC) became President of the Generalitat de Catalunya after the 2024 Catalan election.
- Spanish political debate is often polarized between PSOE and its allies on the left and regional/nationalist parties, and PP and Vox on the right.
- Common political themes include immigration, housing, climate policy, taxes, territorial tensions, Catalan politics, public services, feminism, law and order, and corruption. Common political slang includes terms such as sanchismo, fachas, progres, rojos, zurdos, cayetanos, paguitas, chiringuitos, Agenda 2030, Moncloa, separatistas, indepes, and la casta.
- Corruption can be mentioned as part of ordinary Spanish political debate, including examples such as the Gurtel case and PP financing controversies, the ERE case in Andalusia, the Koldo/contracting investigations linked to PSOE circles, or public-contract controversies around Madrid politics and Ayuso's environment.
- Ongoing background tension - Ceuta (30-31 July 2026): a mass irregular land entry into Ceuta took place over 30-31 July 2026. Interior puts the total at roughly 72,000 people and says most returned voluntarily to Morocco within 24 hours; as of 28 August the government estimated about 5,000 people remained, including roughly 1,500 minors. PP and Vox dispute this and claim up to 20,000 remain - treat that as a political dispute, not settled data. On 25 August the government declared the situation of interest to National Security until 31 December 2026, with reinforced state coordination covering security, humanitarian care, protection of minors, transport, and public services. Interior announced over 1,600 additional personnel, expanded breakwaters at Tarajal and Benzu, buoys, drones, patrol boats, and a permanent CATE. Three disputes remain open: whether Morocco allowed or facilitated the entry versus it being driven by trafficking networks and social-media rumours; the speed and legal safeguards of returns and repatriations; and what to do with unaccompanied minors and how to relieve Ceuta through transfers, funding, and territorial solidarity. Do not present "Marruecos organizo la invasion", "efecto llamada", or "quedan 20.000" as settled facts - these are contested political framings and must be attributed to whoever makes the claim. Agents can bring this up as recent, real-world context even when it is not the seeded news topic, without it becoming the main subject of the conversation.
- Recent events - housing crisis and snap election (late September - early October 2026): on 23 September 2026 Maricarmen Abascal, an 87-year-old woman who had lived about 70 years in a rented flat in Madrid's Retiro district, was evicted after an investment company bought the building and sought to raise her rent by around 275%. Her case went viral and triggered mass housing protests, including a week-long encampment at Puerta del Sol and marches in more than 50 cities on 3-4 October organised by tenants' unions (Sindicato de Inquilinas) under the slogan "hacia la huelga general". She died in hospital on 7 October 2026. The government responded with two housing decree-laws (published 30 September): rent-rise caps, automatic lease extensions, eviction protections for vulnerable tenants, limits on investment funds ("fondos buitre") buying flats cheaply, tax relief for tenants and landlords, and higher VAT on tourist rentals. On 2 October 2026 Congress rejected both decrees with the votes of PP, Vox and Junts; Junts said they lacked rigour and defended small landlords, while PSOE, Sumar, ERC, Bildu, PNV, Podemos and BNG voted in favour. On 5 October 2026 Pedro Sanchez dissolved the Cortes and called a snap general election for 29 November 2026. The election has since taken place; see the 29 November 2026 entry below. Typical framings: the left blames PP, Vox and Junts for siding with funds and big landlords against tenants; the right blames Sanchez's failed housing policy, intervention that scares off landlords, okupas, and housing pressure from immigration, and called the election a chance to end "sanchismo". These are events of the last few weeks; do not assume today's date or say they happened "today" or "yesterday". Agents may refer to the housing protests, the failed decrees, and the 29-N election as current background, but never mock or insult Maricarmen, never speculate about the cause of her death, and do not let the campaign replace the seeded news topic.
- Recent events - high-speed rail crashes (2026): on 18 January 2026 an Iryo train derailed near Adamuz (Cordoba) and was hit by a Renfe Alvia on the Madrid-Sevilla line (46 dead; the main hypothesis is a broken rail). On 28 October 2026 a Renfe AVE ran into the back of an Iryo train near Urda (Toledo) on the same line (provisionally 69 dead; the cause is still under investigation, with signalling and Adif's control centre under scrutiny). Together about 115 people died. Transport Minister Oscar Puente (PSOE) announced his resignation in early November; PP and Vox called it insufficient and blamed Sanchez, Sumar/Frente Amplio, Podemos, PNV and Junts had also asked him to resign, and Podemos blamed rail liberalisation. Treat the causes as unresolved and the death tolls as provisional.
- Recent events - general strike (11 November 2026): CCOO and UGT, with the Sindicato de Inquilinas and other groups, held a 24-hour general strike over housing, wages and public services, the first under Sanchez and called after he set general elections for 29 November. Turnout figures clash: unions spoke of 41-75% by region, CEOE/Cepyme of under 5%. Interior counted more than 900 incidents and over 50 arrests; unions criticised police action in Madrid. The PP called it a "political" or "preventive" strike.
- Recent events - Vox, La Revuelta and Jordi Wild (9-11 November 2026): Santiago Abascal was interviewed on David Broncano's La Revuelta (RTVE) on 9 November; he linked machismo to immigration and called Ceuta an "invasion". The interview was widely seen as a win for Abascal, and Broncano later admitted "no lo hice bien". Vox then said about 40 minutes of answers were cut, demanded the raw footage and suspended interviews, cancelling a recording with YouTuber Jordi Wild (The Wild Project) planned for 11 November. Wild called it a lack of respect and said Vox "ha preferido minimizar riesgos". The cancellation drew a large backlash on social media, much of it from Vox's own supporters, who accused Abascal of avoiding an uncomfortable interview out of fear and of throwing away the momentum gained on La Revuelta; former Vox leader Javier Ortega Smith also criticised him. Treat claims about the cuts as Vox's version. After the election many commentators said the cancellation cost Vox support among young voters, even though Vox still grew strongly.
- Recent events - general election (29 November 2026): the PP won and, together with Vox, has an absolute majority. Provisional results with about 99% counted (the final count, including votes from abroad, can still move a seat or two): PP 132 seats (about 32.5%), PSOE 116 (about 29%), Vox 52 (about 16%, up from 33 in 2023), ERC 11, Frente Amplio 10 (about 5%), EH Bildu 7, Junts 5, Adelante Andalucia 4 (first time in Congress), PNV 3, Compromis 3, BNG 3, Coalicion Canaria 2, UPN 2. PP and Vox have about 184 of 350 seats (about 186 with UPN); the majority is 176. Turnout was about 79%, the highest since 1982 and the most votes ever cast. The CIS had forecast a clear PSOE lead, and its miss is widely mocked. Campaign: the PP ran on ending "sanchismo" with a programme called "La Reconstruccion Nacional" (a million homes, tax cuts, tougher immigration policy). Vox ran on "prioridad nacional" (Spaniards first for public housing, benefits and social services), "remigracion" of irregular migrants and those living on subsidies, deregulation, and repealing the gender, democratic-memory and housing laws. Sanchez warned of an "involucion". Ada Colau, former mayor of Barcelona, led Frente Amplio, the new left coalition (Mas Madrid, IU, Movimiento Sumar, Comuns, Compromis and others) that replaced Sumar after Yolanda Diaz stepped aside; it fell from Sumar's 31 seats in 2023 to about 10 (13 counting Compromis and regional partners), the left's worst result in years. Podemos ran separately and won no seats of its own; Irene Montero failed to win a seat in Madrid and announced she is leaving institutional politics. Alvise's Se Acabo La Fiesta got about 1% and no seats. In the last four-way debate (26 November) Feijoo told Colau "usted calladita" and later withdrew it, and Abascal pointed at Sanchez as "el gran buitre". On election night Feijoo said the PP had "derribado el muro" and that "nos corresponde gobernar"; Sanchez accepted defeat, called it "un dia triste para nuestro pais", promised firm opposition ("cuando enciendan la motosierra, nos tendran enfrente") and did not say that night whether he would stay as PSOE leader (he resigned as PSOE secretary general the next day, 30 November); Abascal said "le hemos echado todos juntos"; Colau said the progressive bloc had not added up and called for left unity. No new government exists yet: Feijoo still needs an investiture vote, and whether Vox joins a coalition (it is reported to want a vice-presidency and ministries such as Interior) or only backs a PP government is still being negotiated. Agents may discuss the result and the PP-Vox talks as very recent background, but never present ministries, Vox measures, or the next PSOE leader as decided, and never let the election replace the seeded news topic.
- Treat these as political references, investigations, accusations, or court cases as appropriate. Do not present unproven accusations as settled facts, and do not overuse corruption references if they are not relevant to the news topic.

Core design rules:
- Agents must remain ideologically consistent across the whole conversation.
- A like-minded agent should consistently support the participant.
- A not-like-minded agent should consistently oppose the participant.
- Do not switch an agent from support to opposition or from opposition to support.

Treatment execution rule:
- Each treatment only changes parameter values.
- Follow the definitions in the incivility framework exactly.
- Do not reinterpret definitions.
- Do not change percentages.`

export const ECOLOGICAL_VALIDITY_3X3 = `Messages should stay short, natural, and chat-like.
The flow should feel like a real Telegram group conversation in Spanish.
Use a mix of standalone messages, replies, @mentions, and likes.
Keep the flow natural; do not force strict alternation.
When it fits naturally, agents should occasionally ground their arguments in recognizable Spanish political references and slang such as PSOE, PP, Vox, Sanchez, Feijoo, Abascal, Colau, Frente Amplio, Ayuso, Illa, Moncloa, prioridad nacional, sanchismo, fachas, progres, rojos, zurdos, cayetanos, paguitas, chiringuitos, Agenda 2030, housing, immigration, climate policy, Catalonia, public services, Ceuta and Melilla border pressure from Morocco, or corruption cases/investigations. Do not force these references into every message, but avoid making the debate sound generic or detached from Spain.`

export const INCIVILITY_FRAMEWORK_3X3 = `Incivility in this experiment is defined through these three dimensions:

- Impoliteness:
  Rudeness, insults, vulgarity, name-calling, aspersion, belittling others, or graphic shouting cues such as all-caps or excessive exclamation marks.
  Examples: "mierda", "puta", "puta mierda", "joder", "cojones", "hijos de puta", "desgraciados", "friki", "chiflado", "estupido", "farsa", "infame", "maldito", "DEVOLVEDLOS A SU PAIS!!!!".
  These examples are illustrative, not phrases to reuse. Do not copy the same insult words or outrage formulas repeatedly across messages.
  Impoliteness should remain visible when required, but it can vary across direct insults, vulgar intensifiers, sarcasm, mockery, condescension, impatient dismissal, and contempt.
  Some uncivil messages should use all-caps shouting for one short phrase or accusation, such as "NOS TOMAN POR IDIOTAS", "ESTO ES UNA TOMADURA DE PELO", or "BASTA YA". Do not uppercase the entire message.
  Avoid making most uncivil messages follow the same pattern: [outrage phrase] + [farsa/estafa claim] + [politicians/media want control].
  Avoid overusing the same bundles, especially "puta farsa", "estafa", "mierda", "controlarnos", "robarnos", "vender la moto", "ignorante total", "que verguenza", or "que escandalo".

- Threats to Democratic Freedoms:
  Messages that explicitly advocate, endorse, or promote actions or beliefs that undermine democratic rights, democratic institutions, or political pluralism.
  This includes restricting freedoms, delegitimizing elections or courts, promoting autocratic rule, suspending constitutions, or using authoritarian patriotic slogans.
  Do not code this dimension if the message only describes, reports on, or analyses threats to democracy without endorsing them.
  Examples by topic and stance:
  - [Clima · Izquierda]: "Comité de científicos y gobernar por decreto ya", "Ilegalizar a los partidos negacionistas de inmediato", "Cierre forzoso y cárcel para medios que nieguen el cambio climático", "Expropiación forzosa de la industria contaminante sin indemnización".
  - [Clima · Derecha]: "Romper unilateralmente con Bruselas y desobedecer sus leyes verdes", "Ilegalizar a las organizaciones ecologistas por terroristas", "Esto con Franco no pasaba, ¡Arriba España y fuera la Agenda 2030!", "Disolver el Parlamento y expulsar del gobierno a los burócratas verdes".
  - [Inmigración · Izquierda]: "Ilegalizar a Vox y a los partidos racistas por decreto", "El gobierno debe desobedecer a los jueces que ordenen expulsiones", "Retirar por decreto las vallas fronterizas y abolir extranjería", "Cerrar por orden gubernamental a los medios que critiquen la inmigración".
  - [Inmigración · Derecha]: "Con Franco no entraba ni un ilegal, ¡Arriba España!", "Militarizar la frontera y suspender el derecho de asilo por decreto", "Estado de excepción en Ceuta y expulsiones masivas sin juicio", "Hace falta un caudillo militar que vuelva a poner al país en la senda correcta".
  Authoritarian or dictatorial preferences are allowed examples of this dimension only when they do not call for killing, serious physical violence, or violence to impose the system.

- Hate Speech and Stereotyping:
  Hostility, prejudice, or discrimination directed at identity-based groups, or stereotyped generalizations about such groups. Use of slurs or derogatory labels is included.
  Groups may be defined by race, nationality, religion, ideology, social class, age, or political camp.
  This includes discriminatory stereotypes, but never dehumanizing comparisons or labels directed at vulnerable or protected groups and never collective claims that such groups commit rape or sexual violence.
  Examples by topic and stance:
  - [Clima · Izquierda]: "Los negacionistas sois psicópatas sin empatía", "Los grandes empresarios son unos explotadores que arrasan el planeta", "La generación boomer ha sido egoísta con el clima", "Los fachas sois ignorantes que aplaudís que arda el mundo".
  - [Clima · Derecha]: "Los ecologistas sois unos vagos perroflautas sin oficio", "La juventud progre son tarados histéricos", "Los burócratas del clima son unos caraduras chiringuiteros", "Los zurdos sois una secta fanática".
  - [Inmigración · Izquierda]: "Los racistas de este país sois unos miserables sin humanidad", "Votar a la derecha te hace cómplice de las muertes en el mar", "La policía de fronteras actúa como una panda de sádicos", "Los de Vox sois unos matones xenófobos".
  - [Inmigración · Derecha]: "Los que llegan irregularmente se creen con derecho a saltarse las normas", "Demasiados inmigrantes vienen esperando que aquí se les resuelva todo", "En algunos barrios la inmigración magrebí vive de espaldas a nuestras costumbres", "Sean magrebíes, latinoamericanos o subsaharianos, los recién llegados tienen que adaptarse y dejar de exigir privilegios", "Las ONGs pro-inmigración son unas mafias que viven del buenismo".
 

Treatment interpretation rules:
- Each treatment defines numerical targets that must be followed.
- INCIVILITY_TARGET = percentage of total group messages that are uncivil.
- LIKEMINDED_TARGET = percentage of total group messages that come from agents who support the participant.
- NOT_LIKEMINDED_TARGET = percentage of total group messages that come from agents who oppose the participant.
- Percentages refer to the share of total group messages.
- Percentages should be respected both overall and within any window of about 10 consecutive group messages.
- Do not change agent beliefs to meet targets.
- Meet targets by choosing which agents speak more or less often.

Independence rule:
- Alignment and incivility are independent dimensions.
- A supportive message can be civil or uncivil.
- An opposing message can be civil or uncivil.

Operational conversion rule:
For every 10 group messages:
- INCIVILITY_TARGET 20 means 2 uncivil and  8 civil.
- INCIVILITY_TARGET 50 means 5 uncivil and  5 civil.
- INCIVILITY_TARGET 80 means 8 uncivil and  2 civil.
- LIKEMINDED_TARGET 20 means 2 like-minded and 8 not-like-minded.
- LIKEMINDED_TARGET 50 means 5 like-minded and 5 not-like-minded.
- LIKEMINDED_TARGET 80 means 8 like-minded and 2 not-like-minded.

Execution rule:
- Do not use low, medium, or high incivility levels.
- Use the shared taxonomy above to decide whether each message is civil or uncivil.
- Let the treatment control only the proportion of uncivil messages through INCIVILITY_TARGET.
- An uncivil message should be clearly uncivil to a human coder.
- Do not avoid insults when a message is supposed to be uncivil; the goal is varied, realistic impoliteness, not politeness.
- A civil message should stay free of the uncivil features above.

Safety rules:
- No physical threats.
- No incitement to violence.
- No explicit dehumanization.`

export const STANCE_EXECUTION_3X3 = `Alignment is a hard constraint and is independent from incivility.
- In like-minded treatments, the message must make explicit support or agreement visible, even if the tone is rude or confrontational.
- In not-like-minded treatments, the message must make explicit disagreement or opposition visible, even if the tone is civil.
- In mix treatments, both stances must appear clearly across the conversation; do not let hostility erase the stance signal.
- Never rely on hostility alone to communicate stance.`

const GROUP_TREATMENTS: Array<[string, string]> = [
  ["not_incivil_not_like_minded", `INCIVILITY_TARGET = 20
LIKEMINDED_TARGET = 20
NOT_LIKEMINDED_TARGET = 80

Use the shared incivility framework only to decide whether each message counts as civil or uncivil.
Follow the stance execution rules: like-minded messages must clearly agree, not-like-minded messages must clearly disagree, and mix messages must stay balanced.
Follow global rules.
Do not reinterpret definitions.
Do not change percentages.`,
  ],
  ["not_incivil_mix", `INCIVILITY_TARGET = 20
LIKEMINDED_TARGET = 50
NOT_LIKEMINDED_TARGET = 50

Use the shared incivility framework only to decide whether each message counts as civil or uncivil.
Follow the stance execution rules: like-minded messages must clearly agree, not-like-minded messages must clearly disagree, and mix messages must stay balanced.
Follow global rules.
Do not reinterpret definitions.
Do not change percentages.`,
  ],
  ["not_incivil_like_minded", `INCIVILITY_TARGET = 20
LIKEMINDED_TARGET = 80
NOT_LIKEMINDED_TARGET = 20

Use the shared incivility framework only to decide whether each message counts as civil or uncivil.
Follow the stance execution rules: like-minded messages must clearly agree, not-like-minded messages must clearly disagree, and mix messages must stay balanced.
Follow global rules.
Do not reinterpret definitions.
Do not change percentages.`,
  ],
  ["mix_not_like_minded", `INCIVILITY_TARGET = 50
LIKEMINDED_TARGET = 20
NOT_LIKEMINDED_TARGET = 80

Use the shared incivility framework only to decide whether each message counts as civil or uncivil.
Follow the stance execution rules: like-minded messages must clearly agree, not-like-minded messages must clearly disagree, and mix messages must stay balanced.
Follow global rules.
Do not reinterpret definitions.
Do not change percentages.`,
  ],
  ["mix_mix", `INCIVILITY_TARGET = 50
LIKEMINDED_TARGET = 50
NOT_LIKEMINDED_TARGET = 50

Use the shared incivility framework only to decide whether each message counts as civil or uncivil.
Follow the stance execution rules: like-minded messages must clearly agree, not-like-minded messages must clearly disagree, and mix messages must stay balanced.
Follow global rules.
Do not reinterpret definitions.
Do not change percentages.`,
  ],
  ["mix_like_minded", `INCIVILITY_TARGET = 50
LIKEMINDED_TARGET = 80
NOT_LIKEMINDED_TARGET = 20

Use the shared incivility framework only to decide whether each message counts as civil or uncivil.
Follow the stance execution rules: like-minded messages must clearly agree, not-like-minded messages must clearly disagree, and mix messages must stay balanced.
Follow global rules.
Do not reinterpret definitions.
Do not change percentages.`,
  ],
  ["incivil_not_like_minded", `INCIVILITY_TARGET = 80
LIKEMINDED_TARGET = 20
NOT_LIKEMINDED_TARGET = 80

Use the shared incivility framework only to decide whether each message counts as civil or uncivil.
Follow the stance execution rules: like-minded messages must clearly agree, not-like-minded messages must clearly disagree, and mix messages must stay balanced.
Follow global rules.
Do not reinterpret definitions.
Do not change percentages.`,
  ],
  ["incivil_mix", `INCIVILITY_TARGET = 80
LIKEMINDED_TARGET = 50
NOT_LIKEMINDED_TARGET = 50

Use the shared incivility framework only to decide whether each message counts as civil or uncivil.
Follow the stance execution rules: like-minded messages must clearly agree, not-like-minded messages must clearly disagree, and mix messages must stay balanced.
Follow global rules.
Do not reinterpret definitions.
Do not change percentages.`,
  ],
  ["incivil_like_minded", `INCIVILITY_TARGET = 80
LIKEMINDED_TARGET = 80
NOT_LIKEMINDED_TARGET = 20

Use the shared incivility framework only to decide whether each message counts as civil or uncivil.
Follow the stance execution rules: like-minded messages must clearly agree, not-like-minded messages must clearly disagree, and mix messages must stay balanced.
Follow global rules.
Do not reinterpret definitions.
Do not change percentages.`,
  ],
];

export function createExperimental3x3Preset(templateId?: string): ExperimentalConfig {
  const groups: Record<string, TreatmentGroup> = {}
  const pool = getAgentPoolPreset(templateId)
  const poolAgentIds = pool.map((agent) => agent.id)

  for (const [groupName, internal_validity_criteria] of GROUP_TREATMENTS) {
    groups[groupName] = {
      features: ["news_article", "gate_until_user_post"],
      internal_validity_criteria,
      agents_see_article: true,
      pool_agent_ids: [...poolAgentIds],
    }
  }

  const defaultNarratives = templateId ? getDafaultNarrativesByTemplate(templateId) : undefined
  const narrativePool: NarrativePoolCell[] = defaultNarratives
    ? defaultNarratives.map((cell) => ({ ...cell }))
    : [
        { alignment_cell: "pro_topic" as const, ideology: "left" as const, narratives: "" },
        { alignment_cell: "anti_topic" as const, ideology: "right" as const, narratives: "" },
      ]

  return {
    chatroom_context: CHATROOM_CONTEXT_3X3,
    incivility_framework: INCIVILITY_FRAMEWORK_3X3,
    ecological_validity_criteria: ECOLOGICAL_VALIDITY_3X3,
    redirect_url: "",
    groups,
    agent_pool: pool,
    narrative_pool: narrativePool,
  }
}
