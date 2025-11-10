// useful for debugging tail call optimization failure
// on javascript
// Error.stackTraceLimit = Infinity;

export function casefold(s) {
  return s.toLowerCase().toUpperCase()
}

export function do_try_pop(pos, ch, orelse, cont) {
  if (pos.startsWith(ch)) {
    return cont(pos.slice(1))
  } else {
    return orelse()
  }
}

export function do_take_while(haystack, needle, acc) {
  while (haystack.startsWith(needle)) {
    acc = needle + acc
    haystack = haystack.slice(1)
  }
  return [acc, haystack]
}
