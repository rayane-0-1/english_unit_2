export const getRandomVerb = (currentUsedVerbs: number[], verbs: any[]) => {
  const availableVerbs = [...verbs];
  let randomIndex;
  
  if (currentUsedVerbs.length >= availableVerbs.length) {
    currentUsedVerbs = [];
  }

  do {
    randomIndex = Math.floor(Math.random() * availableVerbs.length);
  } while (currentUsedVerbs.includes(randomIndex));

  return { verb: availableVerbs[randomIndex], index: randomIndex };
};

export const generateOptions = (correctAnswer: string, type: string, verbs: any[]) => {
  const otherVerbs = verbs
    .filter(verb => {
      if (type === 'past') return verb.past !== correctAnswer;
      if (type === 'pastParticiple') return verb.pastParticiple !== correctAnswer;
      return verb.base !== correctAnswer;
    })
    .sort(() => 0.5 - Math.random())
    .slice(0, 3);

  const options = [
    correctAnswer,
    ...otherVerbs.map(verb => {
      if (type === 'past') return verb.past;
      if (type === 'pastParticiple') return verb.pastParticiple;
      return verb.base;
    })
  ].sort(() => 0.5 - Math.random());

  return options;
};