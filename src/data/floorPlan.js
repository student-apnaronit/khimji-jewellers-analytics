// Colour stops for each heat intensity: [offset, colour, opacity]
export const HEAT_GRADIENTS = {
  high: [['0%', '#D92D20', 0.82], ['50%', '#F97316', 0.48], ['100%', '#FEF08A', 0]],
  mediumHigh: [['0%', '#D92D20', 0.72], ['55%', '#F59E0B', 0.42], ['100%', '#FEF08A', 0]],
  medium: [['0%', '#F59E0B', 0.55], ['65%', '#FDE047', 0.28], ['100%', '#FEF9C3', 0]],
  low: [['0%', '#FDE047', 0.5], ['100%', '#FEF9C3', 0]],
};

export const HEAT_SPOTS = [
  { id: 'gold', cx: 155, cy: 175, r: 95, level: 'high' },
  { id: 'diamond', cx: 605, cy: 175, r: 88, level: 'mediumHigh' },
  { id: 'island', cx: 380, cy: 215, r: 76, level: 'high' },
  { id: 'silver', cx: 155, cy: 335, r: 68, level: 'medium' },
  { id: 'bridal', cx: 605, cy: 335, r: 55, level: 'low' },
  { id: 'entrance', cx: 380, cy: 70, r: 50, level: 'medium' },
];

export const COUNTERS = [
  { label: 'Gold', x: 55, y: 110, width: 180, height: 120, textX: 145, textY: 175 },
  { label: 'Diamond', x: 525, y: 110, width: 180, height: 120, textX: 615, textY: 175 },
  { label: 'Display island', x: 310, y: 160, width: 140, height: 100, rx: 10, textX: 380, textY: 215, small: true },
  { label: 'Silver', x: 55, y: 275, width: 180, height: 110, textX: 145, textY: 335 },
  { label: 'Bridal', x: 525, y: 275, width: 180, height: 110, textX: 615, textY: 335 },
];
