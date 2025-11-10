import * as $regexp from "../../../gleam_regexp/gleam/regexp.mjs";
import * as $bool from "../../../gleam_stdlib/gleam/bool.mjs";
import { guard, lazy_guard } from "../../../gleam_stdlib/gleam/bool.mjs";
import * as $int from "../../../gleam_stdlib/gleam/int.mjs";
import * as $option from "../../../gleam_stdlib/gleam/option.mjs";
import { None, Some } from "../../../gleam_stdlib/gleam/option.mjs";
import * as $result from "../../../gleam_stdlib/gleam/result.mjs";
import * as $string from "../../../gleam_stdlib/gleam/string.mjs";
import * as $splitter from "../../../splitter/splitter.mjs";
import { Ok, Error, toList, Empty as $Empty, prepend as listPrepend, makeError } from "../../gleam.mjs";
import * as $document from "../../mork/document.mjs";
import { casefold } from "./mork_ffi.js";

export { casefold };

const FILEPATH = "src/mork/internal/util.gleam";

export function check(cond, yes, nope) {
  if (cond) {
    return yes;
  } else {
    return nope;
  }
}

function do_expand_tabs_indent(loop$s, loop$col) {
  while (true) {
    let s = loop$s;
    let col = loop$col;
    if (s.startsWith(" ")) {
      let rest = s.slice(1);
      loop$s = rest;
      loop$col = col + 1;
    } else if (s.startsWith("\t")) {
      let rest = s.slice(1);
      loop$s = rest;
      loop$col = col + (4 - (col % 4));
    } else {
      return [s, col];
    }
  }
}

function expand_tabs(s, col) {
  let $ = do_expand_tabs_indent(s, col);
  let body;
  let indent;
  body = $[0];
  indent = $[1];
  if (indent === 0) {
    return body;
  } else {
    let indent$1 = indent;
    return $string.repeat(" ", indent$1) + body;
  }
}

export function expand_tabs_indent(s) {
  let $ = do_expand_tabs_indent(s, 0);
  let body;
  let indent;
  body = $[0];
  indent = $[1];
  if (indent === 0) {
    return [body, indent];
  } else {
    return [$string.repeat(" ", indent) + body, indent];
  }
}

function expand_tabs_blockquote(loop$s, loop$col) {
  while (true) {
    let s = loop$s;
    let col = loop$col;
    if (s.startsWith(" ")) {
      let rest = s.slice(1);
      loop$s = rest;
      loop$col = col + 1;
    } else if (s.startsWith(">")) {
      let rest = s.slice(1);
      let $ = do_expand_tabs_indent(rest, col + 1);
      let body;
      let indent;
      body = $[0];
      indent = $[1];
      return $string.repeat(" ", (indent - col) - 1) + body;
    } else if (s.startsWith("\t")) {
      let rest = s.slice(1);
      loop$s = rest;
      loop$col = col + (4 - (col % 4));
    } else {
      return $string.repeat(" ", col + 1) + s;
    }
  }
}

function expand_tabs_postmarker(loop$rest, loop$col, loop$acc) {
  while (true) {
    let rest = loop$rest;
    let col = loop$col;
    let acc = loop$acc;
    if (rest.startsWith("\t")) {
      let rest$1 = rest.slice(1);
      let newcol = col + (4 - (col % 4));
      loop$rest = rest$1;
      loop$col = newcol;
      loop$acc = acc + $string.repeat(" ", newcol - col);
    } else if (rest.startsWith(" ")) {
      let ch = " ";
      let rest$1 = rest.slice(1);
      loop$rest = rest$1;
      loop$col = col + 1;
      loop$acc = acc + ch;
    } else {
      return acc + rest;
    }
  }
}

function expand_tabs_premarker(rest, marker, col, acc) {
  return lazy_guard(
    $string.starts_with(rest, marker),
    () => {
      return expand_tabs_postmarker(
        $string.drop_start(rest, 1),
        col + 1,
        acc + marker,
      );
    },
    () => {
      if (rest.startsWith("\t")) {
        let rest$1 = rest.slice(1);
        let newcol = col + (4 - (col % 4));
        return expand_tabs_premarker(
          rest$1,
          marker,
          newcol,
          acc + $string.repeat(" ", newcol - col),
        );
      } else if (rest.startsWith("0")) {
        let ch = "0";
        let rest$1 = rest.slice(1);
        return expand_tabs_premarker(rest$1, marker, col + 1, acc + ch);
      } else if (rest.startsWith("1")) {
        let ch = "1";
        let rest$1 = rest.slice(1);
        return expand_tabs_premarker(rest$1, marker, col + 1, acc + ch);
      } else if (rest.startsWith("2")) {
        let ch = "2";
        let rest$1 = rest.slice(1);
        return expand_tabs_premarker(rest$1, marker, col + 1, acc + ch);
      } else if (rest.startsWith("3")) {
        let ch = "3";
        let rest$1 = rest.slice(1);
        return expand_tabs_premarker(rest$1, marker, col + 1, acc + ch);
      } else if (rest.startsWith("4")) {
        let ch = "4";
        let rest$1 = rest.slice(1);
        return expand_tabs_premarker(rest$1, marker, col + 1, acc + ch);
      } else if (rest.startsWith("5")) {
        let ch = "5";
        let rest$1 = rest.slice(1);
        return expand_tabs_premarker(rest$1, marker, col + 1, acc + ch);
      } else if (rest.startsWith("6")) {
        let ch = "6";
        let rest$1 = rest.slice(1);
        return expand_tabs_premarker(rest$1, marker, col + 1, acc + ch);
      } else if (rest.startsWith("7")) {
        let ch = "7";
        let rest$1 = rest.slice(1);
        return expand_tabs_premarker(rest$1, marker, col + 1, acc + ch);
      } else if (rest.startsWith("8")) {
        let ch = "8";
        let rest$1 = rest.slice(1);
        return expand_tabs_premarker(rest$1, marker, col + 1, acc + ch);
      } else if (rest.startsWith("9")) {
        let ch = "9";
        let rest$1 = rest.slice(1);
        return expand_tabs_premarker(rest$1, marker, col + 1, acc + ch);
      } else if (rest.startsWith(" ")) {
        let ch = " ";
        let rest$1 = rest.slice(1);
        return expand_tabs_premarker(rest$1, marker, col + 1, acc + ch);
      } else {
        return acc + rest;
      }
    },
  );
}

function expand_tabs_listitem(s, marker) {
  return expand_tabs_premarker(s, marker, 0, "");
}

function do_find_indent(loop$line, loop$depth) {
  while (true) {
    let line = loop$line;
    let depth = loop$depth;
    if (line.startsWith(" ")) {
      let rest = line.slice(1);
      loop$line = rest;
      loop$depth = depth + 1;
    } else if (line.startsWith("\t")) {
      let rest = line.slice(1);
      loop$line = rest;
      loop$depth = depth + (4 - (depth % 4));
    } else {
      return depth;
    }
  }
}

/**
 * Figure out the indent of the line with
 * tab stop at 4
 */
export function find_indent(line) {
  return do_find_indent(line, 0);
}

function do_strip_indent(loop$line, loop$indent) {
  while (true) {
    let line = loop$line;
    let indent = loop$indent;
    if (line.startsWith(" ")) {
      let rest = line.slice(1);
      loop$line = rest;
      loop$indent = indent + 1;
    } else if (line.startsWith("\t")) {
      let rest = line.slice(1);
      loop$line = rest;
      loop$indent = indent + (4 - (indent % 4));
    } else {
      return [line, indent];
    }
  }
}

/**
 * Calculate and strip the indent of the line
 * returns the stripped line and indent
 */
export function strip_indent(line) {
  return do_strip_indent(line, 0);
}

function has_ordinal_marker(loop$line, loop$marker) {
  while (true) {
    let line = loop$line;
    let marker = loop$marker;
    if (line.startsWith("0")) {
      let line$1 = line.slice(1);
      loop$line = line$1;
      loop$marker = marker;
    } else if (line.startsWith("1")) {
      let line$1 = line.slice(1);
      loop$line = line$1;
      loop$marker = marker;
    } else if (line.startsWith("2")) {
      let line$1 = line.slice(1);
      loop$line = line$1;
      loop$marker = marker;
    } else if (line.startsWith("3")) {
      let line$1 = line.slice(1);
      loop$line = line$1;
      loop$marker = marker;
    } else if (line.startsWith("4")) {
      let line$1 = line.slice(1);
      loop$line = line$1;
      loop$marker = marker;
    } else if (line.startsWith("5")) {
      let line$1 = line.slice(1);
      loop$line = line$1;
      loop$marker = marker;
    } else if (line.startsWith("6")) {
      let line$1 = line.slice(1);
      loop$line = line$1;
      loop$marker = marker;
    } else if (line.startsWith("7")) {
      let line$1 = line.slice(1);
      loop$line = line$1;
      loop$marker = marker;
    } else if (line.startsWith("8")) {
      let line$1 = line.slice(1);
      loop$line = line$1;
      loop$marker = marker;
    } else if (line.startsWith("9")) {
      let line$1 = line.slice(1);
      loop$line = line$1;
      loop$marker = marker;
    } else {
      return $string.starts_with(line, marker);
    }
  }
}

/**
 * Strip indent from the beginning of the line
 * while expanding indent tabs
 */
export function drop_indent(line, count) {
  let $ = do_expand_tabs_indent(line, 0);
  let body;
  let indent;
  body = $[0];
  indent = $[1];
  let indent$1 = $int.max(indent - count, 0);
  return $string.repeat(" ", indent$1) + body;
}

/**
 * Removes the blockquote marker from the beginning
 * of the line, and also expands any tab following
 * the blockquote marker
 */
export function drop_blockquote_marker(line) {
  let $ = expand_tabs_blockquote(line, 0);
  if ($.startsWith(" ")) {
    let line$1 = $.slice(1);
    return line$1;
  } else {
    return $;
  }
}

function has_blockquote_marker(line) {
  if (line.startsWith(">")) {
    return true;
  } else if (line.startsWith(" >")) {
    return true;
  } else if (line.startsWith("  >")) {
    return true;
  } else if (line.startsWith("   >")) {
    return true;
  } else {
    return false;
  }
}

export function drop_all_blockquote_markers(loop$line) {
  while (true) {
    let line = loop$line;
    let $ = has_blockquote_marker(line);
    if ($) {
      let _pipe = line;
      let _pipe$1 = drop_blockquote_marker(_pipe);
      loop$line = _pipe$1;
    } else {
      return line;
    }
  }
}

export function clear_marker(line, marker, indent) {
  let line$1 = expand_tabs_listitem(line, marker);
  return $string.repeat(" ", indent) + $string.drop_start(line$1, indent);
}

export function do_drop_spaces(loop$line, loop$spaces) {
  while (true) {
    let line = loop$line;
    let spaces = loop$spaces;
    if (line.startsWith(" ") && spaces > 0) {
      let line$1 = line.slice(1);
      loop$line = line$1;
      loop$spaces = spaces - 1;
    } else {
      return line;
    }
  }
}

export function drop_3_spaces(line) {
  return do_drop_spaces(line, 3);
}

/**
 * Presuppose that this IS a list item starting line
 * If so, does it have a matching line marker to the
 * given marker?
 */
export function has_list_marker(line, marker) {
  let line$1 = drop_3_spaces(line);
  if (marker === "-") {
    let ch = marker;
    return $string.starts_with(line$1, ch);
  } else if (marker === "+") {
    let ch = marker;
    return $string.starts_with(line$1, ch);
  } else if (marker === "*") {
    let ch = marker;
    return $string.starts_with(line$1, ch);
  } else {
    if (line$1.startsWith("0")) {
      let line$2 = line$1.slice(1);
      return has_ordinal_marker(line$2, marker);
    } else if (line$1.startsWith("1")) {
      let line$2 = line$1.slice(1);
      return has_ordinal_marker(line$2, marker);
    } else if (line$1.startsWith("2")) {
      let line$2 = line$1.slice(1);
      return has_ordinal_marker(line$2, marker);
    } else if (line$1.startsWith("3")) {
      let line$2 = line$1.slice(1);
      return has_ordinal_marker(line$2, marker);
    } else if (line$1.startsWith("4")) {
      let line$2 = line$1.slice(1);
      return has_ordinal_marker(line$2, marker);
    } else if (line$1.startsWith("5")) {
      let line$2 = line$1.slice(1);
      return has_ordinal_marker(line$2, marker);
    } else if (line$1.startsWith("6")) {
      let line$2 = line$1.slice(1);
      return has_ordinal_marker(line$2, marker);
    } else if (line$1.startsWith("7")) {
      let line$2 = line$1.slice(1);
      return has_ordinal_marker(line$2, marker);
    } else if (line$1.startsWith("8")) {
      let line$2 = line$1.slice(1);
      return has_ordinal_marker(line$2, marker);
    } else if (line$1.startsWith("9")) {
      let line$2 = line$1.slice(1);
      return has_ordinal_marker(line$2, marker);
    } else {
      return false;
    }
  }
}

export function count_spaces(loop$line, loop$acc) {
  while (true) {
    let line = loop$line;
    let acc = loop$acc;
    if (line.startsWith(" ")) {
      let line$1 = line.slice(1);
      loop$line = line$1;
      loop$acc = acc + 1;
    } else {
      return acc;
    }
  }
}

export function collapse_interior_space(s) {
  let $ = $regexp.from_string("\\s+");
  let re;
  if ($ instanceof Ok) {
    re = $[0];
  } else {
    throw makeError(
      "let_assert",
      FILEPATH,
      "mork/internal/util",
      242,
      "collapse_interior_space",
      "Pattern match failed, no pattern matched the value.",
      {
        value: $,
        start: 6037,
        end: 6083,
        pattern_start: 6048,
        pattern_end: 6054
      }
    )
  }
  return $regexp.replace(re, s, " ");
}

function do_gobble_link_label(loop$sp, loop$rest, loop$acc) {
  while (true) {
    let sp = loop$sp;
    let rest = loop$rest;
    let acc = loop$acc;
    let $ = $splitter.split(sp, rest);
    let l;
    let s;
    let r;
    l = $[0];
    s = $[1];
    r = $[2];
    let body = acc + l;
    if (s === "") {
      return [body, ""];
    } else if (s === "\\") {
      if (r.startsWith("\\")) {
        let rest$1 = r.slice(1);
        loop$sp = sp;
        loop$rest = rest$1;
        loop$acc = body + "\\";
      } else if (r.startsWith("]")) {
        let rest$1 = r.slice(1);
        loop$sp = sp;
        loop$rest = rest$1;
        loop$acc = body + "]";
      } else if (r.startsWith("[")) {
        let rest$1 = r.slice(1);
        loop$sp = sp;
        loop$rest = rest$1;
        loop$acc = body + "[";
      } else {
        loop$sp = sp;
        loop$rest = r;
        loop$acc = body + "\\";
      }
    } else if (s === "[") {
      return ["", acc + rest];
    } else if (s === "]") {
      return [body, r];
    } else {
      throw makeError(
        "panic",
        FILEPATH,
        "mork/internal/util",
        270,
        "do_gobble_link_label",
        "bad splitter, bad",
        {}
      )
    }
  }
}

export function gobble_link_label(sp, rest) {
  let $ = do_gobble_link_label(sp, rest, "");
  let label;
  let rest$1;
  label = $[0];
  rest$1 = $[1];
  let label$1 = collapse_interior_space(label);
  return [label$1, rest$1];
}

export function gobble_hspace(loop$in) {
  while (true) {
    let in$ = loop$in;
    if (in$.startsWith(" ")) {
      let in$1 = in$.slice(1);
      loop$in = in$1;
    } else if (in$.startsWith("\t")) {
      let in$1 = in$.slice(1);
      loop$in = in$1;
    } else {
      return in$;
    }
  }
}

function do_parse_link_dest(loop$sp, loop$in, loop$acc, loop$stack, loop$value) {
  while (true) {
    let sp = loop$sp;
    let in$ = loop$in;
    let acc = loop$acc;
    let stack = loop$stack;
    let value = loop$value;
    let $ = $splitter.split(sp, in$);
    let l;
    let s;
    let r;
    l = $[0];
    s = $[1];
    r = $[2];
    let body = acc + l;
    if (s === "") {
      if (stack instanceof $Empty) {
        if (body === "") {
          return new Error(undefined);
        } else {
          return value($document.new_destination(body), r);
        }
      } else {
        return new Error(undefined);
      }
    } else if (s === "\n") {
      return value($document.new_destination(body), r);
    } else if (s === "\\") {
      if (r.startsWith("!")) {
        let ch = "!";
        let rest = r.slice(1);
        loop$sp = sp;
        loop$in = rest;
        loop$acc = body + ch;
        loop$stack = stack;
        loop$value = value;
      } else if (r.startsWith("#")) {
        let ch = "#";
        let rest = r.slice(1);
        loop$sp = sp;
        loop$in = rest;
        loop$acc = body + ch;
        loop$stack = stack;
        loop$value = value;
      } else if (r.startsWith("$")) {
        let ch = "$";
        let rest = r.slice(1);
        loop$sp = sp;
        loop$in = rest;
        loop$acc = body + ch;
        loop$stack = stack;
        loop$value = value;
      } else if (r.startsWith("%")) {
        let ch = "%";
        let rest = r.slice(1);
        loop$sp = sp;
        loop$in = rest;
        loop$acc = body + ch;
        loop$stack = stack;
        loop$value = value;
      } else if (r.startsWith("&")) {
        let ch = "&";
        let rest = r.slice(1);
        loop$sp = sp;
        loop$in = rest;
        loop$acc = body + ch;
        loop$stack = stack;
        loop$value = value;
      } else if (r.startsWith("'")) {
        let ch = "'";
        let rest = r.slice(1);
        loop$sp = sp;
        loop$in = rest;
        loop$acc = body + ch;
        loop$stack = stack;
        loop$value = value;
      } else if (r.startsWith("(")) {
        let ch = "(";
        let rest = r.slice(1);
        loop$sp = sp;
        loop$in = rest;
        loop$acc = body + ch;
        loop$stack = stack;
        loop$value = value;
      } else if (r.startsWith(")")) {
        let ch = ")";
        let rest = r.slice(1);
        loop$sp = sp;
        loop$in = rest;
        loop$acc = body + ch;
        loop$stack = stack;
        loop$value = value;
      } else if (r.startsWith("*")) {
        let ch = "*";
        let rest = r.slice(1);
        loop$sp = sp;
        loop$in = rest;
        loop$acc = body + ch;
        loop$stack = stack;
        loop$value = value;
      } else if (r.startsWith("+")) {
        let ch = "+";
        let rest = r.slice(1);
        loop$sp = sp;
        loop$in = rest;
        loop$acc = body + ch;
        loop$stack = stack;
        loop$value = value;
      } else if (r.startsWith(",")) {
        let ch = ",";
        let rest = r.slice(1);
        loop$sp = sp;
        loop$in = rest;
        loop$acc = body + ch;
        loop$stack = stack;
        loop$value = value;
      } else if (r.startsWith("-")) {
        let ch = "-";
        let rest = r.slice(1);
        loop$sp = sp;
        loop$in = rest;
        loop$acc = body + ch;
        loop$stack = stack;
        loop$value = value;
      } else if (r.startsWith(".")) {
        let ch = ".";
        let rest = r.slice(1);
        loop$sp = sp;
        loop$in = rest;
        loop$acc = body + ch;
        loop$stack = stack;
        loop$value = value;
      } else if (r.startsWith("/")) {
        let ch = "/";
        let rest = r.slice(1);
        loop$sp = sp;
        loop$in = rest;
        loop$acc = body + ch;
        loop$stack = stack;
        loop$value = value;
      } else if (r.startsWith(":")) {
        let ch = ":";
        let rest = r.slice(1);
        loop$sp = sp;
        loop$in = rest;
        loop$acc = body + ch;
        loop$stack = stack;
        loop$value = value;
      } else if (r.startsWith(";")) {
        let ch = ";";
        let rest = r.slice(1);
        loop$sp = sp;
        loop$in = rest;
        loop$acc = body + ch;
        loop$stack = stack;
        loop$value = value;
      } else if (r.startsWith("=")) {
        let ch = "=";
        let rest = r.slice(1);
        loop$sp = sp;
        loop$in = rest;
        loop$acc = body + ch;
        loop$stack = stack;
        loop$value = value;
      } else if (r.startsWith("?")) {
        let ch = "?";
        let rest = r.slice(1);
        loop$sp = sp;
        loop$in = rest;
        loop$acc = body + ch;
        loop$stack = stack;
        loop$value = value;
      } else if (r.startsWith("@")) {
        let ch = "@";
        let rest = r.slice(1);
        loop$sp = sp;
        loop$in = rest;
        loop$acc = body + ch;
        loop$stack = stack;
        loop$value = value;
      } else if (r.startsWith("[")) {
        let ch = "[";
        let rest = r.slice(1);
        loop$sp = sp;
        loop$in = rest;
        loop$acc = body + ch;
        loop$stack = stack;
        loop$value = value;
      } else if (r.startsWith("\\")) {
        let ch = "\\";
        let rest = r.slice(1);
        loop$sp = sp;
        loop$in = rest;
        loop$acc = body + ch;
        loop$stack = stack;
        loop$value = value;
      } else if (r.startsWith("]")) {
        let ch = "]";
        let rest = r.slice(1);
        loop$sp = sp;
        loop$in = rest;
        loop$acc = body + ch;
        loop$stack = stack;
        loop$value = value;
      } else if (r.startsWith("^")) {
        let ch = "^";
        let rest = r.slice(1);
        loop$sp = sp;
        loop$in = rest;
        loop$acc = body + ch;
        loop$stack = stack;
        loop$value = value;
      } else if (r.startsWith("_")) {
        let ch = "_";
        let rest = r.slice(1);
        loop$sp = sp;
        loop$in = rest;
        loop$acc = body + ch;
        loop$stack = stack;
        loop$value = value;
      } else if (r.startsWith("`")) {
        let ch = "`";
        let rest = r.slice(1);
        loop$sp = sp;
        loop$in = rest;
        loop$acc = body + ch;
        loop$stack = stack;
        loop$value = value;
      } else if (r.startsWith("{")) {
        let ch = "{";
        let rest = r.slice(1);
        loop$sp = sp;
        loop$in = rest;
        loop$acc = body + ch;
        loop$stack = stack;
        loop$value = value;
      } else if (r.startsWith("|")) {
        let ch = "|";
        let rest = r.slice(1);
        loop$sp = sp;
        loop$in = rest;
        loop$acc = body + ch;
        loop$stack = stack;
        loop$value = value;
      } else if (r.startsWith("}")) {
        let ch = "}";
        let rest = r.slice(1);
        loop$sp = sp;
        loop$in = rest;
        loop$acc = body + ch;
        loop$stack = stack;
        loop$value = value;
      } else if (r.startsWith("~")) {
        let ch = "~";
        let rest = r.slice(1);
        loop$sp = sp;
        loop$in = rest;
        loop$acc = body + ch;
        loop$stack = stack;
        loop$value = value;
      } else if (r.startsWith("\"")) {
        let ch = "\"";
        let rest = r.slice(1);
        loop$sp = sp;
        loop$in = rest;
        loop$acc = body + ch;
        loop$stack = stack;
        loop$value = value;
      } else if (r.startsWith("<")) {
        let ch = "<";
        let rest = r.slice(1);
        loop$sp = sp;
        loop$in = rest;
        loop$acc = body + ch;
        loop$stack = stack;
        loop$value = value;
      } else if (r.startsWith(">")) {
        let ch = ">";
        let rest = r.slice(1);
        loop$sp = sp;
        loop$in = rest;
        loop$acc = body + ch;
        loop$stack = stack;
        loop$value = value;
      } else {
        loop$sp = sp;
        loop$in = r;
        loop$acc = body + "\\";
        loop$stack = stack;
        loop$value = value;
      }
    } else if (s === ")") {
      if (stack instanceof $Empty) {
        return value($document.new_destination(body), ")" + r);
      } else {
        let $1 = stack.head;
        if ($1 === ")") {
          let rest = stack.tail;
          loop$sp = sp;
          loop$in = r;
          loop$acc = body + ")";
          loop$stack = rest;
          loop$value = value;
        } else {
          return new Error(undefined);
        }
      }
    } else if (s === "(") {
      loop$sp = sp;
      loop$in = r;
      loop$acc = body + "(";
      loop$stack = listPrepend(")", stack);
      loop$value = value;
    } else if (s === " ") {
      if (stack instanceof $Empty) {
        return value($document.new_destination(body), r);
      } else {
        return new Error(undefined);
      }
    } else if (s === "\t") {
      if (stack instanceof $Empty) {
        return value($document.new_destination(body), r);
      } else {
        return new Error(undefined);
      }
    } else {
      throw makeError(
        "panic",
        FILEPATH,
        "mork/internal/util",
        410,
        "do_parse_link_dest",
        "missing case in splitter",
        {}
      )
    }
  }
}

function try_pop(ch, in$, value) {
  if (in$.startsWith("<")) {
    let first = "<";
    if (ch === first) {
      let rest = in$.slice(1);
      return value(rest);
    } else {
      return new Error(undefined);
    }
  } else if (in$.startsWith(">")) {
    let first = ">";
    if (ch === first) {
      let rest = in$.slice(1);
      return value(rest);
    } else {
      return new Error(undefined);
    }
  } else {
    return new Error(undefined);
  }
}

function do_parse_link_dest_tag(loop$sp, loop$in, loop$acc, loop$value) {
  while (true) {
    let sp = loop$sp;
    let in$ = loop$in;
    let acc = loop$acc;
    let value = loop$value;
    let $ = $splitter.split(sp, in$);
    let l;
    let s;
    let r;
    l = $[0];
    s = $[1];
    r = $[2];
    if (s === "") {
      return new Error(undefined);
    } else if (s === "\\") {
      let $1 = $string.pop_grapheme(r);
      if ($1 instanceof Ok) {
        let ch = $1[0][0];
        let rest = $1[0][1];
        loop$sp = sp;
        loop$in = rest;
        loop$acc = acc + ch;
        loop$value = value;
      } else {
        loop$sp = sp;
        loop$in = "";
        loop$acc = acc + "\\";
        loop$value = value;
      }
    } else if (s === "\n") {
      return new Error(undefined);
    } else if (s === "<") {
      return new Error(undefined);
    } else if (s === ">") {
      return value($document.new_destination(acc + l), s + r);
    } else {
      throw makeError(
        "panic",
        FILEPATH,
        "mork/internal/util",
        441,
        "do_parse_link_dest_tag",
        "`panic` expression evaluated.",
        {}
      )
    }
  }
}

/**
 * expects to find a link destination..
 * can be empty
 * can be < ... >
 * can end with ) or eof
 */
export function parse_link_dest(in$, sp_link_dest, sp_link_dest_tag, value) {
  let $ = $string.starts_with(in$, "<");
  if ($) {
    return try_pop(
      "<",
      in$,
      (in$) => {
        return do_parse_link_dest_tag(
          sp_link_dest_tag,
          in$,
          "",
          (dest, in$) => {
            return try_pop(
              ">",
              in$,
              (in$) => {
                if (in$ === " ") {
                  return value(dest, in$);
                } else if (in$ === "\t") {
                  return value(dest, in$);
                } else if (in$ === "\r") {
                  return value(dest, in$);
                } else if (in$ === "\n") {
                  return value(dest, in$);
                } else if (in$ === "") {
                  return value(dest, in$);
                } else if (in$ === ")") {
                  return value(dest, in$);
                } else if (in$ === "]") {
                  return value(dest, in$);
                } else {
                  return new Error(undefined);
                }
              },
            );
          },
        );
      },
    );
  } else {
    let in$1 = gobble_hspace(in$);
    return do_parse_link_dest(
      sp_link_dest,
      in$1,
      "",
      toList([]),
      (dest, in$) => { return value(dest, in$); },
    );
  }
}

export function is_blank(loop$line) {
  while (true) {
    let line = loop$line;
    if (line === "") {
      return true;
    } else if (line.startsWith(" ")) {
      let line$1 = line.slice(1);
      loop$line = line$1;
    } else if (line.startsWith("\t")) {
      let line$1 = line.slice(1);
      loop$line = line$1;
    } else {
      return false;
    }
  }
}

export function is_blankn(loop$line) {
  while (true) {
    let line = loop$line;
    if (line === "") {
      return true;
    } else if (line.startsWith(" ")) {
      let line$1 = line.slice(1);
      loop$line = line$1;
    } else if (line.startsWith("\t")) {
      let line$1 = line.slice(1);
      loop$line = line$1;
    } else if (line.startsWith("\n")) {
      return true;
    } else {
      return false;
    }
  }
}

function do_parse_link_title(
  loop$sp,
  loop$in,
  loop$brace,
  loop$acc,
  loop$stack,
  loop$value
) {
  while (true) {
    let sp = loop$sp;
    let in$ = loop$in;
    let brace = loop$brace;
    let acc = loop$acc;
    let stack = loop$stack;
    let value = loop$value;
    let $ = $splitter.split(sp, in$);
    let l;
    let s;
    let r;
    l = $[0];
    s = $[1];
    r = $[2];
    if (s === "\\") {
      if (r.startsWith("!")) {
        let ch = "!";
        let rest = r.slice(1);
        loop$sp = sp;
        loop$in = rest;
        loop$brace = brace;
        loop$acc = (acc + l) + ch;
        loop$stack = stack;
        loop$value = value;
      } else if (r.startsWith("#")) {
        let ch = "#";
        let rest = r.slice(1);
        loop$sp = sp;
        loop$in = rest;
        loop$brace = brace;
        loop$acc = (acc + l) + ch;
        loop$stack = stack;
        loop$value = value;
      } else if (r.startsWith("$")) {
        let ch = "$";
        let rest = r.slice(1);
        loop$sp = sp;
        loop$in = rest;
        loop$brace = brace;
        loop$acc = (acc + l) + ch;
        loop$stack = stack;
        loop$value = value;
      } else if (r.startsWith("%")) {
        let ch = "%";
        let rest = r.slice(1);
        loop$sp = sp;
        loop$in = rest;
        loop$brace = brace;
        loop$acc = (acc + l) + ch;
        loop$stack = stack;
        loop$value = value;
      } else if (r.startsWith("&")) {
        let rest = r.slice(1);
        loop$sp = sp;
        loop$in = rest;
        loop$brace = brace;
        loop$acc = (acc + l) + "&amp;";
        loop$stack = stack;
        loop$value = value;
      } else if (r.startsWith("'")) {
        let ch = "'";
        let rest = r.slice(1);
        loop$sp = sp;
        loop$in = rest;
        loop$brace = brace;
        loop$acc = (acc + l) + ch;
        loop$stack = stack;
        loop$value = value;
      } else if (r.startsWith("(")) {
        let ch = "(";
        let rest = r.slice(1);
        loop$sp = sp;
        loop$in = rest;
        loop$brace = brace;
        loop$acc = (acc + l) + ch;
        loop$stack = stack;
        loop$value = value;
      } else if (r.startsWith(")")) {
        let ch = ")";
        let rest = r.slice(1);
        loop$sp = sp;
        loop$in = rest;
        loop$brace = brace;
        loop$acc = (acc + l) + ch;
        loop$stack = stack;
        loop$value = value;
      } else if (r.startsWith("*")) {
        let ch = "*";
        let rest = r.slice(1);
        loop$sp = sp;
        loop$in = rest;
        loop$brace = brace;
        loop$acc = (acc + l) + ch;
        loop$stack = stack;
        loop$value = value;
      } else if (r.startsWith("+")) {
        let ch = "+";
        let rest = r.slice(1);
        loop$sp = sp;
        loop$in = rest;
        loop$brace = brace;
        loop$acc = (acc + l) + ch;
        loop$stack = stack;
        loop$value = value;
      } else if (r.startsWith(",")) {
        let ch = ",";
        let rest = r.slice(1);
        loop$sp = sp;
        loop$in = rest;
        loop$brace = brace;
        loop$acc = (acc + l) + ch;
        loop$stack = stack;
        loop$value = value;
      } else if (r.startsWith("-")) {
        let ch = "-";
        let rest = r.slice(1);
        loop$sp = sp;
        loop$in = rest;
        loop$brace = brace;
        loop$acc = (acc + l) + ch;
        loop$stack = stack;
        loop$value = value;
      } else if (r.startsWith(".")) {
        let ch = ".";
        let rest = r.slice(1);
        loop$sp = sp;
        loop$in = rest;
        loop$brace = brace;
        loop$acc = (acc + l) + ch;
        loop$stack = stack;
        loop$value = value;
      } else if (r.startsWith("/")) {
        let ch = "/";
        let rest = r.slice(1);
        loop$sp = sp;
        loop$in = rest;
        loop$brace = brace;
        loop$acc = (acc + l) + ch;
        loop$stack = stack;
        loop$value = value;
      } else if (r.startsWith(":")) {
        let ch = ":";
        let rest = r.slice(1);
        loop$sp = sp;
        loop$in = rest;
        loop$brace = brace;
        loop$acc = (acc + l) + ch;
        loop$stack = stack;
        loop$value = value;
      } else if (r.startsWith(";")) {
        let ch = ";";
        let rest = r.slice(1);
        loop$sp = sp;
        loop$in = rest;
        loop$brace = brace;
        loop$acc = (acc + l) + ch;
        loop$stack = stack;
        loop$value = value;
      } else if (r.startsWith("<")) {
        let rest = r.slice(1);
        loop$sp = sp;
        loop$in = rest;
        loop$brace = brace;
        loop$acc = (acc + l) + "&lt;";
        loop$stack = stack;
        loop$value = value;
      } else if (r.startsWith("=")) {
        let ch = "=";
        let rest = r.slice(1);
        loop$sp = sp;
        loop$in = rest;
        loop$brace = brace;
        loop$acc = (acc + l) + ch;
        loop$stack = stack;
        loop$value = value;
      } else if (r.startsWith(">")) {
        let rest = r.slice(1);
        loop$sp = sp;
        loop$in = rest;
        loop$brace = brace;
        loop$acc = (acc + l) + "&gt;";
        loop$stack = stack;
        loop$value = value;
      } else if (r.startsWith("?")) {
        let ch = "?";
        let rest = r.slice(1);
        loop$sp = sp;
        loop$in = rest;
        loop$brace = brace;
        loop$acc = (acc + l) + ch;
        loop$stack = stack;
        loop$value = value;
      } else if (r.startsWith("@")) {
        let ch = "@";
        let rest = r.slice(1);
        loop$sp = sp;
        loop$in = rest;
        loop$brace = brace;
        loop$acc = (acc + l) + ch;
        loop$stack = stack;
        loop$value = value;
      } else if (r.startsWith("[")) {
        let ch = "[";
        let rest = r.slice(1);
        loop$sp = sp;
        loop$in = rest;
        loop$brace = brace;
        loop$acc = (acc + l) + ch;
        loop$stack = stack;
        loop$value = value;
      } else if (r.startsWith("\"")) {
        let rest = r.slice(1);
        loop$sp = sp;
        loop$in = rest;
        loop$brace = brace;
        loop$acc = (acc + l) + "&quot;";
        loop$stack = stack;
        loop$value = value;
      } else if (r.startsWith("\\")) {
        let ch = "\\";
        let rest = r.slice(1);
        loop$sp = sp;
        loop$in = rest;
        loop$brace = brace;
        loop$acc = (acc + l) + ch;
        loop$stack = stack;
        loop$value = value;
      } else if (r.startsWith("]")) {
        let ch = "]";
        let rest = r.slice(1);
        loop$sp = sp;
        loop$in = rest;
        loop$brace = brace;
        loop$acc = (acc + l) + ch;
        loop$stack = stack;
        loop$value = value;
      } else if (r.startsWith("^")) {
        let ch = "^";
        let rest = r.slice(1);
        loop$sp = sp;
        loop$in = rest;
        loop$brace = brace;
        loop$acc = (acc + l) + ch;
        loop$stack = stack;
        loop$value = value;
      } else if (r.startsWith("_")) {
        let ch = "_";
        let rest = r.slice(1);
        loop$sp = sp;
        loop$in = rest;
        loop$brace = brace;
        loop$acc = (acc + l) + ch;
        loop$stack = stack;
        loop$value = value;
      } else if (r.startsWith("`")) {
        let ch = "`";
        let rest = r.slice(1);
        loop$sp = sp;
        loop$in = rest;
        loop$brace = brace;
        loop$acc = (acc + l) + ch;
        loop$stack = stack;
        loop$value = value;
      } else if (r.startsWith("{")) {
        let ch = "{";
        let rest = r.slice(1);
        loop$sp = sp;
        loop$in = rest;
        loop$brace = brace;
        loop$acc = (acc + l) + ch;
        loop$stack = stack;
        loop$value = value;
      } else if (r.startsWith("|")) {
        let ch = "|";
        let rest = r.slice(1);
        loop$sp = sp;
        loop$in = rest;
        loop$brace = brace;
        loop$acc = (acc + l) + ch;
        loop$stack = stack;
        loop$value = value;
      } else if (r.startsWith("}")) {
        let ch = "}";
        let rest = r.slice(1);
        loop$sp = sp;
        loop$in = rest;
        loop$brace = brace;
        loop$acc = (acc + l) + ch;
        loop$stack = stack;
        loop$value = value;
      } else if (r.startsWith("~")) {
        let ch = "~";
        let rest = r.slice(1);
        loop$sp = sp;
        loop$in = rest;
        loop$brace = brace;
        loop$acc = (acc + l) + ch;
        loop$stack = stack;
        loop$value = value;
      } else {
        loop$sp = sp;
        loop$in = r;
        loop$brace = brace;
        loop$acc = (acc + l) + s;
        loop$stack = stack;
        loop$value = value;
      }
    } else if (s === "\"") {
      let $1 = brace === "\"";
      if ($1) {
        return value(new Some(acc + l), r);
      } else {
        loop$sp = sp;
        loop$in = r;
        loop$brace = brace;
        loop$acc = (acc + l) + "\"";
        loop$stack = stack;
        loop$value = value;
      }
    } else if (s === "'") {
      let $1 = brace === "'";
      if ($1) {
        return value(new Some(acc + l), r);
      } else {
        loop$sp = sp;
        loop$in = r;
        loop$brace = brace;
        loop$acc = (acc + l) + "'";
        loop$stack = stack;
        loop$value = value;
      }
    } else if (s === ")") {
      if (stack instanceof $Empty) {
        return value(new Some(acc + l), r);
      } else {
        let stack$1 = stack.tail;
        loop$sp = sp;
        loop$in = r;
        loop$brace = brace;
        loop$acc = (acc + l) + ")";
        loop$stack = stack$1;
        loop$value = value;
      }
    } else if (s === "(") {
      loop$sp = sp;
      loop$in = r;
      loop$brace = brace;
      loop$acc = (acc + l) + "(";
      loop$stack = listPrepend(")", stack);
      loop$value = value;
    } else if (s === "\n") {
      let $1 = (r !== "") && is_blankn(r);
      if ($1) {
        return new Error(undefined);
      } else {
        loop$sp = sp;
        loop$in = r;
        loop$brace = brace;
        loop$acc = (acc + l) + "\n";
        loop$stack = stack;
        loop$value = value;
      }
    } else {
      return new Error(undefined);
    }
  }
}

/**
 * a successful parse leaves the state pointing at a )
 */
export function parse_link_title(in$, sp_link_title, value) {
  if (in$.startsWith(")")) {
    return value(new None(), in$);
  } else if (in$.startsWith("\"")) {
    let ch = "\"";
    let rest = in$.slice(1);
    return do_parse_link_title(sp_link_title, rest, ch, "", toList([]), value);
  } else if (in$.startsWith("'")) {
    let ch = "'";
    let rest = in$.slice(1);
    return do_parse_link_title(sp_link_title, rest, ch, "", toList([]), value);
  } else if (in$.startsWith("(")) {
    let ch = "(";
    let rest = in$.slice(1);
    return do_parse_link_title(sp_link_title, rest, ch, "", toList([]), value);
  } else {
    return new Error(undefined);
  }
}

function parse_ordinal(ord) {
  let ordlen = $string.length(ord);
  return guard(
    (ordlen < 1) || (ordlen > 9),
    new Error(undefined),
    () => {
      let _pipe = ord;
      let _pipe$1 = $int.parse(_pipe);
      return $result.try$(
        _pipe$1,
        (ord) => {
          return guard(
            ord < 0,
            new Error(undefined),
            () => { return new Ok(ord); },
          );
        },
      );
    },
  );
}

/**
 * The rules for the number of required
 * spaces after the list marker are a bit
 * tricky: If there are _too many_ spaces
 * after the list marker, the spaces become
 * part of an indented block and the space
 * requirement for the list item collapses
 * to a single space, otherwise 1 - 4 spaces
 * will be "consumed" by the list item.
 * 
 * @ignore
 */
function calc_post_item_width(idx, post) {
  let _block;
  if (post === "") {
    _block = 1;
  } else if (post.startsWith(" ")) {
    let expanded = expand_tabs(post, 0);
    let $ = count_spaces(expanded, 0);
    let sp = $;
    if (sp > 4) {
      _block = 1;
    } else {
      _block = $;
    }
  } else if (post.startsWith("\t")) {
    let expanded = expand_tabs(post, 0);
    let $ = count_spaces(expanded, 0);
    let sp = $;
    if (sp > 4) {
      _block = 1;
    } else {
      _block = $;
    }
  } else {
    _block = 0;
  }
  let postcount = _block;
  let _block$1;
  if (postcount === 0) {
    _block$1 = postcount;
  } else {
    let n = postcount;
    _block$1 = idx + n;
  }
  let ret = _block$1;
  return ret;
}

export function do_countdrop_spaces(loop$line, loop$spaces, loop$count) {
  while (true) {
    let line = loop$line;
    let spaces = loop$spaces;
    let count = loop$count;
    if (line.startsWith(" ") && spaces > 0) {
      let rest = line.slice(1);
      loop$line = rest;
      loop$spaces = spaces - 1;
      loop$count = count + 1;
    } else if (line === "") {
      return [count, line];
    } else {
      return [count, line];
    }
  }
}

function countdrop_3_spaces(line) {
  return do_countdrop_spaces(line, 3, 0);
}

export function is_empty_list(sp_dot_paren, line) {
  let $ = countdrop_3_spaces(line);
  let line$1;
  line$1 = $[1];
  if (line$1.startsWith("-")) {
    let rest = line$1.slice(1);
    return is_blank(rest);
  } else if (line$1.startsWith("+")) {
    let rest = line$1.slice(1);
    return is_blank(rest);
  } else if (line$1.startsWith("*")) {
    let rest = line$1.slice(1);
    return is_blank(rest);
  } else {
    let $1 = $splitter.split(sp_dot_paren, line$1);
    let ord;
    let marker;
    let rest;
    ord = $1[0];
    marker = $1[1];
    rest = $1[2];
    return guard(
      (marker !== ".") && (marker !== ")"),
      false,
      () => {
        let $2 = parse_ordinal(ord);
        if ($2 instanceof Ok) {
          return is_blank(rest);
        } else {
          return false;
        }
      },
    );
  }
}

/**
 * Returns
 * Ok(#(marker, indent)) or Error(Nil)
 */
export function parse_bullet_item(line) {
  let $ = countdrop_3_spaces(line);
  let idx;
  let line$1;
  idx = $[0];
  line$1 = $[1];
  if (line$1.startsWith("-")) {
    let marker = "-";
    let rest = line$1.slice(1);
    let $1 = is_blank(rest);
    if ($1) {
      return new Ok([marker, idx + 2]);
    } else {
      let indent = calc_post_item_width(idx + 1, rest);
      return guard(
        indent === 0,
        new Error(undefined),
        () => { return new Ok([marker, indent]); },
      );
    }
  } else if (line$1.startsWith("+")) {
    let marker = "+";
    let rest = line$1.slice(1);
    let $1 = is_blank(rest);
    if ($1) {
      return new Ok([marker, idx + 2]);
    } else {
      let indent = calc_post_item_width(idx + 1, rest);
      return guard(
        indent === 0,
        new Error(undefined),
        () => { return new Ok([marker, indent]); },
      );
    }
  } else if (line$1.startsWith("*")) {
    let marker = "*";
    let rest = line$1.slice(1);
    let $1 = is_blank(rest);
    if ($1) {
      return new Ok([marker, idx + 2]);
    } else {
      let indent = calc_post_item_width(idx + 1, rest);
      return guard(
        indent === 0,
        new Error(undefined),
        () => { return new Ok([marker, indent]); },
      );
    }
  } else {
    return new Error(undefined);
  }
}

/**
 * Returns
 * Ok(#(marker, indent, ord)) or Error(Nil)
 */
export function parse_ordinal_item(sp_dot_paren, line) {
  let $ = countdrop_3_spaces(line);
  let idx;
  let line$1;
  idx = $[0];
  line$1 = $[1];
  let $1 = $splitter.split(sp_dot_paren, line$1);
  let ord;
  let marker;
  let rest;
  ord = $1[0];
  marker = $1[1];
  rest = $1[2];
  return guard(
    (marker !== ".") && (marker !== ")"),
    new Error(undefined),
    () => {
      let ordlen = $string.length(ord);
      return guard(
        (ordlen < 1) || (ordlen > 9),
        new Error(undefined),
        () => {
          let _pipe = ord;
          let _pipe$1 = $int.parse(_pipe);
          return $result.try$(
            _pipe$1,
            (ord) => {
              return guard(
                ord < 0,
                new Error(undefined),
                () => {
                  let indent = calc_post_item_width((idx + ordlen) + 1, rest);
                  return guard(
                    indent === 0,
                    new Error(undefined),
                    () => { return new Ok([marker, indent, ord]); },
                  );
                },
              );
            },
          );
        },
      );
    },
  );
}

/**
 * Read the rest of the asterisk sequence
 * and return it as a count, for delimiter
 * parsing
 */
export function take_star_run(loop$in, loop$acc) {
  while (true) {
    let in$ = loop$in;
    let acc = loop$acc;
    if (in$.startsWith("*")) {
      let in$1 = in$.slice(1);
      loop$in = in$1;
      loop$acc = acc + 1;
    } else {
      return [acc, in$];
    }
  }
}

/**
 * Read the rest of the underscore sequence
 * and return it as a count, for delimiter
 * parsing
 */
export function take_unds_run(loop$in, loop$acc) {
  while (true) {
    let in$ = loop$in;
    let acc = loop$acc;
    if (in$.startsWith("_")) {
      let in$1 = in$.slice(1);
      loop$in = in$1;
      loop$acc = acc + 1;
    } else {
      return [acc, in$];
    }
  }
}

/**
 * Read the rest of the backtick sequence
 * and return it as a string (handier for
 * code span parsing)
 */
export function take_quot_run(loop$in, loop$acc) {
  while (true) {
    let in$ = loop$in;
    let acc = loop$acc;
    if (in$.startsWith("`")) {
      let in$1 = in$.slice(1);
      loop$in = in$1;
      loop$acc = acc + 1;
    } else {
      return [acc, in$];
    }
  }
}

export function take_tilde_run(loop$in, loop$acc) {
  while (true) {
    let in$ = loop$in;
    let acc = loop$acc;
    if (in$.startsWith("~")) {
      let in$1 = in$.slice(1);
      loop$in = in$1;
      loop$acc = acc + 1;
    } else {
      return [acc, in$];
    }
  }
}

export function take_fence_run(in$, fence) {
  if (fence === "`") {
    return take_quot_run(in$, 1);
  } else if (fence === "~") {
    return take_tilde_run(in$, 1);
  } else {
    throw makeError(
      "panic",
      FILEPATH,
      "mork/internal/util",
      750,
      "take_fence_run",
      ("take_fence_run bad fence: " + fence),
      {}
    )
  }
}

function hr_eat_and_count_star(loop$line, loop$count) {
  while (true) {
    let line = loop$line;
    let count = loop$count;
    if (line.startsWith("*")) {
      let line$1 = line.slice(1);
      loop$line = line$1;
      loop$count = count + 1;
    } else if (line.startsWith(" ")) {
      let line$1 = line.slice(1);
      loop$line = line$1;
      loop$count = count;
    } else if (line.startsWith("\t")) {
      let line$1 = line.slice(1);
      loop$line = line$1;
      loop$count = count;
    } else if (line === "") {
      return new Ok(count);
    } else {
      return new Error(undefined);
    }
  }
}

function hr_eat_and_count_dash(loop$line, loop$count) {
  while (true) {
    let line = loop$line;
    let count = loop$count;
    if (line.startsWith("-")) {
      let line$1 = line.slice(1);
      loop$line = line$1;
      loop$count = count + 1;
    } else if (line.startsWith(" ")) {
      let line$1 = line.slice(1);
      loop$line = line$1;
      loop$count = count;
    } else if (line.startsWith("\t")) {
      let line$1 = line.slice(1);
      loop$line = line$1;
      loop$count = count;
    } else if (line === "") {
      return new Ok(count);
    } else {
      return new Error(undefined);
    }
  }
}

function hr_eat_and_count_unds(loop$line, loop$count) {
  while (true) {
    let line = loop$line;
    let count = loop$count;
    if (line.startsWith("_")) {
      let line$1 = line.slice(1);
      loop$line = line$1;
      loop$count = count + 1;
    } else if (line.startsWith(" ")) {
      let line$1 = line.slice(1);
      loop$line = line$1;
      loop$count = count;
    } else if (line.startsWith("\t")) {
      let line$1 = line.slice(1);
      loop$line = line$1;
      loop$count = count;
    } else if (line === "") {
      return new Ok(count);
    } else {
      return new Error(undefined);
    }
  }
}

export function match_hr(line) {
  let line$1 = drop_3_spaces(line);
  let _block;
  if (line$1.startsWith("*")) {
    let line$2 = line$1.slice(1);
    _block = hr_eat_and_count_star(line$2, 1);
  } else if (line$1.startsWith("-")) {
    let line$2 = line$1.slice(1);
    _block = hr_eat_and_count_dash(line$2, 1);
  } else if (line$1.startsWith("_")) {
    let line$2 = line$1.slice(1);
    _block = hr_eat_and_count_unds(line$2, 1);
  } else {
    _block = new Error(undefined);
  }
  let count = _block;
  return $result.unwrap(count, 0) > 2;
}

export function bit_array_at(_, _1) {
  throw makeError(
    "panic",
    FILEPATH,
    "mork/internal/util",
    794,
    "bit_array_at",
    "shouldn't be needed on javascript target",
    {}
  )
}

export function unsafe_bit_array_to_string(_) {
  throw makeError(
    "panic",
    FILEPATH,
    "mork/internal/util",
    799,
    "unsafe_bit_array_to_string",
    "not needed on javascript target",
    {}
  )
}
