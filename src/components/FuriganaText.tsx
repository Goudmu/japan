'use client';

import React, { useMemo, useState } from 'react';
import {
  parseAnnotatedSegments,
  tokenizePlainFurigana,
  type FuriganaToken,
} from '@/lib/furigana';

interface RubyChipProps {
  text: string;
  reading: string;
  forceShow?: boolean;
}

function RubyChip({ text, reading, forceShow = false }: RubyChipProps) {
  const [toggled, setToggled] = useState(false);
  const visible = forceShow ? !toggled : toggled;

  return (
    <ruby
      className={`kanji-furigana${visible ? ' show-furigana' : ''}`}
      title="Klik untuk furigana"
      onClick={(e) => {
        e.stopPropagation();
        setToggled((prev) => !prev);
      }}
    >
      {text}
      <rt>{reading}</rt>
    </ruby>
  );
}

function TokenList({
  tokens,
  forceShow,
  keyPrefix,
}: {
  tokens: FuriganaToken[];
  forceShow: boolean;
  keyPrefix: string;
}) {
  return (
    <>
      {tokens.map((tok, idx) =>
        tok.type === 'ruby' ? (
          <RubyChip
            key={`${keyPrefix}-${idx}-${tok.text}`}
            text={tok.text}
            reading={tok.reading}
            forceShow={forceShow}
          />
        ) : (
          <React.Fragment key={`${keyPrefix}-${idx}`}>{tok.text}</React.Fragment>
        )
      )}
    </>
  );
}

interface FuriganaTextProps {
  text: string;
  skipUnderlined?: boolean;
  forceShow?: boolean;
  plainOnly?: boolean;
}

export default function FuriganaText({
  text,
  skipUnderlined = false,
  forceShow = false,
  plainOnly = false,
}: FuriganaTextProps) {
  const plainTokens = useMemo(
    () => (plainOnly ? tokenizePlainFurigana(text) : []),
    [plainOnly, text]
  );

  const segments = useMemo(
    () => (plainOnly ? [] : parseAnnotatedSegments(text, skipUnderlined)),
    [plainOnly, text, skipUnderlined]
  );

  if (plainOnly) {
    return (
      <TokenList
        tokens={plainTokens}
        forceShow={forceShow}
        keyPrefix={`plain-${forceShow ? 'on' : 'off'}`}
      />
    );
  }

  return (
    <>
      {segments.map((seg, idx) => {
        if (seg.type === 'underline-plain') {
          return (
            <span
              key={`u-plain-${idx}`}
              className="underline decoration-sakura-600 decoration-2 underline-offset-4 text-sakura-700 font-bold px-0.5"
            >
              {seg.text}
            </span>
          );
        }
        if (seg.type === 'underline-ruby') {
          return (
            <span
              key={`u-ruby-${idx}`}
              className="underline decoration-sakura-600 decoration-2 underline-offset-4 text-sakura-700 font-bold px-0.5"
            >
              <TokenList
                tokens={seg.tokens}
                forceShow={forceShow}
                keyPrefix={`ur-${idx}-${forceShow ? 'on' : 'off'}`}
              />
            </span>
          );
        }
        return (
          <TokenList
            key={`seg-${idx}`}
            tokens={seg.tokens}
            forceShow={forceShow}
            keyPrefix={`p-${idx}-${forceShow ? 'on' : 'off'}`}
          />
        );
      })}
    </>
  );
}
