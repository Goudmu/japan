import type { QuizTopicGroup } from '@/data/quiz';
import { N5_VOCAB_THEMES } from './vocab-themes';
import { N5_QUIZ_CONTENT } from './quiz-content';
import { build10StagesForN5Unit } from './stage-builder';

export const N5_QUIZ_TOPIC_GROUPS: QuizTopicGroup[] = N5_VOCAB_THEMES.map(
  (theme) => {
    const seedContent = N5_QUIZ_CONTENT[theme.id];
    const stages = build10StagesForN5Unit(theme, seedContent);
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
