import { VstepMockExam } from "@/types/vstep";

export const MOCK_EXAM_01: VstepMockExam = {
  id: "vstep-mock-01",
  title: "VSTEP Official Practice Test 01",
  subtitle: "Vietnamese Standardized Test of English Proficiency (Levels 3–5: B1–C1)",
  levelRange: "B1 – C1",
  listening: [
    {
      partNumber: 1,
      title: "Part 1: Short Announcements & Instructions",
      instructions:
        "You will hear eight short announcements or instructions. There is one question for each announcement. For each question, choose the right answer A, B, C, or D. You will hear the recording ONLY ONCE.",
      durationSec: 163,
      audioUrl: "/audio/listening-part-1.mp3",
      fullTranscript: `Part One. Announcements and Instructions.
Item one. Attention all passengers waiting for Express Train four-zero-seven to Da Nang. Due to track maintenance near Hue Station, departure has been moved from Platform three to Platform six, and boarding will begin twenty minutes later at ten forty-five. Please keep your electronic ticket ready for inspection.
Item two. Good morning, library visitors. The third-floor Quiet Study Zone will close temporarily today from two p.m. to four p.m. for lighting upgrades. Students needing silent seating may use Seminar Rooms B and C on the ground floor without prior booking.
Item three. Welcome to the Greenfield Community Health Clinic. Before seeing a physician, first-time patients should complete the digital intake form at the kiosk beside the pharmacy counter. Returning patients may proceed directly to Window two with their clinic card.
Item four. Calling all volunteers for Saturday's Botanical Garden clean-up. Because heavy rain is forecast overnight, the gathering point has changed from the North Lawn to the covered Visitor Pavilion. Gardening gloves and reusable bottles will be provided on arrival.
Item five. Attention university staff and postgraduate researchers. Nominations for the Annual Teaching Innovation Grant close this Friday at five p.m. sharp. Applicants must upload both a two-page project proposal and a department chair endorsement letter to the research portal.
Item six. Thank you for shopping at Horizon Electronics. Customers who purchased the AirPure Smart Fan between March first and March fifteenth are advised to bring the power adapter to any service desk for a complimentary safety check and replacement.
Item seven. Listeners, remember that Main Street Bridge will operate with a single westbound lane throughout Sunday morning for the annual Charity Half-Marathon. Motorists heading toward the airport should take the Riverside Bypass to avoid delays of up to thirty minutes.
Item eight. Hello, this is a reminder from the Language Center reception. Speaking mock interviews scheduled for Room two-oh-four have been relocated to Room three-twelve on the third floor. Please arrive ten minutes early to verify your microphone settings.`,
      questions: [
        {
          id: 1,
          part: 1,
          questionText:
            "What change is announced for passengers taking Express Train 407?",
          options: {
            A: "The train has been cancelled because of weather.",
            B: "Both the departure platform and boarding time have changed.",
            C: "Paper tickets must be exchanged at Hue Station.",
            D: "Boarding has moved earlier to 10:25.",
          },
          correctAnswer: "B",
          explanation:
            "The announcement states departure moved from Platform 3 to Platform 6 and boarding will begin twenty minutes later at 10:45.",
          transcriptQuote:
            "departure has been moved from Platform three to Platform six, and boarding will begin twenty minutes later at ten forty-five.",
        },
        {
          id: 2,
          part: 1,
          questionText:
            "Where can students find silent study space between 2:00 p.m. and 4:00 p.m.?",
          options: {
            A: "On the third-floor Quiet Study Zone",
            B: "In the main computer laboratory",
            C: "In Seminar Rooms B and C on the ground floor",
            D: "In the outdoor courtyard reading area",
          },
          correctAnswer: "C",
          explanation:
            "Students needing silent seating during the lighting upgrade may use Seminar Rooms B and C on the ground floor without booking.",
          transcriptQuote:
            "Students needing silent seating may use Seminar Rooms B and C on the ground floor without prior booking.",
        },
        {
          id: 3,
          part: 1,
          questionText:
            "What should returning patients do upon arriving at the clinic?",
          options: {
            A: "Fill out a digital form at the pharmacy kiosk",
            B: "Wait outside until their name is called",
            C: "Go straight to Window 2 with their clinic card",
            D: "Register online before entering the building",
          },
          correctAnswer: "C",
          explanation:
            "First-time patients use the kiosk, whereas returning patients proceed directly to Window two with their clinic card.",
          transcriptQuote:
            "Returning patients may proceed directly to Window two with their clinic card.",
        },
        {
          id: 4,
          part: 1,
          questionText:
            "Why has the volunteer meeting point been moved to the Visitor Pavilion?",
          options: {
            A: "The North Lawn is reserved for a private wedding.",
            B: "Heavy rain is expected overnight.",
            C: "Gardening tools are stored inside the Pavilion.",
            D: "More volunteers signed up than anticipated.",
          },
          correctAnswer: "B",
          explanation:
            "The speaker explains that because heavy rain is forecast overnight, the gathering point changed to the covered Visitor Pavilion.",
          transcriptQuote:
            "Because heavy rain is forecast overnight, the gathering point has changed from the North Lawn to the covered Visitor Pavilion.",
        },
        {
          id: 5,
          part: 1,
          questionText:
            "What is required alongside the two-page proposal for the Teaching Innovation Grant?",
          options: {
            A: "A budget spreadsheet from the finance office",
            B: "A student feedback summary from last semester",
            C: "An endorsement letter from a department chair",
            D: "A recorded ten-minute teaching demonstration",
          },
          correctAnswer: "C",
          explanation:
            "Applicants must upload both a two-page project proposal and a department chair endorsement letter.",
          transcriptQuote:
            "Applicants must upload both a two-page project proposal and a department chair endorsement letter to the research portal.",
        },
        {
          id: 6,
          part: 1,
          questionText:
            "Who needs to visit the Horizon Electronics service desk?",
          options: {
            A: "Anyone whose smart fan warranty expires this month",
            B: "Customers who bought the AirPure Smart Fan in early March",
            C: "Shoppers wishing to upgrade to a newer fan model",
            D: "Customers requesting a full cash refund",
          },
          correctAnswer: "B",
          explanation:
            "Customers who purchased the AirPure Smart Fan between March 1 and March 15 should bring the power adapter for a free safety check and replacement.",
          transcriptQuote:
            "Customers who purchased the AirPure Smart Fan between March first and March fifteenth are advised to bring the power adapter to any service desk",
        },
        {
          id: 7,
          part: 1,
          questionText:
            "What route is recommended for drivers going to the airport on Sunday morning?",
          options: {
            A: "Main Street Bridge",
            B: "The Central Expressway",
            C: "The Riverside Bypass",
            D: "Harbor Tunnel Road",
          },
          correctAnswer: "C",
          explanation:
            "Because Main Street Bridge has only one westbound lane during the half-marathon, airport motorists should take the Riverside Bypass.",
          transcriptQuote:
            "Motorists heading toward the airport should take the Riverside Bypass to avoid delays of up to thirty minutes.",
        },
        {
          id: 8,
          part: 1,
          questionText:
            "What are candidates taking speaking mock interviews asked to do?",
          options: {
            A: "Go to Room 312 ten minutes before their slot",
            B: "Bring their own external headset to Room 204",
            C: "Reschedule their session at the reception desk",
            D: "Submit their candidate ID after the interview",
          },
          correctAnswer: "A",
          explanation:
            "Interviews moved to Room 312 on the third floor and candidates should arrive ten minutes early to verify microphone settings.",
          transcriptQuote:
            "relocated to Room three-twelve on the third floor. Please arrive ten minutes early to verify your microphone settings.",
        },
      ],
    },
    {
      partNumber: 2,
      title: "Part 2: Longer Conversations",
      instructions:
        "You will hear two conversations. After each conversation, answer four questions by choosing A, B, C, or D. You will hear the recording ONLY ONCE.",
      durationSec: 176,
      audioUrl: "/audio/listening-part-2.mp3",
      fullTranscript: `Part Two. Conversations.
Conversation One. Questions nine through twelve.
Woman: Hi Minh, did you see the email from the Student Career Office about the Regional Sustainability Hackathon next month?
Man: Yes, Lan, I read it this morning. It sounds exciting, especially the track on urban food waste reduction. Are you thinking of forming a team?
Woman: Definitely. My roommate from Environmental Engineering wants to join, and she suggested we recruit someone strong in data visualization. That made me think of you right away.
Man: I'd love to help with the data dashboard, though I'm slightly worried about time. My midterm exams finish on the fourteenth, and the hackathon kicks off on the sixteenth.
Woman: Actually, the submission portal doesn't require working code until the Sunday afternoon of the eighteenth. Plus, the briefing workshop on Friday evening is optional if you review the slide deck beforehand.
Man: That takes a lot of pressure off. Should we meet at the campus cafe tomorrow afternoon to sketch out our problem statement?
Woman: Tomorrow I have a lab until four, so how about Thursday at ten in the Innovation Hub? We can reserve one of the whiteboard booths.
Man: Thursday at ten works perfectly. I'll gather recent municipal recycling datasets before we meet.

Conversation Two. Questions thirteen through sixteen.
Host: Welcome back to City Pulse Podcast. Today we are speaking with Dr. Hannah Patel, director of the Urban Canopy Initiative. Dr. Patel, many residents assume planting trees along busy streets is purely decorative. What does your research show?
Guest: Thank you for having me. In fact, street trees serve as vital thermal infrastructure. Our sensor network across twelve neighborhoods revealed that mature tree-lined avenues were up to four degrees Celsius cooler at midday than treeless asphalt streets nearby.
Host: Four degrees is remarkable. Why doesn't the city simply plant fast-growing trees everywhere immediately?
Guest: The main bottleneck isn't sapling cost—it is underground utility congestion and compacted soil. Gas pipes, fiber-optic cables, and water mains leave very narrow root zones. Without structural soil cells that allow roots to spread beneath sidewalks, young trees often fail within five years.
Host: How can ordinary citizens support the initiative?
Guest: Apart from joining our weekend watering brigades during dry spells, residents can adopt a street tree pit through our mobile map and report damaged tree guards early. Community stewardship cuts sapling mortality nearly in half.`,
      questions: [
        {
          id: 9,
          part: 2,
          questionText:
            "Why did Lan specifically invite Minh to join her hackathon team?",
          options: {
            A: "He already completed a project on urban food waste.",
            B: "He has strong skills in data visualization.",
            C: "He is in the Environmental Engineering department.",
            D: "He previously won the Regional Sustainability Hackathon.",
          },
          correctAnswer: "B",
          explanation:
            "Lan says her roommate suggested recruiting someone strong in data visualization, which made her think of Minh.",
          transcriptQuote:
            "she suggested we recruit someone strong in data visualization. That made me think of you right away.",
        },
        {
          id: 10,
          part: 2,
          questionText: "What initially made Minh hesitant to participate?",
          options: {
            A: "Lack of familiarity with sustainability topics",
            B: "A scheduling conflict with his midterm exams",
            C: "Difficulty booking a booth in the Innovation Hub",
            D: "Strict attendance rules for Friday's workshop",
          },
          correctAnswer: "B",
          explanation:
            "Minh says his midterms finish on the 14th and the hackathon starts on the 16th, making him worried about time.",
          transcriptQuote:
            "I'm slightly worried about time. My midterm exams finish on the fourteenth, and the hackathon kicks off on the sixteenth.",
        },
        {
          id: 11,
          part: 2,
          questionText:
            "What reassures Minh about joining the hackathon?",
          options: {
            A: "Working code is not due until Sunday afternoon, and Friday's briefing is optional.",
            B: "The Career Office extended the registration deadline by one week.",
            C: "Teams are allowed to reuse existing open-source dashboards.",
            D: "Environmental Engineering students will handle all coding tasks.",
          },
          correctAnswer: "A",
          explanation:
            "Lan explains working code isn't required until Sunday afternoon the 18th and the Friday briefing workshop is optional.",
          transcriptQuote:
            "the submission portal doesn't require working code until the Sunday afternoon of the eighteenth. Plus, the briefing workshop on Friday evening is optional",
        },
        {
          id: 12,
          part: 2,
          questionText: "When and where do Lan and Minh agree to meet?",
          options: {
            A: "Tomorrow afternoon at the campus cafe",
            B: "Tomorrow at 4:00 p.m. outside the science lab",
            C: "Thursday at 10:00 a.m. in the Innovation Hub",
            D: "Friday evening after reviewing the slide deck",
          },
          correctAnswer: "C",
          explanation:
            "Lan suggests Thursday at 10 in the Innovation Hub, and Minh agrees and plans to bring datasets.",
          transcriptQuote:
            "how about Thursday at ten in the Innovation Hub? We can reserve one of the whiteboard booths.",
        },
        {
          id: 13,
          part: 2,
          questionText:
            "What did Dr. Patel's neighborhood sensor network demonstrate?",
          options: {
            A: "Asphalt streets absorb less heat than brick pavements.",
            B: "Tree-lined avenues were up to 4°C cooler at midday.",
            C: "Twelve neighborhoods lack any public green parks.",
            D: "Air pollution rises significantly during dry seasons.",
          },
          correctAnswer: "B",
          explanation:
            "Dr. Patel reports mature tree-lined avenues were up to 4 degrees Celsius cooler at midday than nearby treeless asphalt streets.",
          transcriptQuote:
            "mature tree-lined avenues were up to four degrees Celsius cooler at midday than treeless asphalt streets nearby.",
        },
        {
          id: 14,
          part: 2,
          questionText:
            "According to Dr. Patel, what is the biggest obstacle to planting street trees everywhere?",
          options: {
            A: "The high purchase price of young saplings",
            B: "Public complaints about falling leaves on cars",
            C: "Underground utility pipes and compacted soil",
            D: "Shortages of municipal landscaping staff",
          },
          correctAnswer: "C",
          explanation:
            "She clarifies the main bottleneck is underground utility congestion and compacted soil leaving narrow root zones.",
          transcriptQuote:
            "The main bottleneck isn't sapling cost—it is underground utility congestion and compacted soil.",
        },
        {
          id: 15,
          part: 2,
          questionText:
            "Why are structural soil cells installed beneath sidewalks?",
          options: {
            A: "To shield fiber-optic cables from heavy rain",
            B: "To let tree roots expand safely underground",
            C: "To prevent tree guards from rusting",
            D: "To drain stormwater into nearby rivers",
          },
          correctAnswer: "B",
          explanation:
            "Without structural soil cells that allow roots to spread beneath sidewalks, young trees often fail within five years.",
          transcriptQuote:
            "Without structural soil cells that allow roots to spread beneath sidewalks, young trees often fail within five years.",
        },
        {
          id: 16,
          part: 2,
          questionText:
            "What effect does community stewardship have on newly planted trees?",
          options: {
            A: "It doubles the speed at which saplings grow.",
            B: "It eliminates the need for city watering trucks.",
            C: "It reduces sapling mortality by nearly fifty percent.",
            D: "It lowers neighborhood electricity bills immediately.",
          },
          correctAnswer: "C",
          explanation:
            "Dr. Patel concludes that community stewardship cuts sapling mortality nearly in half.",
          transcriptQuote:
            "Community stewardship cuts sapling mortality nearly in half.",
        },
      ],
    },
    {
      partNumber: 3,
      title: "Part 3: Academic Talks & Lectures",
      instructions:
        "You will hear two academic talks. After each talk, answer four questions by choosing A, B, C, or D. You will hear the recording ONLY ONCE.",
      durationSec: 181,
      audioUrl: "/audio/listening-part-3.mp3",
      fullTranscript: `Part Three. Talks and Lectures.
Talk One. Questions seventeen through twenty.
Good afternoon, everyone. In today's cognitive psychology seminar, we're examining a phenomenon familiar to almost every university student: the spacing effect. First documented systematically by Hermann Ebbinghaus in the late nineteenth century, the spacing effect shows that we retain information far better when study sessions are distributed across days or weeks rather than crammed into one marathon evening.
Why does cramming feel effective in the short term while failing later? When you reread notes repeatedly in a single night, the material feels fluent and recognizable. Psychologists call this the illusion of competence. However, recognition is not the same as durable retrieval. Every time you let memory partially fade between spaced sessions and then force your brain to recall the concept—a process called retrieval practice—you strengthen the neural pathways linking cues to answers.
Recent classroom experiments illustrate this vividly. Two groups of biology undergraduates spent the exact same total of six hours reviewing cell metabolism. Group A studied six hours straight the night before a surprise quiz, whereas Group B studied one hour every three days over two weeks. On an immediate test, Group A scored nearly identically to Group B. Yet three weeks later, Group B outperformed Group A by more than thirty-five percent. The takeaway for exam preparation is clear: mild mental struggle during spaced recall builds lasting mastery.

Talk Two. Questions twenty-one through twenty-four.
Welcome to the Maritime Archaeology Lecture Series. Tonight we explore how underwater sound waves—specifically multibeam sonar—transformed deep-sea shipwreck preservation. Before the nineteen-eighties, locating wooden vessels beneath murky ocean sediments depended largely on chance discoveries by fishing trawlers or costly diver searches limited to shallow coastal waters.
Modern multibeam sonar mounts beneath a survey vessel and emits hundreds of acoustic pulses in a wide fan shape. By measuring the exact microsecond each echo returns and analyzing signal intensity, computers generate three-dimensional bathymetric maps accurate to within a few centimeters. Remarkably, dense timber hulls and ceramic amphorae reflect sound differently than surrounding silt, allowing researchers to spot buried cargo mounds without disturbing a single artifact.
This non-invasive mapping matters deeply for conservation. Raising waterlogged wood to the surface exposes it to rapid oxygen decay and shrinkage unless treated in chemical baths for years. By documenting wrecks in place—what archaeologists call in-situ preservation—museums can protect fragile maritime heritage while sharing high-resolution digital models with scholars worldwide.`,
      questions: [
        {
          id: 17,
          part: 3,
          questionText:
            "What does the lecturer mean by the 'illusion of competence'?",
          options: {
            A: "Students overestimate their grades after group study sessions.",
            B: "Repeatedly rereading notes makes material feel learned even when recall is weak.",
            C: "Memorizing definitions is harder in psychology than in biology.",
            D: "Short quizzes fail to measure true conceptual understanding.",
          },
          correctAnswer: "B",
          explanation:
            "The lecturer explains that rereading notes in one night makes material feel fluent and recognizable, creating an illusion of competence rather than durable retrieval.",
          transcriptQuote:
            "When you reread notes repeatedly in a single night, the material feels fluent and recognizable. Psychologists call this the illusion of competence.",
        },
        {
          id: 18,
          part: 3,
          questionText:
            "How does letting memory slightly fade between study sessions help learning?",
          options: {
            A: "It reduces exam anxiety before surprise quizzes.",
            B: "It forces effortful retrieval that strengthens neural pathways.",
            C: "It cuts total required study hours by half.",
            D: "It prevents interference from unrelated subjects.",
          },
          correctAnswer: "B",
          explanation:
            "Letting memory partially fade and forcing recall (retrieval practice) strengthens the neural pathways linking cues to answers.",
          transcriptQuote:
            "Every time you let memory partially fade between spaced sessions and then force your brain to recall the concept... you strengthen the neural pathways",
        },
        {
          id: 19,
          part: 3,
          questionText:
            "In the biology experiment, what happened three weeks after the initial test?",
          options: {
            A: "Group A maintained a slight lead over Group B.",
            B: "Both groups forgot almost all cell metabolism terms.",
            C: "Group B scored over 35% higher than Group A.",
            D: "Group B needed an extra six hours of review.",
          },
          correctAnswer: "C",
          explanation:
            "While immediate scores were nearly identical, three weeks later Group B outperformed Group A by more than 35 percent.",
          transcriptQuote:
            "Yet three weeks later, Group B outperformed Group A by more than thirty-five percent.",
        },
        {
          id: 20,
          part: 3,
          questionText:
            "What is the main conclusion of Talk One?",
          options: {
            A: "Hermann Ebbinghaus disproved early memory theories.",
            B: "Cramming is useless even for immediate tests.",
            C: "Spaced recall with mild mental effort produces lasting retention.",
            D: "Biology students benefit more from reading than quizzing.",
          },
          correctAnswer: "C",
          explanation:
            "The speaker concludes that mild mental struggle during spaced recall builds lasting mastery.",
          transcriptQuote:
            "mild mental struggle during spaced recall builds lasting mastery.",
        },
        {
          id: 21,
          part: 3,
          questionText:
            "How were deep-water shipwrecks typically discovered before the 1980s?",
          options: {
            A: "Through satellite thermal imaging",
            B: "Mostly by accident via fishing trawlers or limited shallow dives",
            C: "Using single-beam laser scanners from helicopters",
            D: "By following historical harbor tax ledgers",
          },
          correctAnswer: "B",
          explanation:
            "Before the 1980s, finding submerged vessels depended largely on chance discoveries by fishing trawlers or costly shallow diver searches.",
          transcriptQuote:
            "depended largely on chance discoveries by fishing trawlers or costly diver searches limited to shallow coastal waters.",
        },
        {
          id: 22,
          part: 3,
          questionText:
            "How does multibeam sonar identify artifacts buried in ocean silt?",
          options: {
            A: "It vacuums away top layers of mud electronically.",
            B: "Dense wood and ceramics reflect acoustic pulses differently than silt.",
            C: "Divers attach micro-transmitters directly onto cargo mounds.",
            D: "It measures salt concentration around decaying iron.",
          },
          correctAnswer: "B",
          explanation:
            "Dense timber hulls and ceramic amphorae reflect sound differently than surrounding silt, revealing buried mounds.",
          transcriptQuote:
            "dense timber hulls and ceramic amphorae reflect sound differently than surrounding silt, allowing researchers to spot buried cargo mounds",
        },
        {
          id: 23,
          part: 3,
          questionText:
            "What risk occurs when waterlogged wooden artifacts are brought to the surface?",
          options: {
            A: "They lose their magnetic orientation immediately.",
            B: "They suffer rapid oxygen decay and shrinkage without long chemical treatment.",
            C: "They become too heavy for museum display cases.",
            D: "They dissolve instantly upon contact with freshwater.",
          },
          correctAnswer: "B",
          explanation:
            "Raising waterlogged wood exposes it to rapid oxygen decay and shrinkage unless treated in chemical baths for years.",
          transcriptQuote:
            "Raising waterlogged wood to the surface exposes it to rapid oxygen decay and shrinkage unless treated in chemical baths for years.",
        },
        {
          id: 24,
          part: 3,
          questionText:
            "What does 'in-situ preservation' allow museums to do?",
          options: {
            A: "Auction duplicate amphorae to fund coastal surveys",
            B: "Protect wrecks undisturbed on the seabed while sharing 3D digital models",
            C: "Rebuild wooden hulls using modern fiberglass frames",
            D: "Ban all commercial shipping above historic sea lanes",
          },
          correctAnswer: "B",
          explanation:
            "In-situ preservation protects fragile maritime heritage in place while sharing high-resolution digital models worldwide.",
          transcriptQuote:
            "protect fragile maritime heritage while sharing high-resolution digital models with scholars worldwide.",
        },
      ],
    },
  ],
  reading: [
    {
      passageNumber: 1,
      level: "B1",
      title: "Passage 1: The Rise of Neighborhood Repair Cafés",
      paragraphs: [
        {
          label: "A",
          text: "Every Saturday morning, the basement of a community hall in Bristol fills with the smell of brewed coffee and the soft hum of soldering irons. Residents arrive carrying broken toasters, wobbly wooden chairs, and sweaters with torn elbows. Rather than throwing these belongings into the trash, visitors sit across from volunteer electricians, carpenters, and tailors who help bring everyday objects back to life free of charge.",
        },
        {
          label: "B",
          text: "This grassroots movement, known as the Repair Café, began in Amsterdam in 2009 when journalist Martine Postma noticed how effortlessly modern society replaces slightly damaged goods. Determined to challenge throwaway habits, she organized a local event where neighbors could share tools and repair know-how. Within fifteen years, the concept expanded to more than three thousand volunteer-run venues across Europe, North America, and Asia.",
        },
        {
          label: "C",
          text: "Unlike commercial repair shops, Repair Cafés do not operate as drop-off counters. Guests are expected to stay beside the volunteer fixer, hold flashlights, hand over screwdrivers, and learn how a simple fuse or loose wire can be diagnosed. Organizers emphasize that teaching confidence is just as important as fixing a kettle, because people who understand how devices work are less intimidated by minor faults in the future.",
        },
        {
          label: "D",
          text: "Environmental researchers point out that extending the lifespan of household appliances even by two years markedly lowers carbon emissions tied to manufacturing and shipping new products. In cities where municipal landfills are nearing capacity, repair events divert tons of plastic and electronic scrap from waste streams each year. Local councils have begun offering free meeting rooms and modest tool stipends in recognition of these savings.",
        },
        {
          label: "E",
          text: "Equally meaningful, however, is the social warmth generated around the workbenches. Retired engineers who once worried about feeling isolated after leaving full-time work discover that their decades of practical skill are eagerly sought by younger neighbors. For students and young families on tight budgets, saving a bicycle or laptop charger comes with lively conversation, practical mentorship, and a renewed sense of community trust.",
        },
      ],
      questions: [
        {
          id: 1,
          part: 1,
          questionText: "What is the main purpose of a Repair Café?",
          options: {
            A: "To sell refurbished electronics at discounted prices",
            B: "To help residents fix broken belongings together with volunteers for free",
            C: "To train unemployed technicians for commercial factory jobs",
            D: "To collect old appliances for metal recycling companies",
          },
          correctAnswer: "B",
          explanation:
            "Paragraph A explains that volunteers help residents fix everyday objects free of charge instead of throwing them away.",
          transcriptQuote:
            "volunteer electricians, carpenters, and tailors who help bring everyday objects back to life free of charge.",
        },
        {
          id: 2,
          part: 1,
          questionText: "Why did Martine Postma start the first Repair Café in 2009?",
          options: {
            A: "She wanted to open a profitable coffee shop chain in Amsterdam.",
            B: "She noticed how quickly people discarded items with minor damage.",
            C: "Local repair shops in her neighborhood had gone bankrupt.",
            D: "The Dutch government hired her to reduce landfill costs.",
          },
          correctAnswer: "B",
          explanation:
            "Paragraph B notes she noticed how effortlessly modern society replaces slightly damaged goods and wanted to challenge throwaway habits.",
          transcriptQuote:
            "noticed how effortlessly modern society replaces slightly damaged goods. Determined to challenge throwaway habits",
        },
        {
          id: 3,
          part: 1,
          questionText: "In paragraph B, the word 'grassroots' is closest in meaning to:",
          options: {
            A: "community-driven",
            B: "strictly regulated",
            C: "environmentally hazardous",
            D: "highly profitable",
          },
          correctAnswer: "A",
          explanation:
            "In context, a movement started locally by a journalist and run by volunteers is community-driven.",
          transcriptQuote:
            "This grassroots movement, known as the Repair Café, began in Amsterdam... organized a local event where neighbors could share tools",
        },
        {
          id: 4,
          part: 1,
          questionText: "How do Repair Cafés differ from standard commercial repair shops?",
          options: {
            A: "They only accept wooden furniture and clothing.",
            B: "Visitors must pay for spare parts in advance.",
            C: "Guests remain with the volunteer and actively learn the repair process.",
            D: "They guarantee a one-year warranty on every repaired appliance.",
          },
          correctAnswer: "C",
          explanation:
            "Paragraph C specifies they do not operate as drop-off counters; guests stay beside the fixer and learn how faults are diagnosed.",
          transcriptQuote:
            "Repair Cafés do not operate as drop-off counters. Guests are expected to stay beside the volunteer fixer... and learn",
        },
        {
          id: 5,
          part: 1,
          questionText: "According to paragraph C, why do organizers involve guests during repairs?",
          options: {
            A: "Volunteers are legally barred from touching customer devices alone.",
            B: "Understanding how objects work reduces fear of minor future faults.",
            C: "It speeds up the queue when many visitors arrive at once.",
            D: "Guests are required to pass a safety quiz before leaving.",
          },
          correctAnswer: "B",
          explanation:
            "People who understand how devices work are less intimidated by minor faults in the future.",
          transcriptQuote:
            "people who understand how devices work are less intimidated by minor faults in the future.",
        },
        {
          id: 6,
          part: 1,
          questionText: "What environmental benefit is mentioned in paragraph D?",
          options: {
            A: "Older appliances consume less electricity than newer models.",
            B: "Extending appliance lifespan by two years lowers manufacturing and shipping emissions.",
            C: "Repair Cafés generate solar electricity for municipal buildings.",
            D: "Plastic packaging is completely banned inside community halls.",
          },
          correctAnswer: "B",
          explanation:
            "Paragraph D highlights that extending appliance lifespan by even two years markedly lowers carbon emissions tied to manufacturing and shipping.",
          transcriptQuote:
            "extending the lifespan of household appliances even by two years markedly lowers carbon emissions tied to manufacturing and shipping new products.",
        },
        {
          id: 7,
          part: 1,
          questionText: "How have some local city councils supported Repair Cafés?",
          options: {
            A: "By providing free venues and small tool grants",
            B: "By paying hourly salaries to retired engineers",
            C: "By taxing residents who throw away broken toasters",
            D: "By shipping broken electronics overseas for repair",
          },
          correctAnswer: "A",
          explanation:
            "Local councils offer free meeting rooms and modest tool stipends.",
          transcriptQuote:
            "Local councils have begun offering free meeting rooms and modest tool stipends in recognition of these savings.",
        },
        {
          id: 8,
          part: 1,
          questionText: "What does the word 'their' in paragraph E refer to?",
          options: {
            A: "Young families",
            B: "Students",
            C: "Retired engineers",
            D: "Local councils",
          },
          correctAnswer: "C",
          explanation:
            "'Retired engineers... discover that their decades of practical skill are eagerly sought'—'their' refers to retired engineers.",
          transcriptQuote:
            "Retired engineers who once worried about feeling isolated after leaving full-time work discover that their decades of practical skill",
        },
        {
          id: 9,
          part: 1,
          questionText: "Which of the following is NOT mentioned as a benefit of Repair Cafés?",
          options: {
            A: "Reducing electronic waste sent to landfills",
            B: "Helping retirees stay socially connected",
            C: "Saving money for students and young families",
            D: "Creating a global online marketplace for spare parts",
          },
          correctAnswer: "D",
          explanation:
            "Waste reduction, retiree social connection, and budget savings are all mentioned; an online spare-parts marketplace is never mentioned.",
          transcriptQuote:
            "divert tons of plastic and electronic scrap... Retired engineers... saving a bicycle or laptop charger",
        },
        {
          id: 10,
          part: 1,
          questionText: "What overall tone does the author use when describing Repair Cafés?",
          options: {
            A: "Skeptical and critical",
            B: "Appreciative and encouraging",
            C: "Nostalgic and mournful",
            D: "Strictly technical and detached",
          },
          correctAnswer: "B",
          explanation:
            "The author highlights both ecological savings and 'social warmth' and 'renewed sense of community trust', showing an appreciative tone.",
          transcriptQuote:
            "Equally meaningful, however, is the social warmth generated around the workbenches.",
        },
      ],
    },
    {
      passageNumber: 2,
      level: "B2",
      title: "Passage 2: How Sleep Cleanses the Active Brain",
      paragraphs: [
        {
          label: "A",
          text: "For centuries, philosophers and scientists struggled to explain why humans spend nearly a third of their lives unconscious. Early theories focused almost exclusively on energy conservation, arguing that lying still at night prevented predators from spotting vulnerable sleepers and preserved calories when food was scarce. Yet this explanation left a puzzling question unanswered: why does even mild sleep deprivation rapidly impair memory, emotional stability, and reaction speed?",
        },
        {
          label: "B",
          text: "A major breakthrough arrived in 2013 when neuroscientist Maiken Nedergaard and her colleagues discovered a hidden waste-clearance network inside the mammalian brain, which they named the glymphatic system. Outside the central nervous system, the body relies on lymphatic vessels to sweep away cellular debris. Because the brain is sealed behind the protective skull and lacks conventional lymphatic channels in its deep tissue, researchers had long wondered how neurons avoid drowning in their own metabolic byproducts.",
        },
        {
          label: "C",
          text: "Using two-photon microscopy in mice, Nedergaard's team observed that cerebrospinal fluid (CSF)—a clear liquid surrounding the brain—surges along the outer walls of blood vessels and flushes through brain tissue during deep non-REM sleep. Crucially, glial support cells shrink by up to sixty percent while an animal sleeps, widening the microscopic channels between neurons. This expansion dramatically lowers resistance, enabling CSF to wash away toxic proteins such as beta-amyloid, a substance strongly linked to neurodegenerative disorders.",
        },
        {
          label: "D",
          text: "When subjects stay awake late into the night, however, high levels of the alertness chemical norepinephrine keep glial cells swollen and channels narrow. Consequently, waste clearance drops to a trickle. Follow-up imaging studies in human volunteers confirmed that a single night of total sleep deprivation measurably increases beta-amyloid accumulation in the hippocampus, a region essential for encoding new memories.",
        },
        {
          label: "E",
          text: "These findings carry practical weight beyond neurology laboratories. Shift workers, long-haul pilots, and university students who routinely trade sleep for extra productivity may be compromising both next-day focus and long-term cognitive resilience. Rather than viewing rest as idle downtime, sleep biologists urge society to treat seven to eight hours of uninterrupted sleep as essential maintenance for mental clarity.",
        },
      ],
      questions: [
        {
          id: 11,
          part: 2,
          questionText: "What limitation did early evolutionary theories of sleep have?",
          options: {
            A: "They could not verify how many hours ancient humans slept.",
            B: "They failed to explain why lacking sleep harms memory and mood so quickly.",
            C: "They assumed predators only hunted during daylight hours.",
            D: "They ignored differences between human and bird brains.",
          },
          correctAnswer: "B",
          explanation:
            "Paragraph A notes energy-conservation theories left unanswered why mild sleep deprivation rapidly impairs memory, emotional stability, and reaction speed.",
          transcriptQuote:
            "why does even mild sleep deprivation rapidly impair memory, emotional stability, and reaction speed?",
        },
        {
          id: 12,
          part: 2,
          questionText: "Why was waste removal in the brain previously a mystery to scientists?",
          options: {
            A: "The brain produces no metabolic byproducts during waking hours.",
            B: "Deep brain tissue lacks standard lymphatic vessels found elsewhere in the body.",
            C: "Cerebrospinal fluid evaporates before reaching the skull.",
            D: "Neurons consume their own cellular debris for energy.",
          },
          correctAnswer: "B",
          explanation:
            "Paragraph B explains that the brain lacks conventional lymphatic channels in its deep tissue.",
          transcriptQuote:
            "lacks conventional lymphatic channels in its deep tissue, researchers had long wondered how neurons avoid drowning in their own metabolic byproducts.",
        },
        {
          id: 13,
          part: 2,
          questionText: "What physical change happens to glial cells during deep non-REM sleep?",
          options: {
            A: "They multiply rapidly to repair damaged blood vessels.",
            B: "They absorb norepinephrine from the bloodstream.",
            C: "They shrink substantially, widening spaces between neurons.",
            D: "They harden to block cerebrospinal fluid entry.",
          },
          correctAnswer: "C",
          explanation:
            "Paragraph C states glial support cells shrink by up to 60%, widening microscopic channels between neurons.",
          transcriptQuote:
            "glial support cells shrink by up to sixty percent while an animal sleeps, widening the microscopic channels between neurons.",
        },
        {
          id: 14,
          part: 2,
          questionText: "What role does cerebrospinal fluid (CSF) play during deep sleep?",
          options: {
            A: "It delivers oxygen directly into muscle fibers.",
            B: "It flushes toxic proteins out through widened brain channels.",
            C: "It triggers dreams by stimulating visual cortex cells.",
            D: "It converts beta-amyloid into harmless glucose.",
          },
          correctAnswer: "B",
          explanation:
            "CSF surges through brain tissue and washes away toxic proteins such as beta-amyloid.",
          transcriptQuote:
            "enabling CSF to wash away toxic proteins such as beta-amyloid",
        },
        {
          id: 15,
          part: 2,
          questionText: "In paragraph C, the word 'dramatically' is closest in meaning to:",
          options: {
            A: "theatrically",
            B: "significantly",
            C: "temporarily",
            D: "accidentally",
          },
          correctAnswer: "B",
          explanation:
            "In scientific prose, 'dramatically lowers resistance' means significantly reduces resistance.",
          transcriptQuote:
            "This expansion dramatically lowers resistance, enabling CSF to wash away toxic proteins",
        },
        {
          id: 16,
          part: 2,
          questionText: "How does staying awake late interfere with the glymphatic system?",
          options: {
            A: "Norepinephrine keeps glial cells swollen, restricting fluid flow.",
            B: "Artificial screen light freezes cerebrospinal fluid production.",
            C: "Heart rate slows too much to pump blood upward.",
            D: "The hippocampus blocks drainage pathways during study.",
          },
          correctAnswer: "A",
          explanation:
            "Paragraph D states high levels of norepinephrine keep glial cells swollen and channels narrow, reducing clearance to a trickle.",
          transcriptQuote:
            "high levels of the alertness chemical norepinephrine keep glial cells swollen and channels narrow.",
        },
        {
          id: 17,
          part: 2,
          questionText: "What did human imaging studies confirm after a single sleepless night?",
          options: {
            A: "Glial cells permanently lose 60% of their volume.",
            B: "Beta-amyloid levels rise measurably in the hippocampus.",
            C: "Norepinephrine disappears completely by dawn.",
            D: "Deep non-REM sleep can be fully replaced by daytime naps.",
          },
          correctAnswer: "B",
          explanation:
            "Paragraph D reports a single night of total sleep deprivation measurably increases beta-amyloid accumulation in the hippocampus.",
          transcriptQuote:
            "a single night of total sleep deprivation measurably increases beta-amyloid accumulation in the hippocampus",
        },
        {
          id: 18,
          part: 2,
          questionText: "In paragraph D, 'drops to a trickle' implies that waste clearance:",
          options: {
            A: "becomes dangerously fast",
            B: "stops permanently after one late night",
            C: "slows down to a very small amount",
            D: "only cleanses the outer skull",
          },
          correctAnswer: "C",
          explanation:
            "'Drops to a trickle' idiomatically means reduces to a tiny, slow flow.",
          transcriptQuote:
            "Consequently, waste clearance drops to a trickle.",
        },
        {
          id: 19,
          part: 2,
          questionText: "Who is specifically cautioned in paragraph E about trading sleep for productivity?",
          options: {
            A: "Retired athletes and medical researchers",
            B: "Shift workers, long-haul pilots, and university students",
            C: "Pediatricians and elementary school teachers",
            D: "Laboratory mice subjected to light cycles",
          },
          correctAnswer: "B",
          explanation:
            "Paragraph E names shift workers, long-haul pilots, and university students.",
          transcriptQuote:
            "Shift workers, long-haul pilots, and university students who routinely trade sleep for extra productivity",
        },
        {
          id: 20,
          part: 2,
          questionText: "Which statement best summarizes the main idea of Passage 2?",
          options: {
            A: "Sleeping seven hours is mainly an evolutionary defense against predators.",
            B: "Deep sleep activates a fluid-cleaning system vital for brain health and memory.",
            C: "Norepinephrine supplements can replace deep non-REM sleep.",
            D: "Two-photon microscopy has cured neurodegenerative diseases in humans.",
          },
          correctAnswer: "B",
          explanation:
            "The passage traces the discovery of the glymphatic system and explains how deep sleep clears toxic waste to protect memory and long-term cognition.",
          transcriptQuote:
            "treat seven to eight hours of uninterrupted sleep as essential maintenance for mental clarity.",
        },
      ],
    },
    {
      passageNumber: 3,
      level: "B2",
      title: "Passage 3: Architectural Lessons from Termite Mounds",
      paragraphs: [
        {
          label: "A",
          text: "Across the sun-baked savannas of southern Africa, towering earthen spires built by Macrotermes michaelseni termites rise up to six meters above the dry grass. Inside each mound lives a colony of nearly two million blind insects that cultivate subterranean fungus gardens for food. Because those fungus gardens can thrive only within a narrow temperature window around thirty degrees Celsius—even when outside air swings from freezing nights to scorching forty-degree afternoons—the mound must regulate its interior climate with astonishing precision.",
        },
        {
          label: "B",
          text: "For decades, biologists assumed these tall chimneys functioned like simple hot-air exhaust pipes, pulling stale air straight upward through a central flue. Yet detailed fieldwork led by physiologist Scott Turner revealed a far subtler mechanism. Termite mounds do not merely vent warm air passively; rather, their porous outer walls act like giant lungs driven by natural daily wind gusts and solar heating. External breezes push fresh oxygen into tiny surface pores while stale carbon dioxide diffuses outward without allowing indoor humidity to escape.",
        },
        {
          label: "C",
          text: "In the mid-1990s, Zimbabwean architect Mick Pearce looked to this biological engineering when commissioned to design the Eastgate Centre, a sprawling office and retail complex in Harare. Conventional glass office towers in tropical cities depend heavily on mechanical air-conditioning chillers that consume enormous electricity and frequently fail during power shortages. Pearce wondered whether a large commercial building could breathe like a termite mound.",
        },
        {
          label: "D",
          text: "Instead of sealing Eastgate behind reflective glass, Pearce constructed the complex from thick concrete slabs with high thermal mass—material slow to absorb and release heat. At night, cool outside air is drawn through low-level vents by modest fans, sweeping across exposed concrete ceilings and flushing out warmth accumulated from computers and occupants during the day. By morning, the chilled concrete acts as a cold sponge, keeping offices comfortable throughout Harare's afternoon peak without traditional refrigerated cooling.",
        },
        {
          label: "E",
          text: "Energy audits soon validated the biomimetic design. Eastgate Centre used roughly thirty-five percent less energy than comparable air-conditioned office blocks in Harare while maintaining stable indoor comfort and saving tenants millions in utility expenses. Today, urban planners increasingly study such nature-inspired passive cooling systems as rapidly growing tropical cities seek low-carbon alternatives to energy-hungry glass skyscrapers.",
        },
      ],
      questions: [
        {
          id: 21,
          part: 3,
          questionText: "Why must Macrotermes termites maintain an indoor temperature near 30°C?",
          options: {
            A: "Their queen cannot lay eggs below freezing.",
            B: "The fungus gardens they farm require a narrow temperature range.",
            C: "Wet mud walls collapse if temperatures rise above 35°C.",
            D: "Predatory ants invade the mound during cool nights.",
          },
          correctAnswer: "B",
          explanation:
            "Paragraph A notes the subterranean fungus gardens cultivated for food thrive only within a narrow temperature window around 30°C.",
          transcriptQuote:
            "cultivate subterranean fungus gardens for food. Because those fungus gardens can thrive only within a narrow temperature window around thirty degrees Celsius",
        },
        {
          id: 22,
          part: 3,
          questionText: "What did Scott Turner's fieldwork disprove about termite mounds?",
          options: {
            A: "That termites live inside earthen spires in Africa",
            B: "That mounds hold nearly two million insects",
            C: "That tall chimneys work purely as simple one-way hot-air exhaust pipes",
            D: "That savanna temperatures fluctuate between day and night",
          },
          correctAnswer: "C",
          explanation:
            "Paragraph B explains biologists previously assumed mounds worked like simple hot-air exhaust pipes, whereas Turner showed porous walls act like wind-driven lungs.",
          transcriptQuote:
            "assumed these tall chimneys functioned like simple hot-air exhaust pipes... Yet detailed fieldwork led by physiologist Scott Turner revealed a far subtler mechanism.",
        },
        {
          id: 23,
          part: 3,
          questionText: "How do the mound's porous outer walls exchange gases safely?",
          options: {
            A: "Termites open and close mud doors manually every hour.",
            B: "Wind gusts drive oxygen in and carbon dioxide out while retaining moisture.",
            C: "Rainwater washes carbon dioxide down into underground wells.",
            D: "Sunlight heats the central fungus chamber until it boils.",
          },
          correctAnswer: "B",
          explanation:
            "External breezes push fresh oxygen into surface pores while stale CO2 diffuses outward without letting indoor humidity escape.",
          transcriptQuote:
            "External breezes push fresh oxygen into tiny surface pores while stale carbon dioxide diffuses outward without allowing indoor humidity to escape.",
        },
        {
          id: 24,
          part: 3,
          questionText: "What problem with conventional glass towers in Harare motivated Mick Pearce?",
          options: {
            A: "They were legally banned by Harare zoning laws in the 1990s.",
            B: "Glass facades reflected too much glare onto nearby roads.",
            C: "Mechanical chillers consumed massive power and struggled during outages.",
            D: "Local builders lacked cranes tall enough for steel frames.",
          },
          correctAnswer: "C",
          explanation:
            "Paragraph C states conventional towers rely on air-conditioning chillers that consume enormous electricity and frequently fail during power shortages.",
          transcriptQuote:
            "depend heavily on mechanical air-conditioning chillers that consume enormous electricity and frequently fail during power shortages.",
        },
        {
          id: 25,
          part: 3,
          questionText: "What property of concrete makes it useful in Eastgate Centre's design?",
          options: {
            A: "Its transparency to natural daylight",
            B: "Its high thermal mass, absorbing and releasing heat slowly",
            C: "Its ability to filter dust particles from desert winds",
            D: "Its lightweight structure compared to brick",
          },
          correctAnswer: "B",
          explanation:
            "Paragraph D describes thick concrete slabs with high thermal mass—slow to absorb and release heat.",
          transcriptQuote:
            "thick concrete slabs with high thermal mass—material slow to absorb and release heat.",
        },
        {
          id: 26,
          part: 3,
          questionText: "How is daytime heat removed from the Eastgate Centre?",
          options: {
            A: "Refrigerated water pipes run behind every office desk.",
            B: "Cool night air is blown across concrete ceilings to flush stored heat.",
            C: "Roof solar panels power giant rooftop exhaust turbines at noon.",
            D: "Tenants open exterior windows during the hottest hours.",
          },
          correctAnswer: "B",
          explanation:
            "At night, cool outside air sweeps across exposed concrete ceilings, flushing out accumulated daytime warmth.",
          transcriptQuote:
            "At night, cool outside air is drawn through low-level vents by modest fans, sweeping across exposed concrete ceilings and flushing out warmth",
        },
        {
          id: 27,
          part: 3,
          questionText: "In paragraph D, why does the author describe the chilled concrete as a 'cold sponge'?",
          options: {
            A: "It absorbs daytime indoor heat to keep offices cool in the afternoon.",
            B: "It traps morning fog to humidify dry office hallways.",
            C: "It softens slightly when exposed to outdoor rainstorms.",
            D: "It leaks condensed water into basement storage tanks.",
          },
          correctAnswer: "A",
          explanation:
            "Just as a sponge soaks up water, the cooled concrete absorbs indoor heat during the afternoon peak.",
          transcriptQuote:
            "the chilled concrete acts as a cold sponge, keeping offices comfortable throughout Harare's afternoon peak",
        },
        {
          id: 28,
          part: 3,
          questionText: "According to paragraph E, what did energy audits reveal about Eastgate Centre?",
          options: {
            A: "It cost twice as much to maintain as glass skyscrapers.",
            B: "It used about 35% less energy than comparable local office buildings.",
            C: "It required full air-conditioning installation five years later.",
            D: "It stayed cool only during Harare's winter months.",
          },
          correctAnswer: "B",
          explanation:
            "Eastgate Centre used roughly 35 percent less energy than comparable air-conditioned office blocks in Harare.",
          transcriptQuote:
            "Eastgate Centre used roughly thirty-five percent less energy than comparable air-conditioned office blocks in Harare",
        },
        {
          id: 29,
          part: 3,
          questionText: "In paragraph E, the word 'biomimetic' refers to designs that:",
          options: {
            A: "eliminate all synthetic building materials",
            B: "imitate biological systems found in nature",
            C: "house living insect colonies inside walls",
            D: "rely solely on underground geothermal wells",
          },
          correctAnswer: "B",
          explanation:
            "Bio-mimetic means imitating nature ('nature-inspired passive cooling systems' inspired by termite mounds).",
          transcriptQuote:
            "Energy audits soon validated the biomimetic design... such nature-inspired passive cooling systems",
        },
        {
          id: 30,
          part: 3,
          questionText: "Which title would best fit Passage 3?",
          options: {
            A: "Why Glass Skyscrapers Dominate Modern Skylines",
            B: "From Savanna Mounds to Cool Cities: Biomimicry in Architecture",
            C: "The Hidden Life Cycle of Fungus-Farming Insects",
            D: "Overcoming Electricity Shortages Through Nuclear Power",
          },
          correctAnswer: "B",
          explanation:
            "The passage moves from termite mound thermoregulation to Mick Pearce's passive-cooling Eastgate Centre and modern tropical urban planning.",
          transcriptQuote:
            "Pearce wondered whether a large commercial building could breathe like a termite mound.",
        },
      ],
    },
    {
      passageNumber: 4,
      level: "C1",
      title: "Passage 4: The Paradox of Algorithmic Personalization",
      paragraphs: [
        {
          label: "A",
          text: "In the early optimism of the commercial internet, search engines and digital catalogs promised boundless serendipity: a curious reader seeking one folk song might stumble across an obscure Mongolian throat-singing archive or a nineteenth-century maritime ballad. Today, however, most cultural discovery is mediated by predictive recommendation engines that analyze micro-signals—pause duration, scroll velocity, and midnight replay frequency—to serve content calibrated to an individual's immediate appetites.",
        },
        {
          label: "B",
          text: "On the surface, hyper-personalization appears to liberate consumers from choice overload. Streaming platforms report that over seventy percent of watched hours stem directly from algorithmic carousels rather than deliberate keyword searches. Yet media theorists caution that optimization for seamless engagement subtly narrows cultural horizons. When a system rewards familiarity by feeding users near-identical variations of what they clicked yesterday, taste ceases to be an evolving exploration and hardens into a self-reinforcing loop.",
        },
        {
          label: "C",
          text: "Critics often refer to this phenomenon as a 'filter bubble,' though empirical research suggests the picture is more nuanced than simple ideological isolation. Studies of music and news consumption show that algorithmic feeds actually expose passive listeners to slightly more diverse genres than pure peer networks do—provided diversity is engineered into the ranking objective. Trouble arises when commercial platforms optimize exclusively for short-term retention metrics such as watch time, which systematically favor emotionally provocative headlines or formulaic tracks over demanding, unfamiliar works.",
        },
        {
          label: "D",
          text: "Artists and independent creators face an equally subtle pressure. Aware that opaque ranking models penalize abrupt stylistic shifts, musicians increasingly trim long instrumental introductions to capture listeners within the first five seconds, while essayists structure headlines to match trending query templates. Over time, creative production adapts to please automated gatekeepers rather than human curiosity, yielding a homogenized aesthetic across seemingly abundant platforms.",
        },
        {
          label: "E",
          text: "Addressing this paradox does not require abandoning recommendation technology altogether. Instead, human-computer interaction scholars advocate 'serendipity-aware' interfaces that give users transparent dials—allowing people to request exploratory, dissenting, or historically distant recommendations alongside familiar favorites. Reclaiming intellectual agency in digital spaces may depend less on rejecting algorithms than on designing tools that invite friction, surprise, and deliberate choice.",
        },
      ],
      questions: [
        {
          id: 31,
          part: 4,
          questionText: "What contrast does paragraph A draw between the early internet and today's platforms?",
          options: {
            A: "Early platforms charged subscription fees, whereas modern ones are free.",
            B: "Early discovery relied on unexpected accidents, while modern feeds predict micro-habits.",
            C: "Older search engines indexed only academic archives and folk songs.",
            D: "Modern users prefer reading nineteenth-century ballads over watching video.",
          },
          correctAnswer: "B",
          explanation:
            "Paragraph A contrasts early 'boundless serendipity' with today's predictive engines analyzing micro-signals to match immediate appetites.",
          transcriptQuote:
            "early optimism of the commercial internet... promised boundless serendipity... Today, however, most cultural discovery is mediated by predictive recommendation engines",
        },
        {
          id: 32,
          part: 4,
          questionText: "Why do streaming platforms view personalization positively on the surface?",
          options: {
            A: "It cuts server storage costs by seventy percent.",
            B: "It relieves users from choice overload and drives most viewing hours.",
            C: "It encourages users to type longer keyword searches.",
            D: "It prevents copyright disputes among independent musicians.",
          },
          correctAnswer: "B",
          explanation:
            "Paragraph B notes hyper-personalization appears to liberate consumers from choice overload, with over 70% of watched hours coming from algorithmic carousels.",
          transcriptQuote:
            "hyper-personalization appears to liberate consumers from choice overload. Streaming platforms report that over seventy percent of watched hours stem directly from algorithmic carousels",
        },
        {
          id: 33,
          part: 4,
          questionText: "What is the danger of a 'self-reinforcing loop' described in paragraph B?",
          options: {
            A: "Accounts get locked if users watch too many hours per day.",
            B: "Personal taste stops evolving and keeps recycling familiar variations.",
            C: "Algorithms delete older cultural archives from platform servers.",
            D: "Users abandon streaming platforms in favor of print newspapers.",
          },
          correctAnswer: "B",
          explanation:
            "Feeding users near-identical variations causes taste to cease evolving and harden into a self-reinforcing loop.",
          transcriptQuote:
            "taste ceases to be an evolving exploration and hardens into a self-reinforcing loop.",
        },
        {
          id: 34,
          part: 4,
          questionText: "What nuance does empirical research in paragraph C add to the 'filter bubble' debate?",
          options: {
            A: "Algorithms completely isolate users from every opposing opinion.",
            B: "Peer networks are always more diverse than automated feeds.",
            C: "Algorithms can increase genre diversity if diversity is explicitly coded into ranking goals.",
            D: "Short-term watch time metrics naturally promote complex classical works.",
          },
          correctAnswer: "C",
          explanation:
            "Paragraph C explains empirical studies show feeds expose passive listeners to slightly more diverse genres than pure peer networks—provided diversity is engineered into the ranking objective.",
          transcriptQuote:
            "algorithmic feeds actually expose passive listeners to slightly more diverse genres than pure peer networks do—provided diversity is engineered into the ranking objective.",
        },
        {
          id: 35,
          part: 4,
          questionText: "What happens when platforms optimize purely for short-term retention metrics?",
          options: {
            A: "Provocative or formulaic content outranks challenging, unfamiliar works.",
            B: "Subscriptions drop sharply among younger audiences.",
            C: "Independent essayists earn higher royalties per click.",
            D: "Scroll velocity slows down across mobile devices.",
          },
          correctAnswer: "A",
          explanation:
            "Optimizing exclusively for watch time systematically favors emotionally provocative headlines or formulaic tracks over demanding, unfamiliar works.",
          transcriptQuote:
            "systematically favor emotionally provocative headlines or formulaic tracks over demanding, unfamiliar works.",
        },
        {
          id: 36,
          part: 4,
          questionText: "In paragraph D, why do musicians shorten instrumental introductions?",
          options: {
            A: "Recording studios charge higher fees for tracks over three minutes.",
            B: "Listeners must be hooked within five seconds to avoid algorithmic penalties.",
            C: "Streaming apps automatically cut silent intros during upload.",
            D: "Live concert venues prefer faster tempo songs.",
          },
          correctAnswer: "B",
          explanation:
            "Paragraph D explains opaque ranking models penalize abrupt drops or slow starts, pushing musicians to trim intros to capture listeners within the first five seconds.",
          transcriptQuote:
            "musicians increasingly trim long instrumental introductions to capture listeners within the first five seconds",
        },
        {
          id: 37,
          part: 4,
          questionText: "In paragraph D, the word 'homogenized' is closest in meaning to:",
          options: {
            A: "uniform and standardized",
            B: "experimental and rebellious",
            C: "regionally authentic",
            D: "financially unsustainable",
          },
          correctAnswer: "A",
          explanation:
            "Adapting creative production to please the same automated gatekeepers produces a uniform ('homogenized') aesthetic.",
          transcriptQuote:
            "creative production adapts to please automated gatekeepers rather than human curiosity, yielding a homogenized aesthetic",
        },
        {
          id: 38,
          part: 4,
          questionText: "What solution do human-computer interaction scholars propose in paragraph E?",
          options: {
            A: "Banning predictive personalization across commercial streaming apps",
            B: "Requiring government panels to approve trending playlists",
            C: "Giving users transparent controls to dial up exploratory or dissenting content",
            D: "Returning exclusively to chronological paper library catalogs",
          },
          correctAnswer: "C",
          explanation:
            "Scholars advocate 'serendipity-aware' interfaces with transparent dials letting users request exploratory, dissenting, or historically distant recommendations.",
          transcriptQuote:
            "advocate 'serendipity-aware' interfaces that give users transparent dials—allowing people to request exploratory, dissenting, or historically distant recommendations",
        },
        {
          id: 39,
          part: 4,
          questionText: "Why does the author suggest interfaces should 'invite friction'?",
          options: {
            A: "Slowing down page loading lowers server electricity bills.",
            B: "Deliberate effort and surprise help users reclaim intellectual agency.",
            C: "Frustrated users are more likely to purchase ad-free subscriptions.",
            D: "Friction prevents automated bots from scraping headlines.",
          },
          correctAnswer: "B",
          explanation:
            "Reclaiming intellectual agency depends on designing tools that invite friction, surprise, and deliberate choice rather than effortless passive consumption.",
          transcriptQuote:
            "Reclaiming intellectual agency in digital spaces may depend less on rejecting algorithms than on designing tools that invite friction, surprise, and deliberate choice.",
        },
        {
          id: 40,
          part: 4,
          questionText: "Which sentence best expresses the central thesis of Passage 4?",
          options: {
            A: "Predictive algorithms ruin all forms of modern journalism and folk music.",
            B: "While personalization eases choice overload, healthy digital culture requires user-controlled serendipity.",
            C: "Consumers are solely responsible for the decline of experimental art.",
            D: "Keyword searching has completely disappeared from commercial websites.",
          },
          correctAnswer: "B",
          explanation:
            "The passage balances the convenience of personalization against its homogenizing pressures, concluding that serendipity-aware user controls restore agency.",
          transcriptQuote:
            "Addressing this paradox does not require abandoning recommendation technology altogether. Instead... 'serendipity-aware' interfaces",
        },
      ],
    },
  ],
  writing: [
    {
      taskNumber: 1,
      title: "Task 1: Semi-Formal Letter / Email",
      recommendedMinutes: 20,
      minWords: 120,
      promptContext:
        "You have been accepted for a one-semester student exchange program at Northbridge University in the United Kingdom starting this September. You recently received an email from Ms. Claire Dawson, the International Accommodation Coordinator, asking for your housing preferences before room allocations are finalized.",
      bulletPoints: [
        "Thank Ms. Dawson for the welcome message and confirm your arrival date.",
        "State your preferred room type (quiet single studio or shared student flat) and explain why.",
        "Mention any specific living needs (e.g., vegetarian kitchen access or proximity to the Science Library).",
        "Ask one question about airport shuttle registration or bedding rental upon arrival.",
      ],
      modelAnswer: `Dear Ms. Dawson,

Thank you very much for your warm welcome message and for assisting me with my upcoming exchange semester at Northbridge University. I am delighted to confirm that my flight arrives at Heathrow Airport on Sunday, September 6, and I plan to check into the residence hall that afternoon.

Regarding accommodation, I would strongly prefer a single room in a quiet shared flat of four to six students rather than a completely isolated studio. Living with fellow international and local undergraduates will help me practice daily academic English and build friendships quickly, while having a private bedroom ensures quiet space for evening coursework.

If possible, could I be placed in a residence hall within walking distance of the Science Library, as most of my laboratory seminars take place there? Additionally, since I follow a vegetarian diet, access to a shared kitchen with clearly labeled refrigerator shelves would be greatly appreciated.

Finally, could you kindly let me know whether I need to book the university airport shuttle in advance, and whether a starter bedding pack can be reserved through the accommodation portal?

I look forward to hearing from you.

Yours sincerely,
Nguyen Minh Anh`,
      gradingNotes:
        "C1 Scoring Highlights: Appropriate semi-formal register ('Dear Ms. Dawson' / 'Yours sincerely'), all four bullet points thoroughly addressed with logical cohesion, natural complex structures ('Living with fellow...', 'while having a private bedroom ensures...'), and accurate lexical choices (~185 words, comfortably exceeding the 120-word minimum).",
    },
    {
      taskNumber: 2,
      title: "Task 2: Academic Argumentative Essay",
      recommendedMinutes: 40,
      minWords: 250,
      promptContext:
        "In recent years, many universities have permanently shifted a substantial portion of their undergraduate lectures to online and hybrid formats. While some educators argue that digital learning widens access and fosters independent study, others warn that reduced face-to-face contact weakens academic engagement and campus community. Discuss both views and give your own opinion.",
      bulletPoints: [
        "Analyze the main benefits of online and hybrid university instruction.",
        "Examine the drawbacks of reduced in-person campus interaction.",
        "State and justify your own balanced position with clear reasoning and examples.",
        "Write at least 250 words in formal academic English.",
      ],
      modelAnswer: `The rapid expansion of online and hybrid instruction has fundamentally reshaped higher education. Whereas proponents praise digital formats for democratizing access and accommodating diverse schedules, critics contend that replacing physical classrooms with screens undermines deep intellectual engagement. In my view, while online modules serve as an invaluable supplement for theoretical delivery, in-person interaction remains indispensable for meaningful university education.

Advocates of digital learning rightly emphasize flexibility and inclusivity. Recorded lectures allow students from rural regions, working learners, and individuals with caregiving duties to review complex explanations at their own pace without incurring steep relocation costs. Furthermore, interactive digital quizzes and asynchronous discussion boards can encourage quieter undergraduates—who might hesitate to raise their hands in a packed auditorium—to articulate thoughtful arguments in writing. When deployed purposefully, hybrid models free limited campus space and widen participation across socioeconomic boundaries.

Nevertheless, overreliance on remote instruction carries substantial academic and social costs. Spontaneous debate, immediate non-verbal feedback from instructors, and collaborative laboratory work rarely translate seamlessly onto video calls. When students watch pre-recorded talks alone in their bedrooms, distractions multiply and intrinsic motivation often erodes. Equally concerning is the loss of informal campus life: casual conversations in libraries, student clubs, and study groups nurture critical soft skills, empathy, and professional networks that no learning management system can replicate.

In conclusion, universities achieve the strongest outcomes when they combine both approaches selectively rather than treating remote learning as a wholesale substitute. Delivering foundational content online while reserving physical classrooms for seminars, mentorship, and hands-on workshops preserves flexibility without sacrificing the human connection at the heart of scholarship.`,
      gradingNotes:
        "C1 Scoring Highlights: Clear thesis statement in introduction, balanced paragraph development covering both sides, cohesive academic linking ('Nevertheless', 'Furthermore', 'Equally concerning'), precise vocabulary ('democratizing access', 'asynchronous discussion boards', 'intrinsic motivation', 'wholesale substitute'), and decisive synthesis in the conclusion (~275 words).",
    },
  ],
  speaking: [
    {
      partNumber: 1,
      title: "Part 1: Social Interaction",
      prepSeconds: 0,
      recordSeconds: 180,
      instructions:
        "In this part, you will answer questions about two everyday topics. Speak naturally, expand your answers with reasons and brief examples, and keep speaking for the full 3 minutes.",
      topics: [
        {
          topicName: "Topic 1: Daily Commuting & Urban Transport",
          questions: [
            "How do you usually travel to university or work each day?",
            "What do you enjoy or dislike most about your daily commute?",
            "How could public transportation in your city be improved?",
          ],
        },
        {
          topicName: "Topic 2: Reading Habits & Digital Media",
          questions: [
            "Do you prefer reading printed books or reading on digital screens? Why?",
            "What kind of articles or books have you read recently?",
            "Do you think young people read less today than previous generations?",
          ],
        },
      ],
      sampleResponse: `Sample C1 Script:
For my daily commute, I usually take an electric bus to campus, which takes about twenty-five minutes in moderate traffic. What I appreciate most is that I can listen to English podcasts or review flashcards on the ride instead of stressing over motorbike congestion. However, during peak rush hour, buses can become quite crowded, so I believe expanding dedicated bus lanes and syncing real-time arrival displays at stops would make public transit far more attractive.
Turning to reading habits, I still prefer printed books for longer novels because paper gives my eyes a break from screens and helps me concentrate without notifications popping up. That said, I rely on digital articles for daily science news. Recently, I finished a fascinating book on behavioral economics that explored how small environmental cues shape everyday habits. I don't necessarily think young people read less overall—rather, they read differently, consuming shorter essays and newsletters online instead of traditional print.`,
    },
    {
      partNumber: 2,
      title: "Part 2: Solution Discussion",
      prepSeconds: 60,
      recordSeconds: 180,
      instructions:
        "You have 1 minute to prepare and 3 minutes to speak. Evaluate the situation below, justify your chosen option, and explain why you did not choose the other two options.",
      situation: {
        scenario:
          "Your university volunteer club wants to organize a one-day weekend event to welcome 80 new members and strengthen teamwork. Three activity options have been proposed: (1) A coastal beach clean-up and picnic, (2) A traditional craft and heritage workshop, or (3) An inter-team charity sports tournament. Which option is the best choice?",
        options: [
          "Coastal beach clean-up & picnic",
          "Traditional craft & heritage workshop",
          "Charity sports tournament",
        ],
      },
      sampleResponse: `Sample C1 Script:
If our volunteer club aims to welcome eighty new members while building genuine teamwork, I believe the coastal beach clean-up followed by a picnic is the best choice. First, it aligns directly with the spirit of community service that brought students to the club in the first place. Working side by side in small teams to sort recyclables creates natural conversation without the pressure of formal icebreakers, and sharing food afterward lets newcomers relax and get to know senior organizers.
Although a charity sports tournament sounds energetic, competitive sports can unintentionally exclude students who are less athletic or recovering from injuries, potentially leaving some newcomers on the sidelines. Meanwhile, a traditional craft workshop is culturally enriching, yet organizing materials and quiet workspace for eighty people simultaneously would be logistically expensive and restrict movement between groups. Therefore, despite requiring careful weather planning, the beach clean-up offers the most inclusive, memorable, and mission-aligned welcome.`,
    },
    {
      partNumber: 3,
      title: "Part 3: Topic Development",
      prepSeconds: 60,
      recordSeconds: 240,
      instructions:
        "You have 1 minute to prepare and 4 minutes to speak. Develop a structured talk based on the mind map below (including your own additional point) and answer the three follow-up questions.",
      mindMap: {
        centralTopic: "Benefits of Learning a Foreign Language",
        branches: [
          "Career Mobility",
          "Cognitive Flexibility",
          "Cross-Cultural Empathy",
        ],
        followUpQuestions: [
          "Should foreign language learning start in primary school or wait until secondary school?",
          "Will real-time AI translation tools eventually eliminate the need to learn foreign languages?",
          "What is the most effective habit for reaching advanced fluency outside the classroom?",
        ],
      },
      sampleResponse: `Sample C1 Script:
Learning a foreign language offers transformative advantages that extend far beyond passing proficiency exams. First, regarding career mobility, fluency in an international language opens doors to multinational teams, academic fellowships, and cross-border research collaborations where technical expertise alone is rarely enough. Second, neuroscience studies show that bilingual speakers exercise cognitive flexibility every time they switch mental frameworks, strengthening working memory and problem-solving agility. Third, language cultivates cross-cultural empathy: understanding idioms, humor, and politeness norms helps us appreciate how other societies interpret the world. In addition—as my own point—learning a second language builds personal resilience, because overcoming the fear of making pronunciation mistakes teaches humility and persistence.
Regarding early education, starting in primary school is ideal for natural pronunciation and playful confidence, provided lessons remain low-pressure. As for AI translation tools, while they simplify basic travel logistics, they cannot replace the trust and warmth built through direct human conversation. Finally, consistent daily immersion—combining active speaking practice with reading or listening to topics you genuinely enjoy—is the surest path to lasting fluency.`,
    },
  ],
};
