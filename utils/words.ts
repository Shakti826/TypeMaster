
const COMMON_WORDS = [
  'the', 'be', 'to', 'of', 'and', 'a', 'in', 'that', 'have', 'I', 'it', 'for', 'not', 'on', 'with', 'he',
  'as', 'you', 'do', 'at', 'this', 'but', 'his', 'by', 'from', 'they', 'we', 'say', 'her', 'she', 'or',
  'an', 'will', 'my', 'one', 'all', 'would', 'there', 'their', 'what', 'so', 'up', 'out', 'if', 'about',
  'who', 'get', 'which', 'go', 'me', 'when', 'make', 'can', 'like', 'time', 'no', 'just', 'him', 'know',
  'take', 'person', 'into', 'year', 'your', 'good', 'some', 'could', 'them', 'see', 'other', 'than', 'then',
  'now', 'look', 'only', 'come', 'its', 'over', 'think', 'also', 'back', 'after', 'use', 'two', 'how',
  'our', 'work', 'first', 'well', 'way', 'even', 'new', 'want', 'because', 'any', 'these', 'give', 'day',
  'most', 'us', 'people', 'money', 'man', 'world', 'life', 'part', 'hand', 'place', 'thing', 'house',
  'week', 'case', 'point', 'government', 'company', 'number', 'group', 'problem', 'fact', 'call', 'area',
  'ask', 'tell', 'need', 'try', 'feel', 'become', 'leave', 'put', 'mean', 'keep', 'let', 'begin', 'seem',
  'help', 'talk', 'turn', 'start', 'show', 'hear', 'play', 'run', 'move', 'live', 'believe', 'hold',
  'bring', 'happen', 'write', 'provide', 'sit', 'stand', 'lose', 'pay', 'meet', 'include', 'continue',
  'set', 'learn', 'change', 'lead', 'understand', 'watch', 'follow', 'stop', 'create', 'speak', 'read',
  'allow', 'add', 'spend', 'grow', 'open', 'walk', 'win', 'offer', 'remember', 'love', 'consider',
  'appear', 'buy', 'wait', 'serve', 'die', 'send', 'expect', 'build', 'stay', 'fall', 'cut', 'reach',
  'kill', 'remain', 'suggest', 'raise', 'pass', 'sell', 'require', 'report', 'decide', 'pull', 'return',
  'explain', 'hope', 'develop', 'carry', 'break', 'receive', 'agree', 'support', 'hit', 'produce', 'eat',
  'cover', 'catch', 'draw', 'choose', 'big', 'small', 'large', 'high', 'low', 'long', 'short', 'old',
  'young', 'early', 'late', 'great', 'little', 'good', 'bad', 'same', 'different', 'public', 'private',
  'black', 'white', 'red', 'blue', 'green', 'yellow', 'right', 'left', 'main', 'major', 'minor', 'only',
  'sure', 'able', 'human', 'social', 'local', 'general', 'specific', 'strong', 'weak', 'whole', 'real',
  'true', 'false', 'political', 'economic', 'national', 'international', 'important', 'possible',
  'impossible', 'clear', 'dark', 'light', 'hard', 'easy', 'open', 'close', 'hot', 'cold', 'final',
  'certain', 'serious', 'happy', 'sad', 'free', 'simple', 'difficult', 'beautiful', 'ugly', 'kind',
  'nice', 'poor', 'rich', 'full', 'empty', 'dead', 'alive', 'heavy', 'light', 'fast', 'slow'
];

export const generateWords = (count: number): string => {
  const shuffled = [...COMMON_WORDS].sort(() => 0.5 - Math.random());
  return shuffled.slice(0, count).join(' ');
};
