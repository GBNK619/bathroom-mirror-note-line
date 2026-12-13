# Strategy — "The Mirror Has Filed a Complaint"

The entry line:

> Day 214 of looking tired: the mirror has filed a formal complaint, but you are still the best-looking problem in this house.

## Why this line

A bathroom-mirror note has to work in the two seconds someone spends
looking at their own face, so the line is built as three quick beats
that each change the register:

1. **Counted detail up front.** "Day 214 of looking tired" is funnier
   than "you look tired" because the oddly precise number implies
   someone has been keeping score, and it sets up a running gag the
   reader instantly understands: this has been going on for a while.
2. **Bureaucratic register-transfer in the middle.** The mirror does
   not just disapprove — it "has filed a formal complaint", as if
   there were a department for this and paperwork was involved.
   Giving a household object an official grievance process is the
   absurd escalation the joke turns on.
3. **Warm turn at the end.** After two beats of teasing, the line
   pivots to affection: "you are still the best-looking problem in
   this house." The compliment keeps the note kind enough to actually
   stick on a mirror, while "problem" preserves the teasing tone so
   the ending does not go soft. The surprise lands last, which is
   where a one-liner needs it — nothing after the punchline dilutes
   it.

## Gate compliance

- `entry.txt` is written as UTF-8, holding the exact line above with
  no trailing newline added.
- The line is 124 characters, inside the 1–140 character gate, and
  it is plainly not only whitespace.
- `main.ts` validates length, non-whitespace content, and the
  absence of newlines before writing, so the entry cannot silently
  drift out of compliance if the line is ever edited.
