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
  'toeic-500-20': [
    [PHOTO, STATEMENTS, 1, 'Her eye is at the microscope. She is wearing gloves, but she is not taking them off.']],
  'toeic-500-21': [
    [PHOTO, STATEMENTS, 2, 'You can see a train beside an empty platform. There are no passengers.']],
  'toeic-500-22': [
    [RESPOND, RESPONSES, 1, '"Where" asks for a place: "At the machine over there." "About ten dollars" answers "how much".', [0, 3]],
    [RESPOND, RESPONSES, 0, '"When" asks for a time. "It\'s close to the park" uses another meaning of "close": near.', [4, 7]],
    [RESPOND, RESPONSES, 2, '"Who" asks for a person: Daniel.', [8, 11]]],
  'toeic-500-23': [
    [RESPOND, RESPONSES, 0, 'They had coffee together, so they have met. "Manage" only sounds like "manager".', [0, 3]],
    [RESPOND, RESPONSES, 2, '"Yes, behind the hotel" says where it is. "Park" and "a lot" only repeat sounds.', [4, 7]],
    [RESPOND, RESPONSES, 1, '"In a few minutes" means yes, but not now.', [8, 11]]],
  'toeic-500-24': [
    [RESPOND, RESPONSES, 2, '"How do you get to work" asks about transport: the subway.', [0, 3]],
    [RESPOND, RESPONSES, 1, 'The speaker does not know, and will look at the tickets.', [4, 7]],
    [RESPOND, RESPONSES, 0, '"How many" asks for a number: "Around fifteen."', [8, 11]]],
  'toeic-500-25': [
    [RESPOND, RESPONSES, 0, '"Why don\'t we" is a suggestion, so the answer agrees with it. It does not ask for a reason.', [0, 3]],
    [RESPOND, RESPONSES, 1, 'An offer. "No thanks" refuses politely and gives a reason.', [4, 7]],
    [RESPOND, RESPONSES, 2, '"OK" agrees, and "there" means in the lobby.', [8, 11]]],
  'toeic-500-26': [
    [RESPOND, RESPONSES, 0, '"Only five minutes on foot" means it is near, so walking is better. A choice cannot be answered with "yes".', [0, 3]],
    [RESPOND, RESPONSES, 1, 'The statement is about a problem, and the response offers help.', [4, 7]],
    [RESPOND, RESPONSES, 2, '"Haven\'t you?" checks a fact. "Yes, on Monday" confirms it.', [8, 11]],
    [RESPOND, RESPONSES, 1, '"Which" asks you to choose: "The one by the window."', [12, 15]]],
  'toeic-500-27': [
    ['What does the man have to do at one?', ['Meet a client', 'Visit a doctor', 'Catch a train', 'Cook lunch'], 0, '"I have a meeting with a client at one."'],
    ['What does the woman say about the sandwich shop?', ['It is expensive', 'It has fast service', 'It is far away', 'It closes early'], 1, '"It\'s very fast", so they have enough time.'],
    ['What will the man do next?', ['Pay for the food', 'Call his client', 'Get his office card', 'Make a reservation'], 2, 'He needs the card for the discount: "Mine is on my desk."']],
  'toeic-500-28': [
    ['Where does the man work?', ['At a bank', "At a dentist's office", 'At a hotel', 'At a school'], 1, '"Green Street Dental."'],
    ['Why is the woman calling?', ['To ask about a price', 'To apply for a job', 'To change an appointment', 'To find an address'], 2, 'She has to work late tomorrow, so she asks for another day.'],
    ['What will the man send the woman?', ['A text message', 'A bill', 'A map', 'An email'], 0, '"I\'ll send you a text message with the new time."']],
  'toeic-500-29': [
    ['What are the speakers planning?', ['A business trip', 'A party', 'A training class', 'A shopping trip'], 1, '"Let\'s have a small party in the break room."'],
    ['What will Paul bring?', ['A card', 'Some drinks', 'A cake', 'Some flowers'], 2, '"I can bring a cake from the bakery." The woman will buy the card.'],
    ['What does the woman ask the men to do?', ['Keep a secret', 'Clean the break room', 'Come early', 'Call Susan'], 0, '"Please don\'t tell her."']],
  'toeic-500-30': [
    ['Look at the graphic. Which bus will the woman take?', ['Bus 12', 'Bus 25', 'Bus 31', 'Bus 40'], 3, 'Two buses go downtown: 25 and 40. The first one has left, so she takes the later one.'],
    ['Why is the woman going downtown?', ['To see a doctor', 'To have a job interview', 'To go shopping', 'To meet a friend'], 1, '"I have a job interview at ten thirty." The hospital is only a place where the bus does not stop.'],
    ['What does the man suggest?', ['Taking a taxi', 'Walking', 'Buying a ticket by phone', 'Waiting inside'], 2, '"You can buy a ticket with your phone while you wait."']],
  'toeic-500-31': [
    ['What is wrong with the jacket?', ['It is too small', 'It is dirty', 'It has a broken zipper', 'It is the wrong color'], 2, '"The zipper is broken."'],
    ['What does the woman mean when she says, "I already have a black jacket"?', ['She likes black clothes', 'She does not want the black one', 'She bought two jackets', 'She lost her blue jacket'], 1, 'The man offers the jacket in black. This is a polite way to say no.'],
    ['What will the man probably do next?', ['Return the money', 'Repair the jacket', 'Call another store', 'Order a new jacket'], 0, '"I can give you your money back." She answers "Yes, please."']],
  'toeic-500-32': [
    ['Look at the graphic. Which floor will the woman go to?', ['Floor 1', 'Floor 2', 'Floor 3', 'Floor 4'], 1, 'Star Design "changed floors with the travel company", which is on floor 2 on the old sign.'],
    ['What will happen tomorrow?', ['A new sign will arrive', 'An elevator will be repaired', 'A company will close', 'Ms. Grant will move'], 0, '"We\'re getting a new one tomorrow." "One" means the sign.'],
    ['What does the man offer to do?', ['Call Ms. Grant', 'Draw a map', 'Carry a box', 'Open a door'], 2, '"Let me carry that for you."']],
  'toeic-500-33': [
    ['Where do the speakers work?', ['At a hotel', 'At a restaurant', 'At a clothing store', 'At a hospital'], 0, 'Ben asks, "Is this your first job in a hotel?" and will show Carlos the guest rooms.'],
    ['What does the woman ask Ben to do?', ['Cook breakfast', 'Clean the rooms', 'Show Carlos around', 'Answer the phone'], 2, '"Can you show him around this morning?"'],
    ["What will Carlos get from the woman's office?", ['A key', 'A uniform', 'A map', 'A schedule'], 1, 'He asks for a uniform, and she says, "I have one for you there."']],
  'toeic-500-34': [
    ['What is the problem?', ['The restaurant is closed', 'One kind of box is sold out', 'The price is wrong', 'The driver is late'], 1, '"We don\'t have any more chicken today."'],
    ['Look at the graphic. How much will the woman pay for each box?', ['$7', '$8', '$9', '$10'], 0, 'She chooses the box with "no meat in it": vegetable, for $7.'],
    ['What will the woman probably do next?', ['Pay in cash', 'Call her coworkers', 'Give her address', 'Go to the restaurant'], 2, '"I just need your address."']],
  'toeic-500-35': [
    ['Why is the speaker calling?', ['To change an order', 'To say that an order is ready', 'To ask for payment', 'To say sorry for a delay'], 1, '"Your new glasses are ready." They are early, not late.'],
    ['When is the store closed?', ['On Monday', 'On Friday', 'On Saturday', 'On Sunday'], 3, '"We are closed on Sunday."'],
    ['What should Mr. Harris bring?', ['His old glasses', 'A credit card', 'His order number', 'A letter from a doctor'], 2, '"Please bring your order number with you."']],
  'toeic-500-36': [
    ['Who is the speaker?', ['A tour guide', 'A bus driver', 'A photographer', 'A shop owner'], 0, '"I\'m your guide today."'],
    ['What will the listeners see first?', ['A church', 'A museum', 'A market', 'A bridge'], 2, '"First, we\'ll visit the market." The church is second.'],
    ['What will the listeners receive?', ['A map', 'A bottle of water', 'A hat', 'A ticket'], 1, '"I have a bottle of water for each of you."']],
  'toeic-500-37': [
    ['What is being advertised?', ['A library', 'A gym', 'A sports store', 'A hotel'], 1, '"Come to Power House Gym!" The library is only next to it.'],
    ['What does the speaker mean when she says, "We never close"?', ['You can come at any time', 'The store is very near', 'The doors are broken', 'The gym needs more staff'], 0, 'She is talking to busy people: the gym is open day and night.'],
    ['What can people get if they join before May?', ['A free T-shirt', 'A free class', 'A free month', 'A free lunch'], 2, '"Your first month is free."']],
  'toeic-500-38': [
    ['What will the weather be like tomorrow afternoon?', ['Sunny', 'Windy', 'Rainy', 'Snowy'], 2, '"In the afternoon, heavy rain will come in from the north." Only the morning will be sunny.'],
    ['What may happen to the concert?', ['It may start late', 'It may be in a different place', 'It may be free', 'It may be longer'], 1, '"It may move to the sports hall."'],
    ['What will listeners hear next?', ['Sports news', 'Some music', 'A traffic report', 'An advertisement'], 0, '"Next, Julia has the sports news."']],
  'toeic-500-39': [
    ['What is the talk mainly about?', ['A holiday', 'An office move', 'A new copy machine', 'A cooking class'], 1, '"We\'ll move next Friday."'],
    ['Why does the speaker say, "Last time, we lost three of them"?', ['To explain why names are important', 'To ask for more boxes', 'To say sorry to a client', 'To choose a moving company'], 0, 'Boxes without names can get lost, so everyone should write a name on each one.'],
    ['What does the speaker offer to do on Monday?', ['Carry the boxes', 'Clean the kitchen', 'Pay for breakfast', 'Drive everyone to work'], 2, '"Breakfast in the new kitchen is on me!" means the speaker will pay.']],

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
  'toeic-700-20': [
    [PHOTO, STATEMENTS, 3, 'You see him from behind, in front of a wall with stripes. He is already wearing his overalls.']],
  'toeic-700-21': [
    [PHOTO, STATEMENTS, 0, 'The man is speaking to the people around the table. The glasses and laptops are there, but nobody is pouring or putting anything away.']],
  'toeic-700-22': [
    [RESPOND, RESPONSES, 1, '"Not until the end of the month" gives a time. "In the staff room" answers "where".', [0, 3]],
    [RESPOND, RESPONSES, 2, 'An indirect answer: Marcus either does it or knows who does.', [4, 7]],
    [RESPOND, RESPONSES, 0, '"Where" asks for a place. The others only repeat "sales", "last year" and "report".', [8, 11]]],
  'toeic-700-23': [
    [RESPOND, RESPONSES, 0, 'The phone was off, so the answer is no. The reason is given instead of "no".', [0, 3]],
    [RESPOND, RESPONSES, 2, 'It corrects the information: moved, not canceled.', [4, 7]],
    [RESPOND, RESPONSES, 1, 'The early flight is the reason why she is not coming.', [8, 11]]],
  'toeic-700-24': [
    [RESPOND, RESPONSES, 1, 'The speaker can help, but not right now. "Overlooks" and "proposed" only sound similar.', [0, 3]],
    [RESPOND, RESPONSES, 0, 'The guide explains how to do it, so it answers the question.', [4, 7]],
    [RESPOND, RESPONSES, 2, '"Would you mind" + "Not at all" means "yes, I will do it".', [8, 11]]],
  'toeic-700-25': [
    [RESPOND, RESPONSES, 0, 'If parking is impossible, the train is better. The choice is made indirectly.', [0, 3]],
    [RESPOND, RESPONSES, 2, '"What did you think" asks for an opinion: her answers were detailed.', [4, 7]],
    [RESPOND, RESPONSES, 1, '"How about" is a suggestion. A tight budget means we cannot afford it.', [8, 11]]],
  'toeic-700-26': [
    [RESPOND, RESPONSES, 0, 'The response says who may have the key.', [0, 3]],
    [RESPOND, RESPONSES, 2, '"Why" asks for a reason. "For about a week" answers "how long".', [4, 7]],
    [RESPOND, RESPONSES, 1, 'No number is given, but "almost finished" means not much longer.', [8, 11]],
    [RESPOND, RESPONSES, 0, 'The response politely disagrees: a newspaper is not the best place.', [12, 15]]],
  'toeic-700-27': [
    ['Where do the speakers most likely work?', ['At a restaurant', 'At a supermarket', 'At a farm', 'At a cooking school'], 0, 'They discuss the menu, the kitchen and opening tonight.'],
    ['What did customers complain about?', ['High prices', 'Slow service', 'A lack of variety', 'Small portions'], 2, '"The menu hardly ever changes" means there is not enough variety.'],
    ['What will the man prepare?', ['A new dish', 'A list of sales figures', 'A comment card', 'A job advertisement'], 1, 'The woman wants to know which dishes "sell the least", and he will have a list ready.']],
  'toeic-700-28': [
    ['What problem does the woman report?', ['Some lamps are broken', 'She received the wrong color', 'An order is late', 'She was charged twice'], 1, '"They\'re white instead of black."'],
    ['What caused the problem?', ['The website was not working', 'The woman made a mistake', 'Two orders were mixed up', 'An item is no longer made'], 2, '"Our warehouse sent you another customer\'s order."'],
    ['What does the man tell the woman to do?', ['Keep the lamps in their boxes', 'Take the lamps to a post office', 'Send him a photo', 'Pay for shipping'], 0, '"Just leave them in their boxes." The driver will collect them.']],
  'toeic-700-29': [
    ['What are the speakers getting ready for?', ['A trade fair', 'A factory visit', 'A store opening', 'A fashion show'], 0, '"The trade fair is only two weeks away."'],
    ['Why is the woman concerned?', ['The banners have a mistake', 'The booth is too small', 'Some samples have not arrived', 'The fair costs too much'], 2, 'The samples are "still stuck at the factory", and people want to touch the fabric.'],
    ['Where will one of the men go this afternoon?', ['To a printing company', 'To a showroom', 'To a factory', 'To an airport'], 1, 'He will drive to the showroom to look for samples he can borrow.']],
  'toeic-700-30': [
    ['Look at the graphic. Which plan will the speakers most likely choose?', ['Basic', 'Plus', 'Pro', 'Max'], 2, 'At least 250 and under $100 leaves Plus and Pro. The man prefers "the faster one", and the woman agrees.'],
    ['What does the man say will happen in spring?', ['The office will move', 'The prices will go up', 'The team will grow', 'A contract will end'], 2, '"We\'re hiring four more people in spring."'],
    ['What will the woman do next?', ['Get approval from Mr. Bell', 'Call the internet company', 'Interview some people', 'Compare other companies'], 0, '"Let me get Mr. Bell\'s signature first."']],
  'toeic-700-31': [
    ['What does the man say about the client?', ['They canceled an order', 'They need a brochure sooner', 'They disliked some photos', 'They want a lower price'], 1, '"The client just moved up the deadline" means the date is now earlier.'],
    ['Why does the woman say, "My sister\'s wedding is on Saturday"?', ['To invite the man', 'To ask for advice', 'To explain that she cannot work', 'To suggest a photographer'], 2, 'The man asks if she is free on Saturday. This is her way of saying no.'],
    ['What will the man probably do next?', ['Contact a photographer', 'Write some text', 'Call the client', 'Go to a wedding'], 0, '"I\'ll chase the photographer right now."']],
  'toeic-700-32': [
    ['Look at the graphic. Where will the plants be placed?', ['Area 1', 'Area 2', 'Area 3', 'Area 4'], 3, '"Where most of the staff sit" is the open office, Area 4.'],
    ['What problem does the woman mention about the entrance?', ['It is too dark', 'A door there is used for deliveries', 'It is being painted', 'It is too cold'], 1, '"The delivery door is there", so plants would be in the way.'],
    ['What will the man give the woman?', ['A list of prices', 'A watering can', 'A free plant', 'A floor plan'], 0, '"I\'ll leave you a price list."']],
  'toeic-700-33': [
    ['Where do the woman and Adam most likely work?', ['At a hotel', 'At a medical clinic', 'At a phone company', 'At a travel agency'], 1, 'They talk about patients and their appointments.'],
    ['What problem does Adam describe?', ['The phone line is often busy', 'The computers are slow', 'Some staff are sick', 'The office opens late'], 0, '"On Mondays the line is busy all morning, and people give up."'],
    ['What does Mr. Cole offer?', ['A discount', 'A longer contract', 'A free trial', 'A new telephone'], 2, '"You can try it free for a month before you decide."']],
  'toeic-700-34': [
    ['What is the problem?', ['A flight was canceled', 'Too many tickets were sold', 'A suitcase is too heavy', 'A passport has expired'], 1, '"This flight is overbooked": more tickets were sold than there are seats.'],
    ['What will the woman do tomorrow?', ['Give a talk', 'Visit a client', 'Return home', 'Start a holiday'], 0, '"I\'m giving a talk there at noon tomorrow."'],
    ['What does the woman mean when she says, "You\'ve talked me into it"?', ['She is tired of talking', 'She wants to speak to a manager', 'She accepts the offer', 'She did not understand'], 2, '"Talk someone into something" means persuade them. She will take the later flight.']],
  'toeic-700-35': [
    ['What kind of business is being advertised?', ['An office furniture store', 'A cleaning company', 'A security company', 'A painting company'], 1, '"We\'ve been cleaning offices, clinics and schools."'],
    ['According to the speaker, what makes the company different?', ['It has the lowest prices', 'It works only at night', 'It is new in the city', 'It trains office staff'], 1, '"Unlike other companies, we work entirely at night."'],
    ['How can listeners get a discount?', ['By giving the name of a friend', 'By signing a long contract', 'By booking online', 'By calling at night'], 0, 'If a friend recommended the company, "mention their name".']],
  'toeic-700-36': [
    ['Look at the graphic. Where are the affected passengers going?', ['Brighton', 'Oxford', 'Cambridge', 'Bristol'], 1, 'The message is for platform two. On the board, that is the train to Oxford.'],
    ['What is the reason for the change?', ['Bad weather', 'A problem with some doors', 'Work on the track', 'A sick driver'], 1, '"Because of a problem with the doors."'],
    ['What are passengers advised to do?', ['Get something to drink', 'Buy a new ticket', 'Leave their luggage', 'Take a bus'], 0, 'The café car is closed, so "you may wish to buy drinks before boarding".']],
  'toeic-700-37': [
    ["What is today's episode about?", ['Getting a loan', 'Finding customers', 'Hiring employees', 'Making candles'], 1, '"Today\'s topic is finding your first customers." Bank loans were last week\'s topic.'],
    ['What does the speaker say is surprising about Grace Lin?', ['She has never advertised', 'She works only on weekends', 'She has no employees', 'She sold her company'], 0, '"She has never paid for an advertisement."'],
    ['How can listeners take part?', ['By calling the studio', 'By joining a class', 'By sending questions online', 'By visiting a shop'], 2, '"Send it through our website."']],
  'toeic-700-38': [
    ['Look at the graphic. In which week did the concerts start?', ['Week 1', 'Week 2', 'Week 3', 'Week 4'], 2, 'The quiet week is Week 2. "The following week" is Week 3, when visitors went from 1,400 to 3,200.'],
    ['Why were there few visitors in one of the weeks?', ['The museum was being repaired', 'The weather was bad', 'It was hard to get there', 'Tickets were more expensive'], 2, '"The bridge was closed and the buses couldn\'t reach us."'],
    ['Why should listeners talk to Hannah?', ['To work extra evenings', 'To buy concert tickets', 'To report a problem', 'To ask for a day off'], 0, 'Extra people are needed at the ticket desk on concert nights.']],
  'toeic-700-39': [
    ['What has changed?', ['The date of an inspection', 'The address of a site', 'The price of a project', 'The name of an inspector'], 0, '"He wants to come on Thursday instead of next Tuesday."'],
    ['What does the speaker imply when he says, "I\'ve done it many times"?', ['He is tired of inspections', 'He wants a higher salary', 'Laura does not need to come', 'The work will take a long time'], 2, "Laura's Thursday is full, and Victor can show the inspector around without her."],
    ['What does the speaker ask Laura to send?', ['A building plan', 'A safety document', 'Her calendar', 'A list of workers'], 1, 'He is missing "the new safety certificate" and asks for a copy.']],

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
    ['What are the listeners asked to do?', ['Contact some customers', 'Design a new survey', 'Visit the warehouse', 'Write a report'], 0, '"I\'d like each of you to call five customers."']],
  'toeic-850-20': [
    [PHOTO, STATEMENTS, 1, 'Coffee is running from the machine into a cup. "Beverage" is a general word for a drink.']],
  'toeic-850-21': [
    [PHOTO, STATEMENTS, 2, 'Water is coming from the hose onto the plants. The brick wall is finished, so nobody is laying bricks.']],
  'toeic-850-22': [
    [RESPOND, RESPONSES, 1, 'If they are still meeting, there is no decision yet.', [0, 3]],
    [RESPOND, RESPONSES, 0, 'The response is a question, but it tells you who the speaker believes it was.', [4, 7]],
    [RESPOND, RESPONSES, 2, 'It suggests that the weather is too bad to work on a roof.', [8, 11]]],
  'toeic-850-23': [
    [RESPOND, RESPONSES, 2, 'They exchanged turns, so Priya will present. "Sunny" plays on weather forecasts.', [0, 3]],
    [RESPOND, RESPONSES, 0, 'The client has to leave for the airport, so a later start is not possible.', [4, 7]],
    [RESPOND, RESPONSES, 1, 'Having repaired it three times, they no longer think that repairing is worth it.', [8, 11]]],
  'toeic-850-24': [
    [RESPOND, RESPONSES, 0, 'The date is in the reminder from accounting.', [0, 3]],
    [RESPOND, RESPONSES, 2, 'An indirect choice: the listener knows the customer, so they should handle it.', [4, 7]],
    [RESPOND, RESPONSES, 1, 'It explains why the lease is not signed. "At least" only sounds like "lease".', [8, 11]]],
  'toeic-850-25': [
    [RESPOND, RESPONSES, 1, 'The speaker agrees, but with a condition.', [0, 3]],
    [RESPOND, RESPONSES, 0, 'The time depends on how big the changes are.', [4, 7]],
    [RESPOND, RESPONSES, 2, "It was probably before they joined, so they don't know.", [8, 11]]],
  'toeic-850-26': [
    [RESPOND, RESPONSES, 0, 'If half the people are online, the room is big enough after all.', [0, 3]],
    [RESPOND, RESPONSES, 1, '"Hold up" means delay. The missing documents are the cause.', [4, 7]],
    [RESPOND, RESPONSES, 2, 'The food was finished, so the speaker cannot judge it.', [8, 11]],
    [RESPOND, RESPONSES, 1, 'If Ingrid has already booked a place, there is nothing to choose.', [12, 15]]],
  'toeic-850-27': [
    ['What problem are the speakers discussing?', ['An exhibition has sold few tickets', 'Two artworks will not be available', 'A catalog contains a mistake', 'A painting was damaged during shipping'], 1, 'The museum "can\'t lend us the two portraits after all". The damage is to the frames, and it was found before shipping.'],
    ['Why does the man say, "the portraits are on the cover"?', ['To praise a design', 'To correct the woman', 'To point out a further problem', 'To suggest a title'], 2, 'The catalog is printed on Friday. Without the portraits, the cover must change too.'],
    ['What will the woman most likely do next?', ['Contact a collector', 'Fly to Vienna', 'Repair some frames', 'Visit a printing company'], 0, '"There\'s only one way to find out" means she will ask the collector in Geneva.']],
  'toeic-850-28': [
    ['Look at the graphic. Which supplier do the speakers prefer?', ['Altus', 'Borden', 'Corvane', 'Delmar'], 0, "Borden's minimum order is too big and Delmar takes five weeks. Of Altus and Corvane, Altus is cheaper."],
    ['What does the woman say about the cheapest offer?', ['The quality is poor', 'The quantity is too large', 'The delivery is too slow', 'The quote has expired'], 1, '"We\'d have nowhere to store them": the minimum order is too high.'],
    ['What will the man request?', ['New samples', 'A lower price', 'Customer references', 'A signed contract'], 2, '"I\'ll ask their account manager for a couple of references."']],
  'toeic-850-29': [
    ['Who most likely is the woman?', ['A journalist', 'A lawyer', 'A recruiter', 'A travel agent'], 0, 'She works for Commerce Weekly and wants an interview for an article.'],
    ['What does the woman imply when she says, "We go to press on the twelfth"?', ['She has already finished the article', 'The fifteenth will be too late', 'She will travel on that day', 'The magazine has changed its schedule'], 1, 'The executive is away until the fifteenth, three days after the deadline.'],
    ['What does the man suggest?', ['Interviewing a different person', 'Sending a photographer', 'Waiting for the next issue', 'Reading a company report'], 0, 'He offers the head of human resources, who "designed the policy".']],
  'toeic-850-30': [
    ['Look at the graphic. Which phase is the project in now?', ['Phase 1', 'Phase 2', 'Phase 3', 'Phase 4'], 2, 'The pipes were recalled and "the current phase" has stopped: pipes belong to plumbing, phase 3.'],
    ['What is the woman concerned about?', ['The quality of the paint', 'Who will pay for extra workers', 'The size of the building', 'Safety on the site'], 1, '"At whose expense? We agreed on a fixed price."'],
    ['What does the woman ask the man for?', ['A written schedule', 'A list of tenants', 'A partial refund', 'A new supplier'], 0, '"Just put the new dates in writing."']],
  'toeic-850-31': [
    ['What is the main topic of the conversation?', ['A job opportunity', 'A customer complaint', 'A family vacation', 'A training program'], 0, 'The woman is being considered as director of a new branch.'],
    ['Why does the man say, "in that year, staff turnover has halved"?', ['To express concern about staffing', 'To encourage the woman', 'To explain a budget cut', 'To ask for an explanation'], 1, 'She doubts her experience. He answers with proof that she is a good manager: fewer people are leaving.'],
    ['What will the woman receive?', ['A signed contract', 'Some plane tickets', 'Information about relocating', 'A list of candidates'], 2, '"I\'ll have human resources send you the relocation package."']],
  'toeic-850-32': [
    ['Look at the graphic. When will the ovens be delivered?', ['Wednesday, 7–9 A.M.', 'Wednesday, 6–8 P.M.', 'Thursday, 7–9 A.M.', 'Thursday, 1–3 P.M.'], 1, 'Mornings are impossible. Of the other two, she takes the sooner one, although it costs more.'],
    ['What does the man say about the drivers?', ['They may arrive late', 'They will install the ovens', 'They will not carry items inside', 'They must be paid in cash'], 2, '"Our drivers only bring items as far as the door."'],
    ['What will the woman most likely do?', ['Ask some people for help', 'Cancel the delivery', 'Hire another driver', 'Rent more equipment'], 0, '"I\'ll get my brother and his friends to lend a hand."']],
  'toeic-850-33': [
    ['What did testers have trouble with?', ['Logging in', 'Finding a feature', 'Reading small text', 'Loading the app'], 1, '"Nearly a third of them never found the transfer button."'],
    ['What does the man mention about moving the button?', ['It would require more security checks', 'It is technically impossible', 'It was already attempted', 'It would confuse users'], 0, '"It would mean another round of security checks."'],
    ['What will the woman tell the marketing team?', ['Testing was canceled', 'A launch might be delayed', 'Customer support needs staff', 'An advertisement should be changed'], 1, '"The date may slip" means it may move to later.']],
  'toeic-850-34': [
    ['What have the speakers most likely just finished?', ['A sales meeting', 'A job interview', 'A repair job', 'A training course'], 0, 'They talk about a client, the price and their proposal.'],
    ['What do the speakers decide to add to a document?', ['A lower price', 'Details about maintenance', 'A list of engineers', 'Photos of some machines'], 1, 'The engineer kept asking about maintenance, so they will write "a full page" on it.'],
    ['Why does the woman recommend against naming Katya?', ['She is inexperienced', 'She works for the client', 'She will be away', 'She has changed departments'], 2, '"She\'s on leave from next month."']],
  'toeic-850-35': [
    ['What did listeners do last month?', ['They recorded details of their meetings', 'They voted for a guest', 'They attended a conference', 'They shortened their working day'], 0, 'They were asked to "keep a diary of every meeting".'],
    ['According to the speaker, what bothered people most?', ['Meetings that were too long', 'Not knowing why they were needed', 'Invitations that came too late', 'Too many participants'], 1, 'They did not know "why they had been invited". Length mattered "far less" than expected.'],
    ['What will listeners hear next?', ['An interview', 'A news report', 'An advertisement', 'Some listener questions'], 2, '"But first, a word from our sponsor." The interview comes later.']],
  'toeic-850-36': [
    ['What is mentioned about Edmund Hale?', ['He designed railway stations', 'He originally had a different profession', 'He was often late', 'He sold his house to a museum'], 1, '"He was a baker." His clocks hung in railway stations, but he did not design the stations.'],
    ['What does the speaker imply when she says, "listen for yourselves at eleven"?', ['The tour will finish at eleven', 'A lecture will begin', 'The clocks still work', 'The room should be quiet'], 2, 'It answers the question whether the clocks work: at eleven, visitors will hear them.'],
    ['Why is part of the house closed?', ['It is being reinforced', 'It is too small for groups', 'It contains private letters', 'It was damaged by rain'], 0, '"The beams are being strengthened." "Reinforced" means made stronger.']],
  'toeic-850-37': [
    ['What is the news report mainly about?', ['The enlargement of a port', 'The sale of a shipping company', 'A shortage of fish', 'A change in shipping prices'], 0, 'The council voted "to expand the container port".'],
    ['What are the fishing associations worried about?', ['Higher harbor fees', 'A loss of fish', 'Competition from larger boats', 'Noise at night'], 1, 'Deeper channels "will drive away the herring". Herring is a kind of fish.'],
    ['What must happen before construction begins?', ['The mayor must be re-elected', 'More money must be raised', 'A study must be completed', 'A second vote must be held'], 2, 'The approval is "conditional on an independent environmental study".']],
  'toeic-850-38': [
    ['Who is the workshop intended for?', ['Actors', 'Accountants', 'Team leaders', 'New employees'], 2, '"I\'m delighted to see so many team leaders here." Actors and accountants are mentioned for other reasons.'],
    ['Why does the speaker mention being an accountant?', ['To reassure the participants', 'To explain some figures', 'To advertise a service', 'To apologize for a mistake'], 0, '"If I can do this, anyone can": people without acting experience need not worry.'],
    ['What will participants do at the end?', ['Receive the slides', 'Plan a conversation', 'Evaluate the speaker', 'Change partners'], 1, 'They will write down a conversation they have been avoiding "and set a date for it".']],
  'toeic-850-39': [
    ['What does the speaker say about the heating and cooling system?', ['It was replaced last year', 'It is too expensive to replace at the moment', 'It uses less energy than expected', 'It is not working'], 1, 'A replacement "won\'t be affordable before the next financial year".'],
    ['Look at the graphic. Which category does the speaker want to improve first?', ['Heating and cooling', 'Lighting', 'Computers and servers', 'Elevators'], 1, 'The third largest share is lighting, with 21%. The table is not in order of size. Motion sensors switch off lights.'],
    ['What does the speaker ask for?', ['A volunteer to accompany some suppliers', 'An estimate from the building manager', 'Ideas for saving money', 'A later meeting date'], 0, '"I\'d like one of you to join them" on Thursday.']]
});
}
