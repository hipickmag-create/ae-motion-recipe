import type { Recipe } from '../types/recipe';

export const recipes: Recipe[] = [
  {
    id: 'float', slug: 'float', number: '001', title: 'Float', category: 'Motion Basics', difficulty: 'Beginner',
    tags: ['Position', 'Loop', 'Organic Motion'],
    description: 'Adds a slow, looping vertical drift to any layer. Use it for UI cards, icons, labels, product callouts, and background elements that need subtle motion without keyframes.',
    language: 'After Effects Expression', preview: { type: 'placeholder' },
    expression: `amp = 24;      // movement in pixels\nfreq = 0.35;   // cycles per second\nphase = index * 0.35;\n\ny = Math.sin((time * freq + phase) * Math.PI * 2) * amp;\nvalue + [0, y];`,
    parameters: [
      { parameter: 'amp', description: 'Controls how far the layer travels above and below its resting position.', defaultValue: '24 px', recommendedRange: '8–48 px' },
      { parameter: 'freq', description: 'Controls the speed of the floating loop in cycles per second.', defaultValue: '0.35', recommendedRange: '0.15–0.65' },
      { parameter: 'phase', description: 'Offsets layers so duplicated elements do not move in perfect sync.', defaultValue: 'index × 0.35', recommendedRange: '0–1 per layer' },
    ],
    steps: [
      'Select the layer you want to animate and reveal Position with P.',
      'Alt-click (Windows) or Option-click (macOS) the Position stopwatch.',
      'Paste the expression into the expression field.',
      'Adjust amp for more or less vertical travel, then adjust freq until the timing feels natural.',
      'Duplicate the layer if needed; the phase line automatically offsets each copy for a less mechanical result.',
    ],
    tips: [
      { title: 'Keep movement restrained', body: 'Premium interface motion usually benefits from small values. Start around 12–24 px before trying larger movement.' },
      { title: 'Avoid synchronized duplicates', body: 'Do not remove the phase line when several layers are floating together; perfectly matched motion quickly looks artificial.' },
      { title: 'Precompose heavy artwork', body: 'If the floating layer contains many effects or nested comps, precompose it before applying the expression to keep previews responsive.' },
    ],
    relatedRecipeIds: ['pulse-scale', 'drift', 'looping-wiggle', 'fade-up'], previousRecipeId: 'fade-up', nextRecipeId: 'pulse-scale'
  },
  { id: 'pulse-scale', slug: 'pulse-scale', number: '002', title: 'Pulse Scale', category: 'Motion Basics', difficulty: 'Beginner', tags: ['Scale','Loop'], description: 'Creates a soft breathing scale animation for badges, buttons, and indicators.', language: 'After Effects Expression', preview:{type:'placeholder'}, expression:'', parameters:[], steps:[], tips:[], relatedRecipeIds:['float'] },
  { id: 'drift', slug: 'drift', number: '003', title: 'Drift', category: 'Ambient Motion', difficulty: 'Intermediate', tags: ['Position','Noise'], description: 'Adds slow multidirectional movement that feels less periodic than a sine wave.', language: 'After Effects Expression', preview:{type:'placeholder'}, expression:'', parameters:[], steps:[], tips:[], relatedRecipeIds:['float'] },
  { id: 'looping-wiggle', slug: 'looping-wiggle', number: '004', title: 'Looping Wiggle', category: 'Utility', difficulty: 'Advanced', tags: ['Loop','Wiggle'], description: 'Builds a seamless wiggle loop for exports that need a perfect start and end frame.', language: 'After Effects Expression', preview:{type:'placeholder'}, expression:'', parameters:[], steps:[], tips:[], relatedRecipeIds:['float'] },
  { id: 'fade-up', slug: 'fade-up', number: '005', title: 'Fade Up', category: 'Entrances', difficulty: 'Beginner', tags: ['Opacity','Position'], description: 'Combines opacity and position for a clean editorial entrance animation.', language: 'After Effects Expression', preview:{type:'placeholder'}, expression:'', parameters:[], steps:[], tips:[], relatedRecipeIds:['float'] },
];

export const getRecipeBySlug = (slug: string) => recipes.find((recipe) => recipe.slug === slug);
export const getRecipeById = (id?: string) => recipes.find((recipe) => recipe.id === id);
