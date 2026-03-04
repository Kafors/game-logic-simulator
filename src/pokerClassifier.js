/**
 * Classifies poker hand
 * @param {Array<{rank: string, suit: string}>} hand
 * @returns {string}
 */
export function classifyPokerHand(hand) {
  if (!Array.isArray(hand) || hand.length !== 5) {
    throw new Error("Hand must contain 5 cards");
  }

  const rankValues = {
    "2":2,"3":3,"4":4,"5":5,"6":6,"7":7,"8":8,"9":9,"10":10,
    "J":11,"Q":12,"K":13,"A":14
  };

  const ranks = hand.map(card => rankValues[card.rank]).sort((a,b)=>a-b);
  const suits = hand.map(card => card.suit);

  const isFlush = suits.every(s => s === suits[0]);

  const isStraight = ranks.every((r,i,arr)=> i===0 || r===arr[i-1]+1);

  const counts = {};
  ranks.forEach(r => counts[r] = (counts[r] || 0)+1);
  const values = Object.values(counts).sort((a,b)=>b-a);

  if (isFlush && isStraight && ranks[0] === 10) return "Royal Flush";
  if (isFlush && isStraight) return "Straight Flush";
  if (values[0] === 4) return "Four of a Kind";
  if (values[0] === 3 && values[1] === 2) return "Full House";
  if (isFlush) return "Flush";
  if (isStraight) return "Straight";
  if (values[0] === 3) return "Three of a Kind";
  if (values[0] === 2 && values[1] === 2) return "Two Pair";
  if (values[0] === 2) return "Pair";

  return "High Card";
}