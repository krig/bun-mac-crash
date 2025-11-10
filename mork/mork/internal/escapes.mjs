import * as $bool from "../../../gleam_stdlib/gleam/bool.mjs";
import { lazy_guard } from "../../../gleam_stdlib/gleam/bool.mjs";
import * as $int from "../../../gleam_stdlib/gleam/int.mjs";
import * as $result from "../../../gleam_stdlib/gleam/result.mjs";
import * as $string from "../../../gleam_stdlib/gleam/string.mjs";
import * as $splitter from "../../../splitter/splitter.mjs";
import { Ok, toList, makeError } from "../../gleam.mjs";
import * as $entities from "../../mork/internal/entities.mjs";

const FILEPATH = "src/mork/internal/escapes.gleam";

function do_entityrefs(loop$sp, loop$semis, loop$s, loop$acc) {
  while (true) {
    let sp = loop$sp;
    let semis = loop$semis;
    let s = loop$s;
    let acc = loop$acc;
    let $ = $splitter.split(sp, s);
    let l;
    let s$1;
    let r;
    l = $[0];
    s$1 = $[1];
    r = $[2];
    let body = acc + l;
    if (s$1 === "") {
      return body;
    } else if (s$1 === "\\") {
      if (r.startsWith("&")) {
        let r$1 = r.slice(1);
        loop$sp = sp;
        loop$semis = semis;
        loop$s = r$1;
        loop$acc = body + "\\&";
      } else {
        loop$sp = sp;
        loop$semis = semis;
        loop$s = r;
        loop$acc = body + "\\";
      }
    } else if (s$1 === "&") {
      let $1 = $splitter.split(semis, r);
      let code;
      let rr;
      code = $1[0];
      rr = $1[2];
      let $2 = $entities.resolve(code);
      if ($2 instanceof Ok) {
        let result = $2[0];
        loop$sp = sp;
        loop$semis = semis;
        loop$s = rr;
        loop$acc = body + result;
      } else {
        loop$sp = sp;
        loop$semis = semis;
        loop$s = r;
        loop$acc = body + "&";
      }
    } else {
      throw makeError(
        "panic",
        FILEPATH,
        "mork/internal/escapes",
        106,
        "do_entityrefs",
        "unreachable",
        {}
      )
    }
  }
}

export function entityrefs(s, amp, semi) {
  return do_entityrefs(amp, semi, s, "");
}

function parse_codepoint(codepoint) {
  let _block;
  if (codepoint.startsWith("x")) {
    let hex = codepoint.slice(1);
    let _pipe = hex;
    _block = $int.base_parse(_pipe, 16);
  } else if (codepoint.startsWith("X")) {
    let hex = codepoint.slice(1);
    let _pipe = hex;
    _block = $int.base_parse(_pipe, 16);
  } else {
    let _pipe = codepoint;
    _block = $int.parse(_pipe);
  }
  let codepoint$1 = _block;
  let _pipe = codepoint$1;
  let _pipe$1 = $result.map(
    _pipe,
    (cp) => {
      if (cp === 0) {
        return 0xFFFD;
      } else {
        return cp;
      }
    },
  );
  let _pipe$2 = $result.try$(_pipe$1, $string.utf_codepoint);
  return $result.try$(
    _pipe$2,
    (cp) => { return new Ok($string.from_utf_codepoints(toList([cp]))); },
  );
}

function do_unescape(loop$sp, loop$s, loop$acc) {
  while (true) {
    let sp = loop$sp;
    let s = loop$s;
    let acc = loop$acc;
    let $ = $splitter.split(sp, s);
    let l;
    let esc;
    let r;
    l = $[0];
    esc = $[1];
    r = $[2];
    let body = acc + l;
    if (esc === "") {
      return body;
    } else {
      if (r === "") {
        return body + "\\";
      } else if (r.startsWith("\"")) {
        let rest = r.slice(1);
        loop$sp = sp;
        loop$s = rest;
        loop$acc = body + "&quot;";
      } else if (r.startsWith("&")) {
        let rest = r.slice(1);
        loop$sp = sp;
        loop$s = rest;
        loop$acc = body + "&amp;";
      } else if (r.startsWith("<")) {
        let rest = r.slice(1);
        loop$sp = sp;
        loop$s = rest;
        loop$acc = body + "&lt;";
      } else if (r.startsWith(">")) {
        let rest = r.slice(1);
        loop$sp = sp;
        loop$s = rest;
        loop$acc = body + "&gt;";
      } else if (r.startsWith("\\")) {
        let ch = "\\";
        let rest = r.slice(1);
        loop$sp = sp;
        loop$s = rest;
        loop$acc = body + ch;
      } else if (r.startsWith("!")) {
        let ch = "!";
        let rest = r.slice(1);
        loop$sp = sp;
        loop$s = rest;
        loop$acc = body + ch;
      } else if (r.startsWith("#")) {
        let ch = "#";
        let rest = r.slice(1);
        loop$sp = sp;
        loop$s = rest;
        loop$acc = body + ch;
      } else if (r.startsWith("$")) {
        let ch = "$";
        let rest = r.slice(1);
        loop$sp = sp;
        loop$s = rest;
        loop$acc = body + ch;
      } else if (r.startsWith("%")) {
        let ch = "%";
        let rest = r.slice(1);
        loop$sp = sp;
        loop$s = rest;
        loop$acc = body + ch;
      } else if (r.startsWith("'")) {
        let ch = "'";
        let rest = r.slice(1);
        loop$sp = sp;
        loop$s = rest;
        loop$acc = body + ch;
      } else if (r.startsWith("(")) {
        let ch = "(";
        let rest = r.slice(1);
        loop$sp = sp;
        loop$s = rest;
        loop$acc = body + ch;
      } else if (r.startsWith(")")) {
        let ch = ")";
        let rest = r.slice(1);
        loop$sp = sp;
        loop$s = rest;
        loop$acc = body + ch;
      } else if (r.startsWith("*")) {
        let ch = "*";
        let rest = r.slice(1);
        loop$sp = sp;
        loop$s = rest;
        loop$acc = body + ch;
      } else if (r.startsWith("+")) {
        let ch = "+";
        let rest = r.slice(1);
        loop$sp = sp;
        loop$s = rest;
        loop$acc = body + ch;
      } else if (r.startsWith(",")) {
        let ch = ",";
        let rest = r.slice(1);
        loop$sp = sp;
        loop$s = rest;
        loop$acc = body + ch;
      } else if (r.startsWith("-")) {
        let ch = "-";
        let rest = r.slice(1);
        loop$sp = sp;
        loop$s = rest;
        loop$acc = body + ch;
      } else if (r.startsWith(".")) {
        let ch = ".";
        let rest = r.slice(1);
        loop$sp = sp;
        loop$s = rest;
        loop$acc = body + ch;
      } else if (r.startsWith("/")) {
        let ch = "/";
        let rest = r.slice(1);
        loop$sp = sp;
        loop$s = rest;
        loop$acc = body + ch;
      } else if (r.startsWith(":")) {
        let ch = ":";
        let rest = r.slice(1);
        loop$sp = sp;
        loop$s = rest;
        loop$acc = body + ch;
      } else if (r.startsWith(";")) {
        let ch = ";";
        let rest = r.slice(1);
        loop$sp = sp;
        loop$s = rest;
        loop$acc = body + ch;
      } else if (r.startsWith("=")) {
        let ch = "=";
        let rest = r.slice(1);
        loop$sp = sp;
        loop$s = rest;
        loop$acc = body + ch;
      } else if (r.startsWith("?")) {
        let ch = "?";
        let rest = r.slice(1);
        loop$sp = sp;
        loop$s = rest;
        loop$acc = body + ch;
      } else if (r.startsWith("@")) {
        let ch = "@";
        let rest = r.slice(1);
        loop$sp = sp;
        loop$s = rest;
        loop$acc = body + ch;
      } else if (r.startsWith("[")) {
        let ch = "[";
        let rest = r.slice(1);
        loop$sp = sp;
        loop$s = rest;
        loop$acc = body + ch;
      } else if (r.startsWith("]")) {
        let ch = "]";
        let rest = r.slice(1);
        loop$sp = sp;
        loop$s = rest;
        loop$acc = body + ch;
      } else if (r.startsWith("^")) {
        let ch = "^";
        let rest = r.slice(1);
        loop$sp = sp;
        loop$s = rest;
        loop$acc = body + ch;
      } else if (r.startsWith("_")) {
        let ch = "_";
        let rest = r.slice(1);
        loop$sp = sp;
        loop$s = rest;
        loop$acc = body + ch;
      } else if (r.startsWith("`")) {
        let ch = "`";
        let rest = r.slice(1);
        loop$sp = sp;
        loop$s = rest;
        loop$acc = body + ch;
      } else if (r.startsWith("{")) {
        let ch = "{";
        let rest = r.slice(1);
        loop$sp = sp;
        loop$s = rest;
        loop$acc = body + ch;
      } else if (r.startsWith("|")) {
        let ch = "|";
        let rest = r.slice(1);
        loop$sp = sp;
        loop$s = rest;
        loop$acc = body + ch;
      } else if (r.startsWith("}")) {
        let ch = "}";
        let rest = r.slice(1);
        loop$sp = sp;
        loop$s = rest;
        loop$acc = body + ch;
      } else if (r.startsWith("~")) {
        let ch = "~";
        let rest = r.slice(1);
        loop$sp = sp;
        loop$s = rest;
        loop$acc = body + ch;
      } else {
        loop$sp = sp;
        loop$s = s;
        loop$acc = body + "\\";
      }
    }
  }
}

export function unescape(s, esc) {
  return do_unescape(esc, s, "");
}

function do_codeblock_escape(loop$sp, loop$s, loop$acc) {
  while (true) {
    let sp = loop$sp;
    let s = loop$s;
    let acc = loop$acc;
    let $ = $splitter.split(sp, s);
    let l;
    let ch;
    let r;
    l = $[0];
    ch = $[1];
    r = $[2];
    let body = acc + l;
    if (ch === "") {
      return body;
    } else if (ch === "\"") {
      loop$sp = sp;
      loop$s = r;
      loop$acc = body + "&quot;";
    } else if (ch === "<") {
      loop$sp = sp;
      loop$s = r;
      loop$acc = body + "&lt;";
    } else if (ch === ">") {
      loop$sp = sp;
      loop$s = r;
      loop$acc = body + "&gt;";
    } else if (ch === "&") {
      loop$sp = sp;
      loop$s = r;
      loop$acc = body + "&amp;";
    } else {
      throw makeError(
        "panic",
        FILEPATH,
        "mork/internal/escapes",
        188,
        "do_codeblock_escape",
        "unreachable",
        {}
      )
    }
  }
}

export function codeblock_escape(sp_codeblock, s) {
  return do_codeblock_escape(sp_codeblock, s, "");
}

function do_amp(sp, r, acc, next) {
  let semis = $splitter.new$(toList([";"]));
  let $ = $splitter.split(semis, r);
  let code;
  let semi;
  let rest;
  code = $[0];
  semi = $[1];
  rest = $[2];
  return lazy_guard(
    semi === "",
    () => { return next(sp, r, acc + "&amp;"); },
    () => {
      if (code.startsWith("#")) {
        let codepoint = code.slice(1);
        let $1 = parse_codepoint(codepoint);
        if ($1 instanceof Ok) {
          let codepoint$1 = $1[0];
          return next(sp, rest, acc + do_html_escape(sp, codepoint$1, ""));
        } else {
          return next(sp, r, acc + "&amp;");
        }
      } else if (code === "amp") {
        return next(sp, rest, acc + "&amp;");
      } else if (code === "lt") {
        return next(sp, rest, acc + "&lt;");
      } else if (code === "gt") {
        return next(sp, rest, acc + "&gt;");
      } else if (code === "quot") {
        return next(sp, rest, acc + "&quot;");
      } else {
        let $1 = $entities.resolve(code);
        if ($1 instanceof Ok) {
          let result = $1[0];
          return next(sp, rest, acc + result);
        } else {
          return next(sp, r, acc + "&amp;");
        }
      }
    },
  );
}

function do_html_escape(loop$sp, loop$in, loop$acc) {
  while (true) {
    let sp = loop$sp;
    let in$ = loop$in;
    let acc = loop$acc;
    let $ = $splitter.split(sp, in$);
    let l;
    let s;
    let r;
    l = $[0];
    s = $[1];
    r = $[2];
    let acc$1 = acc + l;
    if (s === "") {
      return acc$1;
    } else if (s === "\\") {
      if (r.startsWith("\"")) {
        let tail = r.slice(1);
        loop$sp = sp;
        loop$in = tail;
        loop$acc = acc$1 + "&quot;";
      } else if (r.startsWith("&")) {
        let tail = r.slice(1);
        loop$sp = sp;
        loop$in = tail;
        loop$acc = acc$1 + "&amp;";
      } else if (r.startsWith("<")) {
        let tail = r.slice(1);
        loop$sp = sp;
        loop$in = tail;
        loop$acc = acc$1 + "&lt;";
      } else if (r.startsWith(">")) {
        let tail = r.slice(1);
        loop$sp = sp;
        loop$in = tail;
        loop$acc = acc$1 + "&gt;";
      } else {
        loop$sp = sp;
        loop$in = r;
        loop$acc = acc$1 + "\\";
      }
    } else if (s === "\"") {
      loop$sp = sp;
      loop$in = r;
      loop$acc = acc$1 + "&quot;";
    } else if (s === "&") {
      return do_amp(sp, r, acc$1, do_html_escape);
    } else if (s === "<") {
      loop$sp = sp;
      loop$in = r;
      loop$acc = acc$1 + "&lt;";
    } else if (s === ">") {
      loop$sp = sp;
      loop$in = r;
      loop$acc = acc$1 + "&gt;";
    } else {
      throw makeError(
        "panic",
        FILEPATH,
        "mork/internal/escapes",
        29,
        "do_html_escape",
        "error in html_escape splitter",
        {}
      )
    }
  }
}

export function html_escape(s, sp) {
  return do_html_escape(sp, s, "");
}

function do_html_escape_2(loop$sp, loop$in, loop$acc) {
  while (true) {
    let sp = loop$sp;
    let in$ = loop$in;
    let acc = loop$acc;
    let $ = $splitter.split(sp, in$);
    let l;
    let s;
    let r;
    l = $[0];
    s = $[1];
    r = $[2];
    let acc$1 = acc + l;
    if (s === "") {
      return acc$1;
    } else if (s === "\\") {
      if (r.startsWith("\"")) {
        let tail = r.slice(1);
        loop$sp = sp;
        loop$in = tail;
        loop$acc = acc$1 + "\"";
      } else if (r.startsWith("&")) {
        let tail = r.slice(1);
        loop$sp = sp;
        loop$in = tail;
        loop$acc = acc$1 + "&amp;";
      } else if (r.startsWith("<")) {
        let tail = r.slice(1);
        loop$sp = sp;
        loop$in = tail;
        loop$acc = acc$1 + "&lt;";
      } else if (r.startsWith(">")) {
        let tail = r.slice(1);
        loop$sp = sp;
        loop$in = tail;
        loop$acc = acc$1 + "&gt;";
      } else {
        loop$sp = sp;
        loop$in = r;
        loop$acc = acc$1 + "\\";
      }
    } else if (s === "\"") {
      loop$sp = sp;
      loop$in = r;
      loop$acc = acc$1 + "\"";
    } else if (s === "&") {
      return do_amp(sp, r, acc$1, do_html_escape_2);
    } else if (s === "<") {
      loop$sp = sp;
      loop$in = r;
      loop$acc = acc$1 + "&lt;";
    } else if (s === ">") {
      loop$sp = sp;
      loop$in = r;
      loop$acc = acc$1 + "&gt;";
    } else {
      throw makeError(
        "panic",
        FILEPATH,
        "mork/internal/escapes",
        54,
        "do_html_escape_2",
        "error in html_escape splitter",
        {}
      )
    }
  }
}

export function html_escape_2(s, sp) {
  return do_html_escape_2(sp, s, "");
}
