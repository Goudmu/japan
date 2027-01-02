import type { QuizTopicGroup } from '@/data/quiz';
import { N5_VOCAB_THEMES } from './vocab-themes';
import { N5_QUIZ_CONTENT } from './quiz-content';
import { buildAllN5UnitsStages } from './stage-builder';

const STAGES_BY_UNIT = buildAllN5UnitsStages(N5_VOCAB_THEMES, N5_QUIZ_CONTENT);

export const N5_QUIZ_TOPIC_GROUPS: QuizTopicGroup[] = N5_VOCAB_THEMES.map(
  (theme) => {
    const stages = STAGES_BY_UNIT[theme.id] ?? [];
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
      listeningVisual: stages.flatMap((s) => s.listeningVisual ?? []),
    };
  }
);
