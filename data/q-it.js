// IT communication — comprehension questions for "Answer questions" mode.
// Multiple choice: [question, [options], correct option index, why]
// Gap fill (type the answer): [question with ___, 'answer|other accepted answer', why]
addQuestions({
  // ---- Basic ----
  'it-b1-1': [
    ['What did Minh finish yesterday?', ['The checkout flow', 'The login page', 'The payment form', 'Unit tests'], 1, '"I finished the login page and fixed two bugs in the payment form."'],
    ['How many bugs did Minh fix?', ['One', 'Two', 'Three', 'None'], 1, '"Fixed two bugs in the payment form."'],
    ['What will Minh do today?', ['Fix more bugs', 'Write unit tests for the checkout flow', 'Design the login page', 'Help a teammate'], 1, '"Today I\'m going to write unit tests for the checkout flow."']],
  'it-b1-2': [
    ['What is the problem?', ['The laptop is broken', 'The build fails on the server but works locally', 'The server is down', 'The tests are slow'], 1, '"My build keeps failing on the server, but it works fine on my machine."'],
    ['What does the teammate suggest?', ['Restart the server', 'Pull the latest changes from the main branch', 'Delete the branch', 'Ask the manager'], 1, '"Did you pull the latest changes from the main branch?"']],
  'it-b1-3': [
    ['What is Sarah showing?', ['A new dashboard', 'A login page', 'A report in Excel', 'A mobile app'], 0, '"This is the new dashboard."'],
    ['What was added, as requested last week?', ['A chart', 'A filter', 'An export button', 'A search box'], 1, '"We added a filter here, as you requested last week."'],
    ['What does the client ask for next?', ['A new color', 'Exporting the data to Excel', 'A mobile version', 'A meeting'], 1, '"Can we also export this data to Excel?"']],
  'it-b1-4': [
    ['What is Anh\'s new role?', ['Frontend developer', 'Backend developer', 'Tester', 'Project manager'], 1, '"I just joined as a backend developer."'],
    ['How long did Anh work at the fintech startup?', ['One year', 'Two years', 'Three years', 'Five years'], 2, '"I worked for three years at a fintech startup."'],
    ['What does Anh still need?', ['A laptop', 'Access to the code repository', 'An email account', 'A desk'], 1, '"I still need access to the code repository."']],
  'it-b1-5': [
    ['What is Linh adding now?', ['Filters', 'Tests', 'A new design', 'Search results'], 0, '"The basic search is working, and I\'m adding filters now."'],
    ['When should the feature be ready?', ['Today', 'Friday', 'Next week', 'Monday'], 1, '"Do you think it will be ready by Friday?" "I think so..."'],
    ['What does Linh need first?', ['More time', 'The final designs from the UX team', 'A new server', 'Approval from the client'], 1, '"I need the final designs from the UX team first."']],
  'it-b1-6': [
    ['Why is the account locked?', ['It expired', 'Probably too many wrong passwords', 'A virus', 'A new policy'], 1, '"That usually happens after too many wrong passwords."'],
    ['Username: Huong ___', 'Tran', '"It\'s Huong Tran, with an H."'],
    ['Where was the reset link sent?', ['To her email', 'To her phone', 'To her manager', 'To IT support'], 1, '"I\'ve sent a reset link to your phone."']],
  'it-b1-7': [
    ['How many hours behind are they in London?', ['Five', 'Six', 'Seven', 'Nine'], 2, '"They\'re seven hours behind us."'],
    ['What time is the call for the speakers?', ['9 a.m.', '4 p.m.', '7 p.m.', '11 a.m.'], 1, '"How about four p.m. our time? That would be nine in the morning for them."'],
    ['What will the second speaker do?', ['Call London', 'Send the invite with a video link', 'Book a room', 'Change the time'], 1, '"I\'ll send the invite and add a video link."']],
  'it-b1-8': [
    ['Who types the code ("drives")?', ['The first speaker', 'The second speaker', 'They take turns each line', 'Nobody yet'], 0, '"You can drive. I\'ll watch and help."'],
    ['What test do they write first?', ['Login', 'The empty cart case', 'Payment', 'Performance'], 1, '"I will write a test for the empty cart case."'],
    ['The typo is on line ___', '12|twelve', '"You have a typo on line twelve."']],
  'it-b1-9': [
    ['Why is the speaker behind on the report page?', ['They were sick', 'The chart library had a bug', 'The design changed', 'The server was down'], 1, '"The chart library had a bug, so I needed to find a workaround."'],
    ['When will it be done?', ['Today', 'Tomorrow morning', 'Tomorrow afternoon', 'Next week'], 2, '"Tomorrow afternoon."']],
  'it-b1-10': [
    ['What is the first step?', ['Install Docker', 'Clone the repository', 'Copy the settings file', 'Start the app'], 1, '"First clone the repository."'],
    ['What must be added to the settings file?', ['The port number', 'The database password', 'An API key', 'An email address'], 1, '"Add your database password."'],
    ['The app starts on port ___', '3000|three thousand', '"The app will start on port three thousand."']],

  // ---- Intermediate ----
  'it-b2-1': [
    ['What is the main concern in the review?', ['Code style', 'A database query inside a loop', 'Missing tests', 'Bad variable names'], 1, '"The database query inside the loop could be a performance issue."'],
    ['What does the reviewer suggest?', ['Delete the query', 'Fetch all records at once and cache them', 'Add more servers', 'Use a new database'], 1, '"Fetch all the records at once and cache them."'],
    ['When will the update be pushed?', ['Tomorrow', 'This afternoon', 'Next sprint', 'Right now'], 1, '"I\'ll refactor it and push an update this afternoon."']],
  'it-b2-2': [
    ['What can\'t users do?', ['Log in', 'Reset their passwords', 'Receive emails', 'Pay'], 1, '"Users can\'t reset their passwords."'],
    ['What is wrong with the reset link?', ['It is not sent', 'It has already expired', 'It goes to the wrong page', 'It is missing'], 1, '"The link has already expired."'],
    ['What will they do first?', ['Fix the code', 'Roll back', 'Email all users', 'Change time zones'], 1, '"Let\'s roll back first and investigate."']],
  'it-b2-3': [
    ['Why is it hard to estimate?', ['The team is new', 'They haven\'t looked at the legacy code', 'The client keeps changing', 'There is no design'], 1, '"Hard to say until we\'ve looked at the legacy code."'],
    ['What is the estimate if things go smoothly?', ['One to two days', 'Three to five days', 'Two weeks', 'A month'], 1, '"Maybe three to five days."'],
    ['What will be delivered first?', ['The UI', 'The API changes', 'Tests', 'Documentation'], 1, '"The API changes could go first, and the UI can follow next sprint."']],
  'it-b2-4': [
    ['What saved the team a lot of time?', ['Fewer meetings', 'The new deployment pipeline', 'A new tester', 'Pair programming'], 1, '"The new deployment pipeline saved us a lot of time."'],
    ['What caused rework?', ['Bugs in production', 'Requirements changed twice mid-sprint', 'A team member left', 'Slow servers'], 1, '"The requirements changed twice mid-sprint."'],
    ['What do they agree on?', ['No changes ever', 'Changes go through the product owner first', 'Longer sprints', 'More testers'], 1, '"Changes go through the product owner first."']],
  'it-b2-5': [
    ['Can users edit an order after paying?', ['Never', 'Only within the first thirty minutes', 'Any time', 'Only with admin approval'], 1, '"Only within the first thirty minutes."'],
    ['If the price changes, which price is used?', ['The new price', 'The original price', 'The lower price', 'The customer chooses'], 1, '"Let\'s keep the original price."'],
    ['What will the second speaker update?', ['The code', 'The ticket', 'The price list', 'The tests'], 1, '"I\'ll update the ticket so it\'s documented."']],
  'it-b2-6': [
    ['How many main endpoints will the API have?', ['Two', 'Three', 'Four', 'Twenty'], 1, '"We\'ll expose three main endpoints."'],
    ['Default page size: ___', '20|twenty', '"A default page size of twenty."'],
    ['What does a POST return?', ['A list of orders', 'The new order ID', 'An error', 'Nothing'], 1, '"Returns the order ID in the response body."']],
  'it-b2-7': [
    ['Which test is flaky?', ['The login unit test', 'The checkout integration test', 'The payment unit test', 'All of them'], 1, '"The checkout integration test."'],
    ['Why does it fail?', ['Bad code', 'It times out when the server is slow', 'Missing data', 'Wrong password'], 1, '"It seems to time out when the server is slow."'],
    ['What is the long-term fix?', ['Delete the test', 'Mock the payment service properly', 'Buy a faster server', 'Run tests at night'], 1, '"Create a ticket to mock the payment service properly."']],
  'it-b2-8': [
    ['What happened?', ['A server crashed', 'A cloud access key was committed to a public repository', 'A password was emailed', 'A laptop was stolen'], 1, '"Someone accidentally committed a cloud access key to a public repository."'],
    ['How long was it visible?', ['Two minutes', 'Two hours', 'Two days', 'A week'], 1, '"About two hours before the scanner flagged it."'],
    ['What must they do first?', ['Check the logs', 'Revoke the key', 'Delete the repository', 'Tell the client'], 1, '"Revoke the key right away, then check the logs."']],
  'it-b2-9': [
    ['How long will the speaker be away?', ['One week', 'Two weeks', 'Three weeks', 'A month'], 1, '"I\'m off for two weeks starting Monday."'],
    ['What does the invoice export still need?', ['A new design', 'A final review and some edge-case tests', 'Client approval', 'Nothing'], 1, '"It just needs a final review and some edge-case tests."'],
    ['Who should be contacted about client questions?', ['The manager', 'Huong', 'The client', 'The speaker by phone'], 1, '"Talk to Huong."']],
  'it-b2-10': [
    ['What do they want to avoid?', ['Data loss', 'Downtime', 'Extra cost', 'New columns'], 1, '"We want to avoid any downtime."'],
    ['What is the first step?', ['Drop the old column', 'Add the new column and write to both', 'Switch the reads', 'Backfill the data'], 1, '"Add the new column first and write to both the old and new columns."'],
    ['When will the old column be dropped?', ['Immediately', 'After a week with no errors', 'After a month', 'Never'], 1, '"Only drop the old column after a week with no errors."']],

  // ---- Advanced ----
  'it-c1-1': [
    ['How long was the checkout service down?', ['Four minutes', 'Fourteen minutes', 'About forty minutes', 'Four hours'], 2, '"Down for about forty minutes on Tuesday."'],
    ['What was the root cause?', ['A hardware failure', 'A configuration change deployed without review', 'A cyber attack', 'High traffic'], 1, '"A configuration change that was deployed without going through the usual review process."'],
    ['Why was the response slow?', ['Monitoring missed it', 'The alert went to the wrong on-call channel', 'The team was asleep', 'Logs were missing'], 1, '"The alert was routed to the wrong on-call channel."']],
  'it-c1-2': [
    ['What do the speakers decide?', ['Move to microservices now', 'Keep a well-structured monolith for now', 'Rewrite everything', 'Hire more engineers'], 1, '"A well-structured monolith would let us move faster for now."'],
    ['Why not microservices?', ['They are too slow', 'The team is small and the operational overhead is high', 'The client refused', 'There is no budget'], 1, '"Our team is small, and the operational overhead would be significant."'],
    ['What condition does the second speaker add?', ['Keep module boundaries clean', 'Write more tests', 'Review it next month', 'Use a new framework'], 0, '"As long as we keep the module boundaries clean."']],
  'it-c1-3': [
    ['What did the first speaker suggest at first?', ['Move the deadline', 'Prioritize reporting and push integrations to phase two', 'Drop reporting', 'Add more people'], 1, '"Prioritize the reporting module and push the integrations to phase two."'],
    ['Why does the client object?', ['Reporting is not needed', 'Integrations matter to their biggest client', 'The price is too high', 'Phase two is too late'], 1, '"The integrations are pretty important to our biggest client."'],
    ['What alternative is offered?', ['Drop the custom themes', 'Drop reporting', 'Work weekends', 'Cancel phase two'], 0, '"Could we drop the custom themes instead? That would free up about a week."']],
  'it-c1-4': [
    ['What happens if they force the March deadline?', ['They will need more money', 'They will cut corners on testing', 'The client will leave', 'Nothing'], 1, '"We will cut corners on testing."'],
    ['Why is the date hard to change?', ['It is in the contract with a bank', 'It was promised to a key customer', 'The CEO chose it', 'It is a holiday'], 1, '"The date was promised to a key customer."'],
    ['What compromise is proposed?', ['Deliver everything in April', 'A smaller release in March and the rest in April', 'Cancel the project', 'Hire contractors'], 1, '"A smaller first release for March, and deliver the rest in April."']],
  'it-c1-5': [
    ['How much engineering time went into fixing legacy billing issues?', ['Nearly 14%', 'Nearly 40%', 'Nearly 60%', 'Nearly 4%'], 1, '"Nearly forty percent of our engineering time."'],
    ['How long would the rewrite take?', ['Three weeks', 'Six weeks', 'Two quarters', 'A year'], 1, '"If we invest six weeks in rewriting it."'],
    ['What is the most important benefit, according to the speaker?', ['Faster features', 'Less risk of billing errors reaching customers', 'Lower cost', 'Happier engineers'], 1, '"More importantly, we\'d significantly reduce the risk of billing errors."']],
  'it-c1-6': [
    ['What is the candidate asked to design?', ['A chat app', 'A URL shortener', 'A payment system', 'A search engine'], 1, '"Design a URL shortener that handles millions of requests a day."'],
    ['What does the candidate do first?', ['Draw a diagram', 'Clarify the requirements', 'Choose a database', 'Write code'], 1, '"I\'d start by clarifying the requirements."'],
    ['Why does caching become critical?', ['Writes are very frequent', 'Reads are a hundred times more frequent than writes', 'The database is small', 'Links expire'], 1, 'With many more reads than writes, a cache in front of the database helps most.']],
  'it-c1-7': [
    ['What are they deciding about?', ['A payment service', 'A notification service', 'A database', 'A hiring plan'], 1, '"Build our own notification service or buy an existing platform."'],
    ['What is the risk of buying?', ['Less control', 'Pricing scales with message volume and could get expensive', 'The vendor may close', 'It is slow'], 1, '"The vendor\'s pricing scales with message volume."'],
    ['What will they do before deciding?', ['Ask the vendor for a discount', 'Model the costs over three years', 'Build a prototype', 'Vote'], 1, '"Let\'s model the costs over three years before we commit."']],
  'it-c1-8': [
    ['What caused the outage?', ['A bug in a release', 'A failure at the hosting provider, and failover didn\'t work', 'A cyber attack', 'Human error'], 1, '"A failure at our hosting provider, and our failover did not work as designed."'],
    ['How often will they test the failover?', ['Every week', 'Every month', 'Every quarter', 'Once'], 1, '"We\'ll test the failover every month."'],
    ['When will the written report arrive?', ['Today', 'By Friday', 'Next month', 'After the next test'], 1, '"I\'ll send you a full written report by Friday."']],
  'it-c1-9': [
    ['What does the manager praise?', ['Speed', 'Clean, well-tested code', 'Good documentation', 'Teamwork'], 1, '"Your code is clean and well tested."'],
    ['What should the developer improve?', ['Testing', 'Breaking changes into smaller pieces', 'Naming', 'Speaking in meetings'], 1, '"Breaking changes into smaller pieces. Large PRs are hard to review."'],
    ['How will the developer split the next feature?', ['Into two or three smaller PRs', 'Into ten tickets', 'With a teammate', 'They won\'t'], 0, '"I\'ll try splitting the next feature into two or three smaller PRs."']],
  'it-c1-10': [
    ['How much has the cloud bill grown?', ['20%', '30%', '60%', '16%'], 2, 'The bill grew 60%, while traffic grew only 20%.'],
    ['What is the biggest driver of cost?', ['Data storage', 'Over-provisioned servers sitting idle', 'Too many users', 'Expensive licences'], 1, '"Over-provisioned servers that sit idle at night and on weekends."'],
    ['Where will they start the rollout?', ['Production', 'The staging environment', 'Batch jobs', 'Weekends'], 1, '"Starting with the staging environment."']]
});
