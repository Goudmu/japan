import type { QuizTopicGroup } from '@/data/quiz';
import { N4_VOCAB_THEMES } from './vocab-themes';
import { N4_QUIZ_CONTENT_PART1 } from './quiz-content-1';
import { N4_QUIZ_CONTENT_PART2 } from './quiz-content-2';
import { build10StagesForUnit } from './stage-builder';

const ALL_N4_UNIT_CONTENT = {
  ...N4_QUIZ_CONTENT_PART1,
  ...N4_QUIZ_CONTENT_PART2,
};

export const N4_QUIZ_TOPIC_GROUPS: QuizTopicGroup[] = N4_VOCAB_THEMES.map(
  (theme) => {
    const seedContent = ALL_N4_UNIT_CONTENT[theme.id];
    const stages = build10StagesForUnit(theme, seedContent);
    return {
      id: theme.id,
      icon: theme.icon,
      title: theme.title,
      unitLabel: theme.unitLabel,
      subtitle: theme.subtitle,
      vocabItems: theme.vocabItems,
      stages,
      furigana: stages.flatMap((s) => s.furigana),
      grammar: stages.flatMap((s) => s.grammar),
      arrange: stages.flatMap((s) => s.arrange),
      dialog: stages.flatMap((s) => s.dialog),
      reading: stages.flatMap((s) => s.reading),
      image: stages.flatMap((s) => s.image),
      listeningV4: stages.flatMap((s) => s.listeningV4),
    };
  }
);
