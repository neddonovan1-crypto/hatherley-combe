/* Papers that cost more than five hundred pounds, for a squire who has not the money (Ned, 5 Dec 2026): the same answer, with the want of it raised upon the land.
   Those of five hundred pounds or less are simply open (purse() in engine.js) and go upon the bills. The mortgage twin is portionTwin of suitors.js, which pays what the
   purse has, puts the rest on the mortgage in hundreds within mortCap, and stands next below its original. Loaded after every paper it touches. */
const openLent = L => `${cap1(portionLent(L))} The interest is ${pounds(L.yearly)} a year.`;
portionTwin('newmarket', /Buy the manor/, () => MANOR_PRICE, 'Buy the manor, and find the price upon the land.', '', openLent, 1);
portionTwin('newmarket', /Lend his lordship/, () => NOTE_LENT, 'Lend his lordship fifteen hundred pounds upon his note, and find it upon the land.', '', openLent, 1);
portionTwin('farmOffered', /Buy it with your own money/, () => askPrice(landFor(offerId()), 13), 'Buy it, and find the price upon the land.', '', openLent, 1);
portionTwin('bubbleTip', /Take thirty/, () => 1500, 'Take thirty, upon money found on the land.', '', openLent, 1);
portionTwin('bubbleRise', /at ninety/, () => 90 * (bub().shares || 10), () => (bub().shares ? 'Take as many again at ninety' : 'Buy ten at ninety') + ', upon money found on the land.', '', openLent, 1);
portionTwin('landLure', /Take twenty thousand acres/, () => 1000, 'Take twenty thousand acres, upon money found on the land.', '', openLent, 1);
portionTwin('silverLure', /Take two sixty-fourths/, () => 1000, 'Take two sixty-fourths, upon money found on the land.', '', openLent, 1);
