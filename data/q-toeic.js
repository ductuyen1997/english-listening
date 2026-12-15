// TOEIC — comprehension questions for "Answer questions" mode.
// Format: lessonId: [[question, [options], correct option index, why, [first, last]], ...]
// [first, last] is optional: the sentences (counted from 0) to play with the question's own play button.
{
// As in the real test, the options of Parts 1 and 2 are only spoken, never printed.
const PHOTO = 'Look at the photo. Which statement describes it?';
const STATEMENTS = ['Statement 1', 'Statement 2', 'Statement 3', 'Statement 4'];
const RESPOND = 'Listen to the question, then choose the best response.';
const RESPONSES = ['Response 1', 'Response 2', 'Response 3'];
addQuestions({
  // ---- 500+ ----
  'toeic-500-5': [
    [PHOTO, STATEMENTS, 1, 'She is typing on a laptop. The cup is only on the desk.']],
  'toeic-500-8': [
    [PHOTO, STATEMENTS, 2, 'He is carrying a stack of boxes. The steps are there, but nobody is sitting on them.']],
  'toeic-500-9': [
    ['How does the second speaker want the coffee?', ['Black', 'With a little milk', 'With sugar', 'They don\'t want coffee'], 1, '"Yes, please, with a little milk."'],
    ['How often does the shuttle bus run?', ['Every five minutes', 'Every fifty minutes', 'Every fifteen minutes', 'Twice a day'], 2, '"Every fifteen minutes." Fifteen and fifty sound alike: listen for the stress on -TEEN.'],
    ['Is the seat free?', ['Yes, the person can sit there', 'No, someone is sitting there', 'They are not sure', 'It is reserved for later'], 0, '"No, go ahead" means the seat is not taken.']],
  'toeic-500-10': [
    ['Where should the boxes go?', ['In the storage room', 'By the front desk', 'In the manager\'s office', 'Next to the elevator'], 1, '"Just leave them by the front desk."'],
    ['When does the sales meeting start?', ['Before lunch', 'At nine o\'clock', 'Right after lunch', 'Tomorrow morning'], 2, '"Right after lunch, I think."'],
    ['Who ordered the new chairs?', ['The sales team', 'The office manager', 'The second speaker', 'Nobody knows'], 1, '"The office manager did."']],
  'toeic-500-3': [
    ['Where is the meeting room?', ['On the second floor', 'On the third floor, next to the elevator', 'Next to the reception desk', 'On the ground floor'], 1, '"It\'s on the third floor, next to the elevator."'],
    ['What time is the meeting now?', ['Two o\'clock', 'Three o\'clock', 'Four o\'clock', 'It was cancelled'], 1, 'It was moved from two to three.'],
    ['Why was the meeting moved?', ['The room was busy', 'The manager is running late', 'The elevator is broken', 'Some people are sick'], 1, '"...because the manager is running late."']],
  'toeic-500-4': [
    ['What is the problem?', ['The printer is broken', 'The printer is out of paper', 'The storage room is locked', 'Tom is late'], 1, '"The printer on our floor is out of paper again."'],
    ['Why is there no paper?', ['Someone took it all', 'The supply order didn\'t arrive', 'The order was cancelled', 'The budget ran out'], 1, '"The supply order didn\'t arrive this morning."'],
    ['What will Tom do next?', ['Call the supplier', 'Order more paper', 'Check the storage room', 'Fix the printer'], 2, '"There\'s a box on the bottom shelf. I\'ll go and check."']],
  'toeic-500-7': [
    ['How many people is the table for?', ['Two', 'Four', 'Six', 'Seven'], 2, '"A table for six people."'],
    ['When does the caller want to eat?', ['Friday at about seven', 'Friday at six', 'Saturday at seven', 'Thursday evening'], 0, '"This Friday evening... Around seven." Six is the number of people, not the time.'],
    ['What special request does the caller make?', ['A quiet corner', 'A table by the window', 'A birthday cake', 'Parking'], 1, '"Could we have a table by the window?"']],
  'toeic-500-1': [
    ['Where is flight 208 going?', ['Sydney', 'Singapore', 'Seoul', 'Shanghai'], 1, '"Flight 208 to Singapore."'],
    ['Which gate is the flight boarding at?', ['Gate 4', 'Gate 14', 'Gate 40', 'Gate 208'], 1, '"Now boarding at gate 14."'],
    ['Who may board first?', ['Business class passengers', 'Elderly passengers', 'Passengers with small children', 'Crew members'], 2, '"Passengers with small children may board first."']],
  'toeic-500-2': [
    ['Who is Karen?', ['A doctor', 'Someone from a dental clinic', 'A hotel receptionist', 'A friend'], 1, '"This is Karen from Bright Dental Clinic."'],
    ['When is the appointment?', ['Wednesday at ten thirty', 'Thursday at ten thirty', 'Thursday at two thirty', 'Tuesday at ten'], 1, '"On Thursday at ten thirty."'],
    ['What should the listener do to change the time?', ['Send an email', 'Call back before Wednesday', 'Come to the clinic', 'Call on Thursday'], 1, '"Please call us back before Wednesday."']],
  'toeic-500-6': [
    ['Which train is delayed?', ['The 8:15 to Boston', 'The 8:50 to Boston', 'The 8:15 from Boston', 'The 9:15 to Boston'], 0, '"The 8:15 train to Boston is delayed."'],
    ['When is the train expected?', ['In about ten minutes', 'In about twenty minutes', 'In an hour', 'Tomorrow'], 1, '"In about twenty minutes."'],
    ['What caused the delay?', ['Bad weather', 'A signal problem', 'A broken train', 'Too many passengers'], 1, '"Because of a signal problem near Central Station."']],
  'toeic-500-11': [
    [PHOTO, STATEMENTS, 3, 'Both men are sitting at a table. The glasses and the window are only in the background.']],
  'toeic-500-12': [
    [PHOTO, STATEMENTS, 0, 'She is holding an open book. The flowers and the shelves are there, but she is not touching them.']],
  'toeic-500-13': [
    [RESPOND, RESPONSES, 1, '"Where" asks for a place: "Across from the post office."', [0, 3]],
    [RESPOND, RESPONSES, 2, '"When" asks for a time: "Tomorrow afternoon." "By air mail" answers "how".', [4, 7]],
    [RESPOND, RESPONSES, 0, '"Who" asks for a person: "Ms. Rivera is." "In room twelve" answers "where".', [8, 11]]],
  'toeic-500-14': [
    [RESPOND, RESPONSES, 0, '"Sure" accepts the request. The other two only repeat the idea of a table.', [0, 3]],
    [RESPOND, RESPONSES, 1, '"Yes, I sent it last night" means it is finished. "Reporter" only sounds like "report".', [4, 7]],
    [RESPOND, RESPONSES, 2, '"I\'d love to" accepts the invitation.', [8, 11]]],
  'toeic-500-15': [
    [RESPOND, RESPONSES, 0, '"How much" asks for a price: "forty dollars".', [0, 3]],
    [RESPOND, RESPONSES, 2, 'A choice between two drinks: "Coffee would be great."', [4, 7]],
    [RESPOND, RESPONSES, 1, 'The elevator is broken, so the solution is to take the stairs.', [8, 11]]],
  'toeic-500-16': [
    ['Where most likely are the speakers?', ['At a hotel', 'At an airport', 'At a bus station', 'At a post office'], 1, 'They talk about a flight that landed and a missing suitcase. The hotel is where the bag will be sent.'],
    ['What happened to the woman\'s suitcase?', ['It was damaged', 'It was stolen', 'It was put on a later flight', 'Another passenger took it'], 2, '"Your bag was put on a later flight."'],
    ['What does the man ask the woman to do?', ['Complete a form', 'Show her passport', 'Come back at six', 'Call the airline'], 0, '"Please fill out this form with your phone number."']],
  'toeic-500-17': [
    ['Where does the man most likely work?', ['At a bus company', 'At a car repair shop', 'At a car rental office', 'At a parking garage'], 1, 'He changed the tires and found a problem with the brakes.'],
    ['What does the man say about the brakes?', ['They are brand new', 'They should be fixed soon', 'They cost eight dollars', 'They will take two days to fix'], 1, '"You should fix it soon." It will cost eighty dollars, not eight.'],
    ['How will the woman go to work tomorrow?', ['By car', 'By bus', 'By taxi', 'On foot'], 1, '"I\'ll take the bus to work tomorrow, then."']],
  'toeic-500-18': [
    ['Where is the announcement being made?', ['At a bakery', 'At a supermarket', 'At a library', 'At a bank'], 1, '"Attention, shoppers." Bread and cakes are only some of the things it sells.'],
    ['What is half price this evening?', ['Baked goods', 'Shopping bags', 'Drinks', 'Membership cards'], 0, '"All bread and cakes are half price." "Baked goods" is another way to say it.'],
    ['What will be different tomorrow?', ['The store will be closed', 'The store will open earlier', 'Prices will go up', 'A new store will open'], 1, '"We will open at eight, one hour earlier than usual."']],
  'toeic-500-19': [
    ['Look at the graphic. Which class will be held at 11:00?', ['Welcome', 'Computer skills', 'Customer service', 'Safety'], 3, 'Customer service moves to one o\'clock, and safety "will take its place before lunch".'],
    ['Why was the schedule changed?', ['A room is not available', 'A teacher will be late', 'A computer is broken', 'Lunch will be early'], 1, '"Mr. Lopez is stuck in traffic."'],
    ['What are the listeners asked to do?', ['Pay for lunch', 'Turn off their phones', 'Write their names on a list', 'Move to the cafeteria'], 2, '"Please write your name on the list by the door."']],

  // ---- 700+ ----
  'toeic-700-8': [
    [PHOTO, STATEMENTS, 1, 'The man is gesturing toward the projector screen. He is alone, so nobody is leaving.']],
  'toeic-700-9': [
    [PHOTO, STATEMENTS, 0, 'No people are visible, so any statement with people or "is being" + action is wrong.']],
  'toeic-700-3': [
    ['Why wasn\'t the shipment delivered?', ['The truck broke down', 'There was a problem with customs paperwork', 'The address was wrong', 'It was never ordered'], 1, '"A problem with the customs paperwork."'],
    ['Who will probably take over the Henderson account?', ['Henderson', 'Lisa', 'The first speaker', 'A new hire'], 1, '"Probably Lisa, since she\'s worked with them before."'],
    ['Why does the second speaker prefer a video call?', ['It is cheaper', 'They are out of the office all week', 'The office is being repaired', 'They are sick'], 1, '"I\'m out of the office all week."']],
  'toeic-700-10': [
    ['What does the reply "The session ends at eleven thirty" suggest?', ['Lunch is not needed', 'Lunch should be ordered early', 'The session will be longer', 'The session is cancelled'], 0, 'An indirect answer: it finishes before lunchtime, so there is no need to order lunch.'],
    ['Why can\'t the meeting be moved to Thursday?', ['The room is booked', 'The second speaker is on vacation', 'The client is busy', 'Thursday is a holiday'], 1, '"I\'m on vacation the rest of the week."'],
    ['Has the client signed the contract?', ['Yes, this morning', 'Not yet, probably after Jenna\'s meeting today', 'No, they refused', 'Yes, Jenna signed it'], 1, 'Indirect answer: Jenna meets them this afternoon, so it is not signed yet.']],
  'toeic-700-1': [
    ['What are the speakers discussing?', ['Hiring plans', 'Second-quarter sales figures', 'A new product', 'Office supplies'], 1, '"The sales figures for the second quarter."'],
    ['What problem does the second speaker mention?', ['Revenue fell', 'Shipping costs went up', 'A client left', 'The report is late'], 1, 'Revenue is up 8%, "but our shipping costs went up too."'],
    ['What will the second speaker do before Monday?', ['Call the shipping company', 'Prepare some slides', 'Cancel the meeting', 'Write a budget'], 1, '"I\'ll put together a few slides before then."']],
  'toeic-700-4': [
    ['What did the second speaker want in a candidate?', ['More experience', 'Stronger marketing skills', 'Design skills', 'A lower salary'], 1, '"I was hoping for someone with stronger marketing skills."'],
    ['What impressed the first speaker?', ['Her references', 'Her design portfolio', 'Her sales numbers', 'Her presentation'], 1, '"Her design portfolio was impressive."'],
    ['What will they ask the candidate to do?', ['Send her portfolio', 'Present a campaign idea at a second interview', 'Take a skills test', 'Start next week'], 1, '"Invite her back for a second interview and ask her to present a campaign idea."']],
  'toeic-700-7': [
    ['What are the speakers choosing?', ['A hotel for a holiday', 'A conference venue', 'An airline', 'A caterer'], 1, 'They are comparing two venues.'],
    ['What advantage does the convention center have?', ['It is cheaper', 'It has more space for booths', 'It is near the airport', 'It has better food'], 1, 'The convention center has more space; the hotel is closer to the airport.'],
    ['Why do they choose the hotel?', ['Most guests are flying in', 'It has more space', 'It is newer', 'Their boss prefers it'], 0, '"Most of our guests are flying in, so let\'s go with the hotel."']],
  'toeic-700-2': [
    ['What event is taking place?', ['A product launch', 'An annual sales conference', 'A training course', 'A trade fair'], 1, '"Welcome to the annual sales conference."'],
    ['When will the keynote speech start?', ['At ten o\'clock', 'At eleven o\'clock', 'After lunch', 'It was cancelled'], 1, '"Pushed back to eleven o\'clock."'],
    ['Why has the lunch location changed?', ['The garden is being repaired', 'The weather', 'More people came', 'The main hall was free'], 1, '"...instead of the garden, due to the weather."']],
  'toeic-700-5': [
    ['Why is the order delayed?', ['A machine broke down at the factory', 'The boxes were damaged', 'A driver was sick', 'The order was wrong'], 0, '"Our factory had a machine breakdown."'],
    ['What does Raj offer?', ['A discount', 'Half the order on Thursday, the rest next week', 'A full refund', 'Delivery by another company'], 1, '"Half of the order on Thursday and the rest early next week."'],
    ['What does Raj ask the listener to do?', ['Send a new order', 'Call him back', 'Pick up the boxes', 'Pay in advance'], 1, '"Please call me back to let me know if that works for you."']],
  'toeic-700-6': [
    ['Who is Maria?', ['A factory worker', 'The tour guide', 'The factory owner', 'A visitor'], 1, '"I\'m Maria, and I\'ll be your guide today."'],
    ['What must visitors wear?', ['Helmets and boots', 'Hairnets and gloves', 'Masks', 'Name badges'], 1, '"Please wear the hairnets and gloves."'],
    ['What will visitors receive at the end?', ['A discount coupon', 'A free sample box', 'A certificate', 'A recipe book'], 1, '"You\'ll each receive a free sample box."']],
  'toeic-700-11': [
    [PHOTO, STATEMENTS, 2, 'One bicycle is standing next to a building. There are no people, so "is riding" and "is being filled" are wrong.']],
  'toeic-700-12': [
    [PHOTO, STATEMENTS, 3, 'The three workers are walking the same way. They are wearing their helmets, not taking them off.']],
  'toeic-700-13': [
    [RESPOND, RESPONSES, 0, 'They had lunch together, so they have met. "Account" only sounds like "accountant".', [0, 3]],
    [RESPOND, RESPONSES, 1, '"How do I" asks for a method: fill out the form.', [4, 7]],
    [RESPOND, RESPONSES, 2, 'The statement describes a problem, and the response offers a solution.', [8, 11]]],
  'toeic-700-14': [
    [RESPOND, RESPONSES, 2, '"Either one is fine" accepts both choices.', [0, 3]],
    [RESPOND, RESPONSES, 0, 'An indirect answer: "I have to finish the budget first" means "maybe, if I finish in time".', [4, 7]],
    [RESPOND, RESPONSES, 1, '"Didn\'t you get the email?" suggests that the date is in the email.', [8, 11]]],
  'toeic-700-15': [
    [RESPOND, RESPONSES, 1, '"For a staff training event" gives the reason. "Close" and "clothes" only sound like "closed".', [0, 3]],
    [RESPOND, RESPONSES, 2, '"Minutes" are meeting notes, and they are not ready yet.', [4, 7]],
    [RESPOND, RESPONSES, 0, '"Who" asks for a person: Kevin.', [8, 11]]],
  'toeic-700-16': [
    ['Where do the speakers most likely work?', ['At an airline', 'At an online store', 'At a software company', 'At a fitness center'], 1, 'They discuss orders, running shoes in stock and their website.'],
    ['What does the man mean when he says, "The spring sale really took off"?', ['The sale has ended', 'The sale was very successful', 'The sale was cancelled', 'The sale started late'], 1, 'So many orders came in that the running shoes are sold out.'],
    ['What does the man suggest?', ['Offering free shipping', 'Extending the sale', 'Hiring a programmer', 'Raising prices'], 0, '"Why don\'t we offer them free shipping on their next order?"']],
  'toeic-700-17': [
    ['What is the woman organizing?', ['A seminar', 'A job interview', 'A wedding', 'A concert'], 0, '"I\'d like to rent a room for a seminar."'],
    ['Look at the graphic. Which room will the woman rent?', ['Rose', 'Lily', 'Maple', 'Oak'], 2, 'The room for twenty (Lily) would be tight, so she takes "one size up": Maple, with 35 seats.'],
    ['What will the woman do this afternoon?', ['Visit the building', 'Pay a deposit', 'Call the guests', 'Borrow a projector'], 1, 'She needs to pay a deposit: "I\'ll transfer the money this afternoon."']],
  'toeic-700-18': [
    ['What is causing the delays?', ['A car accident', 'A sports event', 'Road repairs', 'A broken traffic light'], 2, '"Crews are repaving two lanes." The stadium is only used to describe the place.'],
    ['Why was the work not finished on time?', ['The weather was bad', 'Some workers were sick', 'Materials arrived late', 'The plans changed'], 0, '"Heavy rain slowed things down."'],
    ['What will the listeners hear next?', ['An interview', 'Some music', 'A weather forecast', 'Business news'], 2, '"The weather forecast is coming up next."']],
  'toeic-700-19': [
    ['What is the speaker announcing?', ['A change in pay', 'A new scheduling tool', 'A new manager', 'Longer opening hours'], 1, '"We\'ll be using a new app to schedule your shifts."'],
    ['What does the speaker imply when he says, "it takes about a minute"?', ['The meeting will be short', 'The app is easy to use', 'The download is slow', 'He is in a hurry'], 1, 'He compares it with the old system, which people found complicated.'],
    ['What are the listeners asked to do before Friday?', ['Install an app', 'Choose their holidays', 'Call human resources', 'Return their uniforms'], 0, '"Please download it before Friday."']],

  // ---- 850+ ----
  'toeic-850-6': [
    [PHOTO, STATEMENTS, 0, '"has been propped" describes a state; no one is in the picture, so actions are wrong, and the shelves are full.']],
  'toeic-850-8': [
    [PHOTO, STATEMENTS, 1, 'A forklift is a vehicle: the correct answer uses a general word for it. The boxes are neatly stacked, not scattered.']],
  'toeic-850-9': [
    ['What does "Marketing hasn\'t finished their estimates yet" suggest?', ['Send the proposal now', 'Wait for the final numbers', 'Marketing will send it', 'The proposal is cancelled'], 1, 'Indirect answer: the numbers are not ready, so wait.'],
    ['Did the new printer arrive?', ['No, it was delayed', 'Yes, but it is not set up yet', 'Yes, and it is working', 'It was returned'], 1, '"It\'s still in the box" = it arrived but has not been unpacked.'],
    ['Where is the updated sales report?', ['On the shared drive', 'Kenji probably has it', 'In the storage room', 'It hasn\'t been written'], 1, '"Kenji was just looking at it."']],
  'toeic-850-10': [
    ['Why aren\'t the brochures printed?', ['The printer is broken', 'The designer is still changing the cover', 'They were cancelled', 'The budget wasn\'t approved'], 1, '"The designer is still making changes to the cover."'],
    ['Who will lead the training while Maria is away?', ['Maria', 'The second speaker', 'It hasn\'t been decided', 'Nobody, it is cancelled'], 2, '"That hasn\'t been decided yet."'],
    ['Has the second speaker reviewed the budget proposal?', ['Yes, completely', 'Partly: they are halfway through', 'No, not at all', 'They lost it'], 1, '"I\'m halfway through it."']],
  'toeic-850-2': [
    ['What did the legal team flag?', ['Prices', 'Clauses about liability', 'The delivery address', 'The vendor\'s name'], 1, '"A couple of clauses, mostly around liability."'],
    ['What do they want the late-delivery penalty capped at?', ['Five percent', 'Fifteen percent', 'Fifty percent', 'Ten percent'], 0, '"Capped at five percent."'],
    ['When do they hope to sign the revised draft?', ['Today', 'By Friday', 'Next month', 'After the vendor visits'], 1, '"Can we get the revised draft signed off by Friday?"']],
  'toeic-850-5': [
    ['Why might the launch be delayed?', ['Low demand', 'A defect in the charging case', 'A price dispute', 'A shipping strike'], 1, '"The supplier found a defect in the charging case."'],
    ['What is the risk of a three-week delay?', ['Missing the holiday shopping season', 'Losing the supplier', 'Higher prices', 'Bad reviews'], 0, '"...which means we\'d miss the holiday shopping season."'],
    ['What will the second speaker do?', ['Contact the supplier', 'Run the numbers and report tomorrow', 'Cancel the launch', 'Open an online store'], 1, '"I\'ll run the numbers and get back to everyone tomorrow."']],
  'toeic-850-7': [
    ['What is wrong with the invoice?', ['The price is wrong', 'It charges for fifty units but forty were received', 'It has the wrong address', 'It was sent twice'], 1, '"Charged for fifty units, but we only received forty."'],
    ['What happened to the missing ten units?', ['They were lost', 'They were put on back order', 'They were damaged', 'They were sent to another customer'], 1, '"The remaining ten units were put on back order."'],
    ['What will the caller receive?', ['A refund', 'A corrected invoice by the end of the day', 'The ten units tomorrow', 'A discount'], 1, '"You\'ll have it by the end of the day."']],
  'toeic-850-1': [
    ['What did Harlow Motors announce?', ['A new electric car', 'It will close two regional factories', 'A merger', 'Record profits'], 1, '"It will close two of its regional factories."'],
    ['Which reason is given?', ['Rising material costs', 'A strike', 'New regulations', 'Falling stock prices'], 0, 'Rising material costs and a shift in demand toward electric vehicles.'],
    ['What will happen to most affected employees?', ['They will lose their jobs', 'They will be offered positions at the main plant', 'They will retire early', 'They will work from home'], 1, '"Most will be offered positions at its main plant."']],
  'toeic-850-3': [
    ['What has changed?', ['The phone number', 'The office hours', 'The rent', 'The office address'], 1, '"Our office hours have changed": eight to six on weekdays.'],
    ['Why would a caller press one?', ['To pay rent', 'To report an urgent maintenance issue', 'To renew a lease', 'To speak to a manager'], 1, 'Press one for urgent maintenance such as a water leak or power outage.'],
    ['What should callers with lease questions do?', ['Press two', 'Stay on the line', 'Call back later', 'Send an email'], 1, '"For questions about rent payments or lease renewals, please stay on the line."']],
  'toeic-850-4': [
    ['What is the announcement about?', ['A new office', 'A merger with Northgate Logistics', 'Job cuts', 'A new manager'], 1, '"We\'ve reached an agreement to merge with Northgate Logistics."'],
    ['What must happen before the deal is final?', ['A staff vote', 'Approval from regulators', 'A new contract', 'Payment'], 1, '"Pending approval from regulators."'],
    ['What are employees encouraged to do?', ['Apply for new roles', 'Attend question-and-answer sessions', 'Contact Northgate', 'Read a report'], 1, '"I\'d encourage everyone to attend" the Q&A sessions next week.']],
  'toeic-850-11': [
    [PHOTO, STATEMENTS, 2, 'Four lamps hang above the counter. The man is wearing his apron, not hanging it up, and the plates are neatly stacked.']],
  'toeic-850-12': [
    [PHOTO, STATEMENTS, 3, 'There is sauce and a jar on the table. No one is in the picture, so nobody is painting or clearing dishes.']],
  'toeic-850-13': [
    [RESPOND, RESPONSES, 1, 'It corrects the date: the audit is now at the end of the month.', [0, 3]],
    [RESPOND, RESPONSES, 0, 'The speaker doesn\'t know and suggests who to ask. "Permitted" only sounds like "permits".', [4, 7]],
    [RESPOND, RESPONSES, 2, 'It offers a solution to the problem with the attachment.', [8, 11]]],
  'toeic-850-14': [
    [RESPOND, RESPONSES, 0, 'A higher rent is an indirect way of saying "let\'s look for another space".', [0, 3]],
    [RESPOND, RESPONSES, 2, 'It suggests where to find the answer: in the report.', [4, 7]],
    [RESPOND, RESPONSES, 1, 'It can\'t be announced until the board approves it.', [8, 11]]],
  'toeic-850-15': [
    [RESPOND, RESPONSES, 2, '"How come" means "why": the reason is a job fair.', [0, 3]],
    [RESPOND, RESPONSES, 1, '"Not with our current budget" = no, we can\'t afford it.', [4, 7]],
    [RESPOND, RESPONSES, 0, '"I have a few minutes now" agrees to the request.', [8, 11]]],
  'toeic-850-16': [
    ['What problem do the men mention?', ['The floor was damaged', 'Some lights have not arrived', 'An electrician is sick', 'An inspection was failed'], 1, '"The light fixtures are being held up at customs." The inspection has not happened yet.'],
    ['Why does the woman say, "I\'ve already sent out two hundred invitations"?', ['To ask for help with the guests', 'To show that the date cannot be changed', 'To explain a high cost', 'To invite the men to the event'], 1, 'The men say the inspection must wait; she makes clear that the opening cannot.'],
    ['What will one of the men send the woman?', ['A cost estimate', 'A floor plan', 'A guest list', 'A safety report'], 0, '"I can email you a formal estimate within the hour."']],
  'toeic-850-17': [
    ['Why is the woman calling?', ['To report a technical problem', 'To discuss renewing a contract', 'To apply for a job', 'To order more software'], 1, '"Our contract with you is up for renewal next month."'],
    ['What is the woman\'s concern about the current plan?', ['It is hard to use', 'It costs too much for the number of users', 'It has too little storage', 'It ends too soon'], 1, 'They are reviewing costs, "and only half the team uses the software".'],
    ['What does the woman say she will do?', ['Consult a colleague', 'Visit the man\'s office', 'Delete some projects', 'Train her team'], 0, '"I\'ll run it by our finance director."']],
  'toeic-850-18': [
    ['What is the purpose of the talk?', ['To introduce a speaker', 'To present an award', 'To open a factory', 'To advertise a book'], 0, '"It\'s my pleasure to introduce tonight\'s keynote speaker."'],
    ['What does ClearStream make?', ['Garage doors', 'Water filters', 'Bridges', 'Electronic books'], 1, '"Its low-cost water filters are now used in more than thirty countries."'],
    ['What will happen after the speech?', ['Dinner will be served', 'A film will be shown', 'Dr. Osei will sign books', 'Questions will be answered'], 2, '"She\'ll be signing copies of her new book in the foyer."']],
  'toeic-850-19': [
    ['What does the speaker expect the new warehouse to do?', ['Lower prices', 'Speed up deliveries', 'Create more jobs', 'Simplify returns'], 1, 'Delivery time is the biggest complaint, and the warehouse "should take care of it".'],
    ['Look at the graphic. What has the product design team been asked to improve?', ['Delivery time', 'Packaging', 'Price', 'Returns process'], 1, 'The speaker means "the second largest category": packaging, with 27%.'],
    ['What are the listeners asked to do?', ['Contact some customers', 'Design a new survey', 'Visit the warehouse', 'Write a report'], 0, '"I\'d like each of you to call five customers."']]
});
}
