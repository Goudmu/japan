import type { VocabEntry, VocabMainGroup } from '@/data/vocab';
import { N4_VERB_GROUP } from './vocab-verbs';
import { N4_ADJECTIVE_GROUP } from './vocab-adjectives';
import { N4_NOUN_GROUP } from './vocab-nouns';

export const N4_VOCAB_RAW_GROUPS: VocabMainGroup[] = [
  N4_VERB_GROUP,
  N4_ADJECTIVE_GROUP,
  N4_NOUN_GROUP,
];

let n4VocabSeqId = 1;
export const N4_ALL_VOCAB_LIST: VocabEntry[] = N4_VOCAB_RAW_GROUPS.flatMap(
  (mainGroup) =>
    mainGroup.subcategories.flatMap((sub) =>
      sub.items.map(([w, r, m]) => ({
        id: `n4-v-${n4VocabSeqId++}`,
        w,
        r,
        m,
        mainId: mainGroup.mainId,
        mainTitle: mainGroup.mainTitle,
        mainShort: mainGroup.mainShort,
        subId: sub.subId,
        subTitle: sub.subTitle,
      }))
    )
);
