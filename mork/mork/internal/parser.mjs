import * as $bool from "../../../gleam_stdlib/gleam/bool.mjs";
import { lazy_guard } from "../../../gleam_stdlib/gleam/bool.mjs";
import * as $splitter from "../../../splitter/splitter.mjs";
import {
  toList,
  Empty as $Empty,
  prepend as listPrepend,
  CustomType as $CustomType,
  makeError,
} from "../../gleam.mjs";
import * as $util from "../../mork/internal/util.mjs";
import { do_try_pop } from "./mork_ffi.js";

const FILEPATH = "src/mork/internal/parser.gleam";

export class Parser extends $CustomType {
  constructor(line_splitter, start, rest, line, pos, indent) {
    super();
    this.line_splitter = line_splitter;
    this.start = start;
    this.rest = rest;
    this.line = line;
    this.pos = pos;
    this.indent = indent;
  }
}
export const Parser$Parser = (line_splitter, start, rest, line, pos, indent) =>
  new Parser(line_splitter, start, rest, line, pos, indent);
export const Parser$isParser = (value) => value instanceof Parser;
export const Parser$Parser$line_splitter = (value) => value.line_splitter;
export const Parser$Parser$0 = (value) => value.line_splitter;
export const Parser$Parser$start = (value) => value.start;
export const Parser$Parser$1 = (value) => value.start;
export const Parser$Parser$rest = (value) => value.rest;
export const Parser$Parser$2 = (value) => value.rest;
export const Parser$Parser$line = (value) => value.line;
export const Parser$Parser$3 = (value) => value.line;
export const Parser$Parser$pos = (value) => value.pos;
export const Parser$Parser$4 = (value) => value.pos;
export const Parser$Parser$indent = (value) => value.indent;
export const Parser$Parser$5 = (value) => value.indent;

export function new_state(start, line_splitter) {
  let $ = $splitter.split(line_splitter, start);
  let current;
  let rest;
  current = $[0];
  rest = $[2];
  let $1 = $util.expand_tabs_indent(current);
  let line;
  let indent;
  line = $1[0];
  indent = $1[1];
  return new Parser(line_splitter, start, rest, line, line, indent);
}

export function advance_line(state) {
  let $ = $splitter.split(state.line_splitter, state.rest);
  let new_current;
  let new_rest;
  new_current = $[0];
  new_rest = $[2];
  let $1 = $util.expand_tabs_indent(new_current);
  let line;
  let indent;
  line = $1[0];
  indent = $1[1];
  return new Parser(
    state.line_splitter,
    state.start,
    new_rest,
    line,
    line,
    indent,
  );
}

export function next_line_is_blank(state) {
  let $ = $splitter.split(state.line_splitter, state.rest);
  let next;
  next = $[0];
  return $util.is_blank(next);
}

export function at_eof(state) {
  return (state.line === "") && (state.rest === "");
}

export function update_pos(state, pos) {
  return new Parser(
    state.line_splitter,
    state.start,
    state.rest,
    state.line,
    pos,
    state.indent,
  );
}

/**
 * Moves to the first non-indent character on
 * the current line (no more than count
 * indent stops, expanding tabs as we go)
 */
export function drop_3_spaces(state) {
  return update_pos(state, $util.drop_indent(state.pos, 3));
}

export function try_pop(state, ch, orelse, cont) {
  return do_try_pop(
    state.pos,
    ch,
    orelse,
    (pos) => { return cont(update_pos(state, pos)); },
  );
}

export function try_drop(state, ch, cont) {
  return try_pop(state, ch, () => { return cont(state); }, cont);
}

export function next_nonspace(loop$state, loop$cont) {
  while (true) {
    let state = loop$state;
    let cont = loop$cont;
    let pos = $util.gobble_hspace(state.pos);
    if (pos === "") {
      let $ = at_eof(state);
      if ($) {
        return cont(state);
      } else {
        loop$state = advance_line(state);
        loop$cont = cont;
      }
    } else {
      return cont(update_pos(state, pos));
    }
  }
}

export function next_line_if_blank(state, cont) {
  let pos = $util.gobble_hspace(state.pos);
  if (pos === "") {
    return lazy_guard(
      at_eof(state),
      () => { return cont(state); },
      () => {
        let state$1 = advance_line(state);
        let pos$1 = $util.gobble_hspace(state$1.pos);
        return cont(update_pos(state$1, pos$1));
      },
    );
  } else {
    return cont(update_pos(state, pos));
  }
}

function do_merge_until_unescaped_end_bracket(
  loop$in,
  loop$sp,
  loop$acc,
  loop$stack
) {
  while (true) {
    let in$ = loop$in;
    let sp = loop$sp;
    let acc = loop$acc;
    let stack = loop$stack;
    let $ = $splitter.split(sp, in$);
    let l;
    let s;
    let r;
    l = $[0];
    s = $[1];
    r = $[2];
    let body = acc + l;
    if (s === "") {
      return l;
    } else if (s === "[") {
      loop$in = r;
      loop$sp = sp;
      loop$acc = body + "[";
      loop$stack = listPrepend("]", stack);
    } else if (s === "]") {
      if (stack instanceof $Empty) {
        return (body + "]") + r;
      } else {
        let $1 = stack.head;
        if ($1 === "]") {
          let stack$1 = stack.tail;
          loop$in = r;
          loop$sp = sp;
          loop$acc = body + "]";
          loop$stack = stack$1;
        } else {
          throw makeError(
            "panic",
            FILEPATH,
            "mork/internal/parser",
            153,
            "do_merge_until_unescaped_end_bracket",
            "unexpected stack contents",
            {}
          )
        }
      }
    } else if (s === "\\") {
      if (r.startsWith("\\")) {
        let r$1 = r.slice(1);
        loop$in = r$1;
        loop$sp = sp;
        loop$acc = body + "\\\\";
        loop$stack = stack;
      } else if (r.startsWith("[")) {
        let r$1 = r.slice(1);
        loop$in = r$1;
        loop$sp = sp;
        loop$acc = body + "\\[";
        loop$stack = stack;
      } else if (r.startsWith("]")) {
        let r$1 = r.slice(1);
        loop$in = r$1;
        loop$sp = sp;
        loop$acc = body + "\\]";
        loop$stack = stack;
      } else {
        loop$in = r;
        loop$sp = sp;
        loop$acc = body + "\\";
        loop$stack = stack;
      }
    } else if (s === "\n") {
      loop$in = r;
      loop$sp = sp;
      loop$acc = body + " ";
      loop$stack = stack;
    } else {
      throw makeError(
        "panic",
        FILEPATH,
        "mork/internal/parser",
        166,
        "do_merge_until_unescaped_end_bracket",
        "unexpected split",
        {}
      )
    }
  }
}

/**
 * This is an ugly hack until I've rewritten the parser
 * to be more flexible. This scans forward from the current
 * position across lines until we find a ], skipping any \]
 * and any maching pair of [ and ], joining lines together
 */
export function merge_until_unescaped_end_bracket(state, lbrbescn, cont) {
  let data = do_merge_until_unescaped_end_bracket(
    (state.pos + "\n") + state.rest,
    lbrbescn,
    "",
    toList([]),
  );
  return cont(new_state(data, state.line_splitter));
}
