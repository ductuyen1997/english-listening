// IELTS — comprehension questions for "Answer questions" mode.
// Multiple choice: [question, [options], correct option index, why]
// Gap fill (type the answer): [question with ___, 'answer|other accepted answer', why]
// Matching and plan labelling: multiple-choice questions that share one options list. A shared list keeps its order.
{
const PLAN_A_TO_F = ['A', 'B', 'C', 'D', 'E', 'F'];
const PLAN_A_TO_H = [...PLAN_A_TO_F, 'G', 'H'];
// The last option of each list is never right, as in the real test, where there are more options than questions.
const HOTEL_ACTIVITIES = ['It must be booked in advance', 'It is free', 'It is not suitable for young children', 'It has been moved to another place', 'It has been cancelled'];
const VALLEY_WALKS = ['It has the best views', 'It is partly closed', 'It is suitable for wheelchair users', 'It passes a historic building', 'It takes the longest time'];
const ESSAY_SOURCES = ['It contains useful figures', 'It is biased', 'It is out of date', 'It is difficult to understand', 'It is too short'];
const GRANT_RESULTS = ['It did better than expected', 'It ran out of money', 'Its purpose changed', 'It was delayed by a legal problem', 'It attracted too few people'];
const PRODUCT_FAILURES = ['It was too expensive', 'People misunderstood what it could do', 'It was not well advertised', 'The technology was not ready', 'It was badly designed'];
const TRIP_STUDENTS = ['Ben', 'The woman', 'Both students'];
addQuestions({
  // ---- 6.0+ ----
  'ielts-6-4': [
    ['Number of bedrooms: ___', '2|two', '"The two-bedroom flat on Mill Lane."'],
    ['Rent: £___ a month', '850|eight hundred and fifty|eight hundred fifty', '"Eight hundred and fifty pounds a month."'],
    ['Which bill is included in the rent?', ['Gas', 'Electricity', 'Water', 'Internet'], 2, '"Water is included, but you pay for gas and electricity separately."'],
    ['Parking: free parking on the ___', 'street', '"There\'s free parking on the street."']],
  'ielts-6-7': [
    ['Item lost: a black ___', 'backpack', '"A black backpack."'],
    ['Where was it lost?', ['On a bus', 'On the train from Oxford', 'At Oxford station', 'In a taxi'], 1, '"I left it on the train from Oxford."'],
    ['Colour of the glasses case: ___', 'brown', '"A pair of glasses in a brown case." The notebook is blue.'],
    ['Surname: ___', 'Patel', '"Daniel Patel."']],
  'ielts-6-8': [
    ['What does premium include that standard does not?', ['The gym and the pool', 'Fitness classes and the sauna', 'A personal trainer', 'Free parking'], 1, '"Premium also includes fitness classes and the sauna."'],
    ['Premium price: £___ a month', '42|forty-two|forty two', '"Forty-two pounds a month."'],
    ['Student discount: ___ percent', '10|ten', '"Students get a ten percent discount."']],
  'ielts-6-1': [
    ['Where is the visitor centre?', ['To the right of the main entrance', 'To the left of the main entrance', 'Next to the lake', 'Behind the playground'], 1, '"Just to the left of the main entrance."'],
    ['Where is the café now?', ['Next to the lake', 'In the old boat house', 'In the visitor centre', 'Near the car park'], 1, 'It "used to be next to the lake" but has moved to the old boat house.'],
    ['What is opposite the car park?', ['The toilets', 'The playground', 'A first aid point', 'The café'], 2, '"A first aid point opposite the car park." The toilets are behind the playground.']],
  'ielts-6-3': [
    ['How long is the festival this year?', ['One day', 'Two days', 'A weekend and a Monday', 'One week'], 1, '"Over two days rather than one."'],
    ['Online ticket price: £___', '8|eight', '"Eight pounds instead of ten at the gate."'],
    ['The shuttle bus runs every ___ minutes', '20|twenty', '"Every twenty minutes."'],
    ['Why should visitors use public transport?', ['It is free', 'Parking will be very limited', 'Roads will be closed', 'Tickets include a train pass'], 1, '"Parking on site will be very limited."']],
  'ielts-6-6': [
    ['Where do most volunteers help?', ['At the library', 'At the community garden', 'At a school', 'At a hospital'], 1, '"Most of our volunteers help at the community garden."'],
    ['Minimum commitment: ___ hours a week', '4|four', '"At least four hours a week."'],
    ['When is the training session?', ['Every Monday', 'The first Monday of each month', 'The last Friday of each month', 'Before each shift'], 1, '"Held on the first Monday of each month."']],
  'ielts-6-2': [
    ['Why does the second student reject plastic waste?', ['It is too difficult', 'There is already a lot of research on it', 'The tutor said no', 'It is not interesting'], 1, '"There\'s already so much research on it."'],
    ['What topic do they choose?', ['Plastic waste', 'Food waste in university canteens', 'Recycling at home', 'Energy use'], 1, '"What about food waste in university canteens instead?"'],
    ['Whose permission do they need?', ['The tutor\'s', 'The students\'', 'The catering department\'s', 'The university library\'s'], 2, '"We\'d need permission from the catering department first."']],
  'ielts-6-5': [
    ['What did the tutor say about the introduction?', ['It was too long', 'It was fine', 'It was missing', 'It needed more data'], 1, '"Actually, the introduction was fine."'],
    ['What was the main problem?', ['Too few statistics', 'The conclusion didn\'t answer the question', 'Poor research', 'It was too short'], 1, '"Your conclusion didn\'t really answer the question."'],
    ['What does Leo need to do?', ['Add more statistics', 'Explain what the figures mean', 'Rewrite the introduction', 'Change the topic'], 1, '"What you need is to explain what the figures actually mean."']],
  'ielts-6-9': [
    ['Desalination supplies water to over ___ million people', '300|three hundred', '"Over three hundred million people."'],
    ['What is the main drawback of reverse osmosis?', ['It is slow', 'Energy consumption', 'Poor water quality', 'The membranes break'], 1, '"Its main drawback is energy consumption."'],
    ['The very salty waste water is called ___', 'brine', '"Known as brine."']],
  'ielts-6-10': [
    ['Coral reefs support around ___ of all marine species', 'a quarter|quarter|25%|twenty-five percent|one quarter', '"Around a quarter of all marine species."'],
    ['What happens during bleaching?', ['Corals die immediately', 'Corals expel their algae and turn white', 'Algae grow over the coral', 'The water becomes white'], 1, '"Corals expel the algae that live inside them and turn white."'],
    ['What are scientists trying?', ['Cooling the ocean', 'Breeding heat-resistant corals', 'Moving reefs to deeper water', 'Painting corals'], 1, '"Breeding heat-resistant corals."']],
  'ielts-6-11': [
    ['Type of course: ___', 'Thai', '"Let\'s go for the Thai one." She has already done Italian.'],
    ['Day of the class: ___', 'Wednesday|Wednesdays|Wednesday evening', '"Wednesday\'s perfect." She works on Saturdays.'],
    ['Start date: ___ May', '18th|18|eighteenth', 'The Wednesday group "begins on the eighteenth". The 14th is the Saturday group.'],
    ['Cost: £___', '135|one hundred and thirty-five|a hundred and thirty-five', '"A hundred and thirty-five pounds."'],
    ['Student should bring: an ___', 'apron', '"Just an apron."'],
    ['Surname: ___', 'Whitby', '"W-H-I-T-B-Y."']],
  'ielts-6-12': [
    ['Moving from: 27 ___ Road', 'Chestnut', '"It\'s 27 Chestnut Road."'],
    ['Postcode: ___', 'BT4 7QL|BT47QL', '"The postcode is BT4 7QL."'],
    ['Large item: a ___', 'piano', '"I have a piano, so you\'ll need at least three people."'],
    ['Extra charge: £___', '60|sixty', '"An extra charge of sixty pounds for the piano."'],
    ['Moving date: the ___', '29th|29|twenty-ninth', 'The thirtieth is fully booked: "The twenty-ninth is free, though."'],
    ['Customer must provide: a ___ space for the van', 'parking', '"Please make sure there\'s a parking space outside."']],
  'ielts-6-13': [
    ['Look at the plan. Where is the farm shop?', PLAN_A_TO_F, 4, 'Next to the entrance, on the left: E.'],
    ['Look at the plan. Where are the lambs?', PLAN_A_TO_F, 1, 'To the right of the barn: B.'],
    ['Look at the plan. Where is the café?', PLAN_A_TO_F, 2, 'It used to be beside the barn, but now it is to the left of the pond: C.'],
    ['Look at the plan. Where do the tractor rides leave from?', PLAN_A_TO_F, 3, 'On the other side of the pond, opposite the café: D.'],
    ['Tractor rides leave every ___ minutes', '30|thirty', '"They go every half hour."'],
    ['Why is the picnic area closed?', ['It is being repaired', 'The ground is too wet', 'There are too many visitors', 'Animals are using it'], 1, '"Because the ground is too wet."']],
  'ielts-6-14': [
    ['What is said about the boat trip?', HOTEL_ACTIVITIES, 0, '"You need to put your name down tonight" = book in advance.'],
    ['What is said about the cookery demonstration?', HOTEL_ACTIVITIES, 3, 'It moves from the garden to the dining room because of the rain.'],
    ['What is said about the guided walk?', HOTEL_ACTIVITIES, 2, '"Please leave children under twelve with our childcare team."'],
    ['What is said about the film?', HOTEL_ACTIVITIES, 1, '"You don\'t have to pay for that one."'],
    ['On Sunday, breakfast finishes at ___', '10:30|10.30|ten thirty|half past ten', '"Until ten thirty on Sunday."'],
    ['Beach towels are available from ___', 'reception|the reception', '"Ask at reception rather than taking the ones from your room."']],
  'ielts-6-15': [
    ['Why do the students decide not to go to the beach?', ['It is too far away', 'Too many other groups will be there', 'The weather will be bad', 'They went there last time'], 1, '"The tutor said too many groups are going there."'],
    ['What will they measure?', ['The temperature of the water', 'The depth of the water', 'The speed of the water', 'The colour of the water'], 2, '"Let\'s measure how fast the water moves."'],
    ['Who will borrow the equipment?', TRIP_STUDENTS, 0, 'She asks "Can you borrow the equipment?" and Ben says "Sure."'],
    ['Who will draw the map?', TRIP_STUDENTS, 1, 'Ben asks her, because he "did it last time". She says "No problem."'],
    ['Who will write the introduction?', TRIP_STUDENTS, 2, '"Shall we write that together?" "Good idea."'],
    ['The students will meet on ___', 'Thursday', '"Let\'s meet on Thursday."']],
  'ielts-6-16': [
    ['How did Omar spend most of his time at the museum?', ['Working in the office', 'Dealing with visitors', 'Writing reports', 'Taking photographs'], 1, '"I spent most of my time with visitors."'],
    ['What did Omar find most difficult?', ['The long hours', 'Speaking to large groups', 'Working with his manager', 'Travelling to work'], 1, '"It was speaking in front of big groups." He had expected the hours to be the problem.'],
    ['What helped Omar to improve?', ['Practising with a colleague', 'Taking a course', 'Watching other guides', 'Reading about the museum'], 0, '"My manager suggested practising with a colleague first."'],
    ['What does the tutor say about the report?', ['It is too long', 'It should be organised by topic', 'It needs more dates', 'It is not clear'], 1, '"You need to organise it by topic instead of by date."'],
    ['To use photographs, Omar needs ___ from the museum', 'permission', '"Only if you have permission from the museum."'],
    ['Deadline: the ___', '20th|20|twentieth', '"The deadline is the twentieth."']],
  'ielts-6-17': [
    ['The first chocolate drinks were often mixed with ___', 'chilli|chili|chillies', '"It was bitter, and often mixed with chilli."'],
    ['Cocoa beans were also used as ___', 'money|currency', '"They were also used as money."'],
    ['In Spain, people added honey and ___', 'sugar', '"People began to add honey and sugar."'],
    ['In 1828 an inventor found a way to remove the ___ from the beans', 'fat', '"A way to press the fat out of the beans."'],
    ['The result was a ___ that was cheaper and easier to mix', 'powder', '"The result was a powder."'],
    ['A major problem for farmers today is plant ___', 'disease|diseases', '"One of the biggest problems for farmers is plant disease."']],
  'ielts-6-18': [
    ['Most vertical farms do not use any ___', 'soil', '"Most systems use no soil at all."'],
    ['They can use up to ___ percent less water', '95|ninety-five', '"Up to ninety-five percent less."'],
    ['Farmers do not need ___ because few insects get in', 'pesticides|pesticide', '"Farmers don\'t need pesticides."'],
    ['The main disadvantage is the cost of ___', 'electricity', '"The biggest disadvantage is the cost of electricity."'],
    ['A typical crop is ___', 'lettuce', '"Leafy vegetables such as lettuce."'],
    ['Why is wheat not usually grown in this way?', ['It needs too much light', 'It is too tall', 'It needs soil', 'Nobody wants to buy it'], 0, '"Crops like wheat need far more light."']],

  // ---- 7.0+ ----
  'ielts-7-7': [
    ['Why is the speaker registering?', ['They moved house', 'They have just started at the university', 'Their doctor retired', 'They are visiting'], 1, '"I\'ve just started at the university."'],
    ['Date of birth: ___ November 2005', '9th|9|ninth', '"The ninth of November, two thousand and five."'],
    ['Allergic to: ___', 'penicillin', '"I\'m allergic to penicillin."']],
  'ielts-7-8': [
    ['The boat returns at about ___', '5:30|five thirty|half past five', '"Returns at about five thirty."'],
    ['What must visitors pay extra for?', ['Lunch', 'Drinks', 'The boat', 'A guide'], 1, '"Lunch is included, but drinks are extra."'],
    ['Visitors should bring a warm ___', 'jacket', '"Bring a warm jacket, as it can get windy."']],
  'ielts-7-9': [
    ['Where will the number twelve bus go?', ['It will stop at the hospital', 'It will be extended to the new business park', 'It will be cancelled', 'It will run at night'], 1, 'It currently ends at the hospital and will be extended to serve the new business park.'],
    ['The green line night service will be suspended for ___ weeks', '6|six', '"Suspended for six weeks."'],
    ['Who can get a partial refund?', ['Everyone who uses the green line', 'Holders of monthly passes who apply before the end of the month', 'Students', 'Night workers'], 1, '"Passengers holding monthly passes... provided they apply before the end of the month."']],
  'ielts-7-10': [
    ['Where is the entrance to the walled garden?', ['On the terrace', 'On its eastern side', 'On its northern side', 'Inside the main house'], 1, '"The entrance is on its eastern side, not from the terrace."'],
    ['Where does the right branch of the path lead?', ['Down to the lake', 'Through the woodland to the observatory', 'Back to the house', 'To the ticket office'], 1, 'Left = lake; right = up through the woodland to the observatory.'],
    ['When is the observatory open?', ['Every evening', 'Only on clear evenings', 'Weekends only', 'Daytime only'], 1, '"Only open on clear evenings."']],
  'ielts-7-5': [
    ['What disadvantage of online surveys is mentioned?', ['They are expensive', 'People often don\'t answer honestly', 'They take too long', 'Few people use the internet'], 1, '"People often don\'t answer honestly."'],
    ['What is the advantage of face-to-face interviews?', ['They are quicker', 'They give more detail', 'They reach more people', 'They are cheaper'], 1, '"Would give us more detail."'],
    ['Number of people to interview: about ___', '10|ten', '"Interviews with about ten people."']],
  'ielts-7-6': [
    ['What surprised the second student?', ['House prices fell', 'The local economy grew so quickly', 'Tourists stopped coming', 'Young people moved in'], 1, '"I was surprised that the local economy grew so quickly."'],
    ['Why did young people move away?', ['There were no jobs', 'House prices went up', 'The village was too busy', 'The schools closed'], 1, '"House prices went up, so young people moved away."'],
    ['What is their overall conclusion?', ['Tourism had no benefits', 'The benefits were real but not shared equally', 'Tourism should be banned', 'Everyone benefited equally'], 1, '"The benefits were real, but they weren\'t shared equally."']],
  'ielts-7-1': [
    ['When is the difference in temperature especially large?', ['In summer', 'At night', 'At midday', 'In winter'], 1, '"Particularly at night."'],
    ['Why are cities warmer?', ['Cars produce heat', 'Concrete and asphalt absorb heat and release it slowly', 'There is less wind', 'Buildings block the sun'], 1, 'Materials absorb heat in the day and release it slowly after sunset.'],
    ['Besides cooling buildings, green roofs reduce rainwater ___', 'runoff', '"Reduce rainwater runoff."']],
  'ielts-7-2': [
    ['What was first thought to be the single cause of the decline?', ['Climate change', 'Pesticides', 'Disease', 'Habitat loss'], 1, '"Initially attributed the decline to a single cause, namely pesticides."'],
    ['What do recent studies suggest?', ['Pesticides are the only cause', 'A combination of factors is the biggest threat', 'Bees are recovering', 'Disease is not important'], 1, 'The combination of habitat loss, disease and climate change.'],
    ['What is surprising about urban areas?', ['They have no bees', 'They can support a diverse range of species', 'They cause most of the decline', 'They are too hot for bees'], 1, '"Contrary to expectations, can actually support a surprisingly diverse range of species."']],
  'ielts-7-3': [
    ['According to the theory, sleep helps the brain to ___ memories', 'consolidate', '"Sleep allows the brain to consolidate memories."'],
    ['How much more did participants who slept remember?', ['About 10% more', 'About 20% more', 'About 50% more', 'Twice as much'], 1, '"Roughly twenty percent more."'],
    ['What do critics say?', ['The experiment was faked', 'The effect may be smaller in real life', 'Sleep has no effect', 'More people should be tested'], 1, '"The effect may be smaller in real-life situations."']],
  'ielts-7-4': [
    ['What is a nudge?', ['A law that bans a choice', 'A small change in how choices are presented', 'A financial reward', 'A tax'], 1, 'A change in presentation that influences behaviour "without restricting options".'],
    ['What happens when employees are enrolled in pensions automatically?', ['Most opt out', 'Participation increases dramatically', 'Nothing changes', 'It becomes illegal'], 1, '"Participation increases dramatically, even though people are free to opt out."'],
    ['What do critics question?', ['Whether nudges work', 'Whether it is ethical for governments to steer people', 'The cost of nudges', 'The research methods'], 1, '"Whether it is ethical for governments to steer people in this way."']],
  'ielts-7-11': [
    ['Surname: ___', 'Marlowe', '"M-A-R-L-O-W-E."'],
    ['Date of accident: ___ October', '6th|6|sixth', '"Late on Monday night, the sixth of October."'],
    ['Witness: a security ___', 'guard', '"A security guard did."'],
    ['Damage: back door and one of the ___', 'lights|light', '"The back door won\'t close, and one of the lights is broken." The mirror was fine.'],
    ['Send photographs and repair estimate within ___ days', '14|fourteen', '"Within fourteen days."'],
    ['What is the advantage of using the company\'s garage?', ['The repair is faster', 'The customer saves £200', 'The customer gets a replacement car', 'No photographs are needed'], 1, '"You won\'t have to pay the first two hundred pounds."']],
  'ielts-7-12': [
    ['Vacancy: assistant in the ___ section', 'plant|plants', '"We\'re still looking for someone in the plant section." The café job is filled.'],
    ['Sunday hours: 10 a.m. to ___ p.m.', '4|four|4:00', '"Ten to four on Sundays."'],
    ['Starting pay: £___ an hour', '11.40|11:40|eleven pounds forty|eleven forty', '"It starts at eleven pounds forty an hour." Twelve pounds is the pay after three months.'],
    ['Applicants must have a driving ___', 'licence|license', '"You must have a driving licence."'],
    ['Staff must buy their own ___', 'boots', '"You\'d need to buy your own boots." The jacket and shirt are provided.'],
    ['The referee should be a former ___', 'employer|boss', '"A former employer rather than a friend."']],
  'ielts-7-13': [
    ['Look at the plan. Where will the gallery be?', PLAN_A_TO_F, 0, 'In the north-west corner: A.'],
    ['Look at the plan. Where will the café be?', PLAN_A_TO_F, 3, '"Directly east of the courtyard": D. The north-west corner was the old plan.'],
    ['Look at the plan. Where will the pottery studio be?', PLAN_A_TO_F, 4, 'In the south-west corner: E.'],
    ['Look at the plan. Where will the bookshop be?', PLAN_A_TO_F, 2, 'Between the studio (E) and the gallery (A): C.'],
    ['The courtyard will have a glass ___', 'roof', '"The courtyard in the middle will be given a glass roof."'],
    ['Who is paying for most of the work?', ['Private donors', 'The city council', 'The theatre company', 'Visitors'], 1, '"Most of the money has come from the city council."']],
  'ielts-7-14': [
    ['What is said about the Mill Path?', VALLEY_WALKS, 2, 'It is flat and smooth: "the one I\'d suggest for anyone using a wheelchair".'],
    ['What is said about the Ridge Walk?', VALLEY_WALKS, 0, 'You can see right across to the coast, "which none of the others can match".'],
    ['What is said about the Forest Loop?', VALLEY_WALKS, 1, '"Storm damage has shut the northern section until June."'],
    ['What is said about the Abbey Trail?', VALLEY_WALKS, 3, 'It passes the ruins of a twelfth-century church. It is shorter than people think.'],
    ['Visitors can get a free ___ at the car park', 'map', '"Where you can pick up a free map."'],
    ['Damage to paths should be reported by ___', 'email|e-mail', '"By email rather than by phone."']],
  'ielts-7-15': [
    ['What have the students noticed about most customers?', ['They shop alone', 'They turn right when they enter', 'They pay by card', 'They ask for help'], 1, '"Nearly everyone turns right when they come in."'],
    ['What surprised Tom?', ['How few people used a list', 'How long people stayed', 'How much people spent', 'How busy the shop was'], 0, '"What surprised me was how few of them used a shopping list."'],
    ['What problem did the students have?', ['They were not allowed to film', 'Customers complained', 'Their notes were lost', 'The manager was away'], 0, '"The store manager won\'t let us film."'],
    ['What is the tutor worried about?', ['The notes are not accurate', 'The customers may not be typical', 'The project is too long', 'The shop is too small'], 1, 'They have only been there on weekday mornings, so the customers might not be typical.'],
    ['What does the tutor advise them to do next?', ['Visit the shop at the weekend', 'Find another shop', 'Write the conclusion', 'Buy a better camera'], 0, '"Go back on a Saturday before you draw any conclusions."'],
    ['What does the tutor think about interviewing customers?', ['It is essential', 'It should be done another time', 'It is not allowed', 'It should replace the notes'], 1, '"I\'d leave that for a later project."']],
  'ielts-7-16': [
    ['What do the students say about the book by Harris?', ESSAY_SOURCES, 2, '"It was written before social media even existed."'],
    ['What do the students say about the government report?', ESSAY_SOURCES, 0, '"The tables at the back give exactly the figures we need."'],
    ['What do the students say about the journal article?', ESSAY_SOURCES, 3, 'She read every paragraph three times because of the technical terms.'],
    ['What do the students say about the blog?', ESSAY_SOURCES, 1, '"It\'s completely one-sided."'],
    ['What will the main argument of the essay be?', ['Advertising to children should be banned', 'Advertising needs stricter rules', 'Advertising is harmless', 'Social media should be free of advertising'], 1, 'A ban is "too extreme", so they argue for stricter rules.'],
    ['Why does Jack agree to this argument?', ['It is easier to defend', 'It is more original', 'The tutor suggested it', 'It needs fewer sources'], 0, '"Yes, that\'s easier to defend."']],
  'ielts-7-17': [
    ['Before the 1950s, goods were packed in sacks, barrels and wooden ___', 'crates|crate', '"In sacks, barrels and wooden crates."'],
    ['___ was a constant problem in the ports', 'theft', '"Theft was a constant problem in the ports."'],
    ['Malcolm McLean owned a ___ company', 'trucking|truck', '"The owner of a trucking company."'],
    ['The cost of loading a ton of cargo fell to ___ cents', '16|sixteen', '"From almost six dollars to just sixteen cents."'],
    ['The system worked because of a standard ___', 'size', '"Agreement on a standard size."'],
    ['Many older ports declined because the ___ was not deep enough', 'water', '"Because the water was not deep enough for the new ships."']],
  'ielts-7-18': [
    ['A language is endangered when ___ no longer learn it at home', 'children', '"When children no longer learn it at home."'],
    ['Parents often want better ___ prospects for their children', 'job', '"They believe it offers better job prospects."'],
    ['When a language dies, local ___ is lost', 'knowledge', '"A great deal of local knowledge disappears with the language."'],
    ['For example, the names and medical uses of ___', 'plants|many plants', 'Many plants "have names and medical uses that were never written down".'],
    ['What were "language nests"?', ['Online courses for adults', 'Nurseries where older speakers cared for children', 'Recordings of old stories', 'Villages where only one language was allowed'], 1, '"Nurseries known as language nests, where older speakers looked after young children."'],
    ['Apps are useful for learning ___, but cannot replace conversation', 'vocabulary', '"Apps make it easy to learn vocabulary."']],

  // ---- 8.0+ ----
  'ielts-8-1': [
    ['Name on agreement: ___', 'Keane', '"Keane, K-E-A-N-E."'],
    ['Flat number: ___', '40|forty', '"It was fourteen, but we\'ve since moved upstairs to number forty."'],
    ['Likely cause of the problem: the ___', 'pump', '"That sounds like the pump rather than the boiler."'],
    ['Engineer will come on Friday at ___', '3:15|3.15|quarter past three|three fifteen', '"The latest slot I have is quarter past three."'],
    ['Before the visit: clear the ___', 'cupboard', '"Just clear the cupboard so that he can get to the boiler."'],
    ['Charge for a missed appointment: £___', '35|thirty-five', '"A fee of thirty-five pounds." The repair itself is free.']],
  'ielts-8-2': [
    ['Occasion: a ___ dinner', 'retirement', '"I\'m organising a retirement dinner."'],
    ['Date: ___ October', '16th|16|sixteenth', 'The second is gone and they are closed on the ninth: "The sixteenth it is, then."'],
    ['Room: the ___ Room', 'Garden', 'The Library only seats fifty, and there may be fifty-four guests.'],
    ['One guest is allergic to ___', 'nuts|nut', '"One has a serious nut allergy."'],
    ['Guests may not bring ___', 'candles|candle', '"What we don\'t allow is candles." A cake is fine.'],
    ['Deposit: ___ percent', '20|twenty', '"With a deposit of twenty percent."']],
  'ielts-8-3': [
    ['Participants must complete a ___ every morning', 'diary', '"A short diary that you fill in at home."'],
    ['No coffee after ___ before each night in the laboratory', 'midday|noon|12|12 o\'clock', '"Give it up from midday before each night here."'],
    ['Bonus for completing the study: £___', '30|thirty', '"A bonus of thirty if you complete all three." Forty pounds is the payment per night.'],
    ['Participants may bring their own ___', 'pillow', '"Your own pillow, if you like."'],
    ['Results will be available in ___', 'February', '"Not until the whole study finishes, in February."'],
    ['First step: complete a health ___', 'questionnaire', '"I\'ll email you a health questionnaire now."']],
  'ielts-8-4': [
    ['Look at the plan. Where is the herb garden?', PLAN_A_TO_H, 5, 'West of the fountain: F.'],
    ['Look at the plan. Where is the sculpture lawn?', PLAN_A_TO_H, 3, 'Between the fountain and the Palm House: D.'],
    ['Look at the plan. Where is the alpine house?', PLAN_A_TO_H, 4, 'It has been rebuilt to the east of the lawn: E.'],
    ['Look at the plan. Where is the education centre?', PLAN_A_TO_H, 1, 'Where the alpine house used to be, in the far north-east corner: B.'],
    ['Look at the plan. Where is the tea room?', PLAN_A_TO_H, 7, 'In the opposite corner (south-west), next to the main gate: H.'],
    ['What are visitors to the Palm House advised to do?', ['Book in advance', 'Leave their coats outside', 'Arrive before midday', 'Bring some water'], 1, 'It is kept at twenty-eight degrees, "so you may want to leave your coats in the lockers".']],
  'ielts-8-5': [
    ['What happened to the Repair Café?', GRANT_RESULTS, 2, 'It was meant to teach repairs but "has quietly become a social club".'],
    ['What happened to the Canal Clean-up?', GRANT_RESULTS, 0, 'They hoped for two tonnes and "pulled out nearly five".'],
    ['What happened to the Skate Park?', GRANT_RESULTS, 3, '"A dispute over who owns the land has only just been settled in court."'],
    ['What happened to the Memory Project?', GRANT_RESULTS, 1, '"The budget was gone by August."'],
    ['What has the Fund learned?', ['Large grants work best', 'Small grants given early are more useful', 'Fewer projects should be supported', 'Projects need professional staff'], 1, '"Small sums given early do more good than large ones given late."'],
    ['The Fund would especially like applications about ___ in the villages', 'transport|transportation', '"Groups working on transport in the villages."']],
  'ielts-8-6': [
    ['The scheme will start with ___ bikes', '300|three hundred', '"Three hundred electric bikes." The council had promised double that.'],
    ['The first ___ minutes are free', '20|twenty', '"The first twenty minutes cost nothing."'],
    ['What did most people complain about in the trial?', ['The quality of the bikes', 'Being charged after they thought the trip was over', 'Problems with the phone app', 'The number of stands'], 1, '"Being billed for journeys people thought they\'d finished."'],
    ['What is said about helmets?', ['They are required by law', 'They are advised but not provided', 'They can be hired for a small fee', 'They are only for under-eighteens'], 1, 'They "aren\'t supplied", but the organisers "strongly recommend" them.'],
    ['To show that a bike is damaged, turn its ___ backwards', 'saddle|seat', '"Turn the saddle round to face backwards."'],
    ['Where will the scheme be extended first?', ['To the city centre', 'To the university campus', 'To the railway station', 'To the suburbs'], 1, '"To the university campus before any other district."']],
  'ielts-8-7': [
    ['What is Nadia worried about?', ['They have not read enough', 'Their question is too general', 'Their deadline is too early', 'Their topic is not original'], 1, '"I\'m beginning to wonder whether our question is too broad."'],
    ['Why did Luke want to study output?', ['It is easy to measure', 'It matters most to companies', 'The tutor suggested it', 'It has been neglected'], 0, '"Since it\'s the easiest to measure."'],
    ['According to Nadia, what is the weakness of existing studies?', ['They are out of date', 'They cover too short a time', 'They ignore workers\' health', 'They use too few people'], 1, '"Nearly all the studies last an hour or less."'],
    ['What is the tutor\'s criticism of their method?', ['There are too many participants', 'All participants work for one company', 'The participants are not paid', 'The participants know the aim'], 1, 'The results "may reflect that company rather than offices in general".'],
    ['What will the students probably do?', ['Include another company', 'Change the topic', 'Interview the managers', 'Reduce the number of participants'], 0, '"Could we add a second firm?" "That would go a long way towards solving it."'],
    ['What should they do with the section on office design?', ['Make it longer', 'Remove it', 'Move it to the beginning', 'Rewrite it'], 1, '"Do cut the section on office design. It\'s well written, but it belongs in another essay."']],
  'ielts-8-8': [
    ['Why did the electric scooter fail?', PRODUCT_FAILURES, 3, 'The batteries were not ready: "They should have waited three years." The figures do not support the price theory.'],
    ['Why did the video phone fail?', PRODUCT_FAILURES, 0, '"It just cost as much as a small car."'],
    ['Why did the smart fridge fail?', PRODUCT_FAILURES, 1, '"Most buyers thought it could order food by itself. It couldn\'t."'],
    ['Why did the folding keyboard fail?', PRODUCT_FAILURES, 2, '"Hardly anyone knew it was on the market."'],
    ['How will the students begin their presentation?', ['With a list of mistakes', 'By disagreeing with their textbook', 'By showing an advert', 'With a question for the tutor'], 1, 'Their finding is "the opposite of what our textbook claims. Let\'s open with that."'],
    ['How will they end it?', ['With a summary', 'With an activity for the class', 'With a short film', 'With a new product of their own'], 1, '"What if we ask the class to work out how to save one of the products?"']],
  'ielts-8-9': [
    ['Which part of the chapter did Daniel expect to be weak?', ['The interviews', 'The introduction', 'The maps', 'The conclusion'], 0, '"I was convinced the interviews had let it down."'],
    ['What is the tutor\'s main criticism?', ['The section on costs is too technical', 'Official figures are accepted without question', 'There are too many interviews', 'The topic is too local'], 1, '"You present the council\'s figures as if they were beyond question."'],
    ['The council\'s figures do not include ___', 'maintenance|maintenance costs', '"They leave out maintenance."'],
    ['The engineers\' reports are kept in the city ___', 'archive|archives', '"They\'re in the city archive, not online."'],
    ['How should Daniel change the conclusion?', ['Make it shorter', 'State his opinion more confidently', 'Add more statistics', 'Include other views'], 1, 'It is "timid": "You\'ve earned the right to say what you think, so say it."'],
    ['Daniel should decide on the ___ last', 'title', '"Leave the title until last."']],
  'ielts-8-10': [
    ['Boredom can be seen as a failure of ___', 'attention', '"A failure of attention", not "a lack of things to do".'],
    ['Like ___, it is a signal that something must change', 'pain', '"It works rather like pain."'],
    ['In a 2014 study, people could give themselves an electric ___', 'shock', '"A button that gave them a mild electric shock."'],
    ['Some critics say that the ___ was too small', 'sample', '"Some have objected that the sample was small."'],
    ['In another experiment, people copied ___ before a creative task', 'numbers|telephone numbers|phone numbers', '"Copying numbers from a telephone directory."'],
    ['A wandering mind can make unexpected ___', 'connections|connection', '"Wandering leads to unexpected connections."']],
  'ielts-8-11': [
    ['The Romans transported volcanic ___ over long distances', 'ash', '"Volcanic ash, which the Romans transported over great distances."'],
    ['In seawater it forms ___, which make the structure stronger', 'crystals|crystal', '"It forms crystals that actually strengthen the structure."'],
    ['White lumps were once blamed on careless ___', 'mixing', '"Previously written off as a sign of careless mixing."'],
    ['When water enters a crack, lumps of ___ dissolve and fill it', 'lime', '"Small white lumps of lime."'],
    ['Roman concrete is unsuitable for skyscrapers because it contains no ___', 'steel', '"It contains no steel, so it would be useless for a skyscraper."'],
    ['Where is it most likely to be used today?', ['In sea defences', 'In private houses', 'In road surfaces', 'In temporary buildings'], 0, '"The likeliest applications are sea defences."']],
  'ielts-8-12': [
    ['The direction that a bird flies in is ___', 'inherited|genetic', '"The direction of the journey, it seems, is inherited."'],
    ['By day, birds use the sun and an internal ___', 'clock', '"Correcting for its movement with an internal clock."'],
    ['In one experiment, birds were raised in a ___', 'planetarium', '"Birds raised in a planetarium."'],
    ['Birds may detect the magnetic field with a protein in the ___', 'eye|eyes', '"A protein in the eye."'],
    ['Birds can be confused by electronic ___ in cities', 'noise', '"Electronic noise in cities has been shown to confuse them."'],
    ['Collisions can be reduced by switching off the ___ in tall buildings', 'lights|light', '"Simply switching off the lights in tall buildings."']]
});
}
