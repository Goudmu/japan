import type { BunpouEntry, BunpouGroup } from '@/data/bunpou';
import { N4_BUNPOU_GROUPS_PART1 } from './bunpou-part1';
import { N4_BUNPOU_GROUPS_PART2 } from './bunpou-part2';

export const N4_BUNPOU_GROUPS: BunpouGroup[] = [
  ...N4_BUNPOU_GROUPS_PART1,
  ...N4_BUNPOU_GROUPS_PART2,
];

export const N4_ALL_BUNPOU_LIST: BunpouEntry[] = N4_BUNPOU_GROUPS.flatMap((g) =>
  g.items.map((item) => ({
    ...item,
    groupId: g.id,
    groupTitle: g.title,
  }))
);
