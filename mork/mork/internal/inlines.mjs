import * as $regexp from "../../../gleam_regexp/gleam/regexp.mjs";
import * as $bool from "../../../gleam_stdlib/gleam/bool.mjs";
import { lazy_guard } from "../../../gleam_stdlib/gleam/bool.mjs";
import * as $list from "../../../gleam_stdlib/gleam/list.mjs";
import * as $option from "../../../gleam_stdlib/gleam/option.mjs";
import { None, Some } from "../../../gleam_stdlib/gleam/option.mjs";
import * as $result from "../../../gleam_stdlib/gleam/result.mjs";
import * as $string from "../../../gleam_stdlib/gleam/string.mjs";
import * as $splitter from "../../../splitter/splitter.mjs";
import {
  Ok,
  Error,
  toList,
  Empty as $Empty,
  prepend as listPrepend,
  CustomType as $CustomType,
  makeError,
} from "../../gleam.mjs";
import * as $document from "../../mork/document.mjs";
import {
  Autolink,
  BlockQuote,
  BulletList,
  CodeSpan,
  Delim,
  Document,
  EmailAutolink,
  Emphasis,
  Footnote,
  FullImage,
  FullLink,
  HardBreak,
  Heading,
  InlineFootnote,
  InlineHtml,
  LinkData,
  ListItem,
  OrderedList,
  Paragraph,
  RawHtml,
  RefImage,
  RefLink,
  SoftBreak,
  Strong,
  Text,
  UnparsedInline,
} from "../../mork/document.mjs";
import * as $context from "../../mork/internal/context.mjs";
import { Context } from "../../mork/internal/context.mjs";
import * as $parser from "../../mork/internal/parser.mjs";
import * as $util from "../../mork/internal/util.mjs";
import { do_take_while } from "./mork_ffi.js";

const FILEPATH = "src/mork/internal/inlines.gleam";

class InlineState extends $CustomType {
  constructor(ctx, inlines) {
    super();
    this.ctx = ctx;
    this.inlines = inlines;
  }
}

function push_text(text, inlines) {
  if (text === "") {
    return inlines;
  } else {
    return listPrepend(
      (() => {
        let _pipe = text;
        return new Text(_pipe);
      })(),
      inlines,
    );
  }
}

function make_break(acc, inlines) {
  let nspaces = $util.count_spaces($string.reverse(acc), 0);
  let $ = nspaces >= 2;
  if ($) {
    return listPrepend(
      new HardBreak(),
      push_text($string.drop_end(acc, nspaces), inlines),
    );
  } else {
    return listPrepend(
      new SoftBreak(),
      push_text($string.trim_end(acc), inlines),
    );
  }
}

function do_last_char_of(inline) {
  if (inline instanceof Autolink) {
    return ">";
  } else if (inline instanceof CodeSpan) {
    return "`";
  } else if (inline instanceof EmailAutolink) {
    return ">";
  } else if (inline instanceof Emphasis) {
    return "*";
  } else if (inline instanceof Footnote) {
    return "]";
  } else if (inline instanceof FullImage) {
    return "]";
  } else if (inline instanceof FullLink) {
    return "]";
  } else if (inline instanceof HardBreak) {
    return "\n";
  } else if (inline instanceof InlineFootnote) {
    return "]";
  } else if (inline instanceof InlineHtml) {
    return ">";
  } else if (inline instanceof RawHtml) {
    let text = inline[0];
    return text;
  } else if (inline instanceof RefImage) {
    return "]";
  } else if (inline instanceof RefLink) {
    return "]";
  } else if (inline instanceof SoftBreak) {
    return "\n";
  } else if (inline instanceof Strong) {
    return "*";
  } else if (inline instanceof Text) {
    let text = inline[0];
    return text;
  } else if (inline instanceof Delim) {
    let style = inline.style;
    return style;
  } else {
    let text = inline[0];
    return text;
  }
}

function last_char_of(inlines) {
  if (inlines instanceof $Empty) {
    return "";
  } else {
    let inline = inlines.head;
    return do_last_char_of(inline);
  }
}

function take_while(haystack, needle) {
  return do_take_while(haystack, needle, "");
}

function contains_a_link(inlines) {
  if (inlines instanceof $Empty) {
    return false;
  } else {
    let inline = inlines.head;
    let rest = inlines.tail;
    return (() => {
      if (inline instanceof Emphasis) {
        let inlines$1 = inline[0];
        return contains_a_link(inlines$1);
      } else if (inline instanceof FullImage) {
        let text = inline.text;
        return contains_a_link(text);
      } else if (inline instanceof FullLink) {
        return true;
      } else if (inline instanceof RefImage) {
        let text = inline.text;
        return contains_a_link(text);
      } else if (inline instanceof RefLink) {
        return true;
      } else if (inline instanceof Strong) {
        let inlines$1 = inline[0];
        return contains_a_link(inlines$1);
      } else {
        return false;
      }
    })() || contains_a_link(rest);
  }
}

/**
 * Given a string that contains "destination title)" (the first paren has been eaten)
 * this parses and returns the link data OR error if parsing fails
 * 
 * @ignore
 */
function parse_link_paren(ctx, in$) {
  let in$1 = $util.gobble_hspace(in$);
  return $util.parse_link_dest(
    in$1,
    ctx.cache.sp_link_dest,
    ctx.cache.sp_link_dest_tag,
    (dest, in$) => {
      let in$1 = $util.gobble_hspace(in$);
      if (in$1.startsWith(")")) {
        let rest = in$1.slice(1);
        return new Ok([new LinkData(dest, new None()), rest]);
      } else {
        return $util.parse_link_title(
          in$1,
          ctx.cache.sp_link_title,
          (title, in$) => {
            let in$1 = $util.gobble_hspace(in$);
            if (in$1.startsWith(")")) {
              let rest = in$1.slice(1);
              return new Ok([new LinkData(dest, title), rest]);
            } else {
              return new Error(undefined);
            }
          },
        );
      }
    },
  );
}

function do_split_at_tag(loop$sp, loop$rest, loop$acc, loop$stack) {
  while (true) {
    let sp = loop$sp;
    let rest = loop$rest;
    let acc = loop$acc;
    let stack = loop$stack;
    let $ = $splitter.split(sp, rest);
    let l;
    let s;
    let r;
    l = $[0];
    s = $[1];
    r = $[2];
    if (s === "") {
      return [acc + rest, "", ""];
    } else if (s === ">") {
      if (stack instanceof $Empty) {
        return [acc + l, ">", r];
      } else {
        loop$sp = sp;
        loop$rest = r;
        loop$acc = (acc + l) + ">";
        loop$stack = stack;
      }
    } else if (s === "\"") {
      if (stack instanceof $Empty) {
        loop$sp = sp;
        loop$rest = r;
        loop$acc = (acc + l) + "\"";
        loop$stack = listPrepend("\"", stack);
      } else {
        let $1 = stack.head;
        if ($1 === "\"") {
          let stack$1 = stack.tail;
          loop$sp = sp;
          loop$rest = r;
          loop$acc = (acc + l) + "\"";
          loop$stack = stack$1;
        } else if ($1 === "'") {
          loop$sp = sp;
          loop$rest = r;
          loop$acc = (acc + l) + "\"";
          loop$stack = stack;
        } else {
          loop$sp = sp;
          loop$rest = r;
          loop$acc = (acc + l) + "\"";
          loop$stack = listPrepend("\"", stack);
        }
      }
    } else if (s === "'") {
      if (stack instanceof $Empty) {
        loop$sp = sp;
        loop$rest = r;
        loop$acc = (acc + l) + "'";
        loop$stack = listPrepend("'", stack);
      } else {
        let $1 = stack.head;
        if ($1 === "'") {
          let stack$1 = stack.tail;
          loop$sp = sp;
          loop$rest = r;
          loop$acc = (acc + l) + "'";
          loop$stack = stack$1;
        } else if ($1 === "\"") {
          loop$sp = sp;
          loop$rest = r;
          loop$acc = (acc + l) + "'";
          loop$stack = stack;
        } else {
          loop$sp = sp;
          loop$rest = r;
          loop$acc = (acc + l) + "'";
          loop$stack = listPrepend("'", stack);
        }
      }
    } else if (s === "\\") {
      let $1 = $string.pop_grapheme(r);
      if ($1 instanceof Ok) {
        let ch = $1[0][0];
        let tail = $1[0][1];
        if (ch === "\"") {
          loop$sp = sp;
          loop$rest = tail;
          loop$acc = (acc + l) + ch;
          loop$stack = stack;
        } else if (ch === "'") {
          loop$sp = sp;
          loop$rest = tail;
          loop$acc = (acc + l) + ch;
          loop$stack = stack;
        } else {
          loop$sp = sp;
          loop$rest = r;
          loop$acc = (acc + l) + "\\";
          loop$stack = stack;
        }
      } else {
        loop$sp = sp;
        loop$rest = r;
        loop$acc = (acc + l) + "\\";
        loop$stack = stack;
      }
    } else {
      throw makeError(
        "panic",
        FILEPATH,
        "mork/internal/inlines",
        603,
        "do_split_at_tag",
        "unreachable",
        {}
      )
    }
  }
}

/**
 * We have found a < and are looking for the matching >
 * This looks and respects escapes and attribute tags
 * Returns #(tag, ">", rest) or #(rest, "", "") if no
 * match.
 * 
 * @ignore
 */
function split_at_tag(ctx, s) {
  return do_split_at_tag(ctx.cache.sp_tag, s, "", toList([]));
}

function normalize_span(s) {
  let s$1 = $string.replace(s, "\n", " ");
  let $ = ($string.starts_with(s$1, " ") && $string.ends_with(s$1, " ")) && !$util.is_blank(
    s$1,
  );
  if ($) {
    let _pipe = s$1;
    let _pipe$1 = $string.drop_start(_pipe, 1);
    return $string.drop_end(_pipe$1, 1);
  } else {
    return s$1;
  }
}

function make_codespan(body) {
  let _pipe = body;
  let _pipe$1 = normalize_span(_pipe);
  return new CodeSpan(_pipe$1);
}

function parse_common_linkref(ctx, acc, inlines, start, full, ref) {
  let stackpos = $list.length(ctx.stack);
  let inlines$1 = push_text(acc, inlines);
  let inner = parse_inlines(
    new Context(
      ctx.cache,
      ctx.state,
      listPrepend("]", ctx.stack),
      ctx.doc,
      ctx.nest,
    ),
  );
  let $ = $util.gobble_link_label(ctx.cache.sp_link_label, ctx.state.start);
  let text;
  text = $[0];
  return lazy_guard(
    $list.length(inner.ctx.stack) !== stackpos,
    () => { return do_parse_inlines(ctx, start, inlines$1); },
    () => {
      return lazy_guard(
        (start !== "![") && contains_a_link(inner.inlines),
        () => {
          let inlines$2 = $list.flatten(
            toList([
              toList([new Text("]")]),
              inner.inlines,
              toList([new Text(start)]),
              inlines$1,
            ]),
          );
          return do_parse_inlines(inner.ctx, "", inlines$2);
        },
        () => {
          let rest = inner.ctx.state.start;
          if (rest.startsWith("(")) {
            let rest$1 = rest.slice(1);
            return link_handle_parens(
              inner.ctx,
              start,
              rest$1,
              text,
              inner.inlines,
              inlines$1,
              ref,
              full,
            );
          } else if (rest.startsWith("[]")) {
            let post = "[]";
            let rest$1 = rest.slice(2);
            return link_handle_reference(
              inner.ctx,
              start,
              rest$1,
              post,
              text,
              inner.inlines,
              inlines$1,
              ref,
            );
          } else if (rest.startsWith("[")) {
            let post = "[";
            let rest$1 = rest.slice(1);
            return link_handle_reference(
              inner.ctx,
              start,
              rest$1,
              post,
              text,
              inner.inlines,
              inlines$1,
              ref,
            );
          } else {
            return link_handle_reference(
              inner.ctx,
              start,
              rest,
              "",
              text,
              inner.inlines,
              inlines$1,
              ref,
            );
          }
        },
      );
    },
  );
}

function do_parse_inlines(loop$ctx, loop$acc, loop$inlines) {
  while (true) {
    let ctx = loop$ctx;
    let acc = loop$acc;
    let inlines = loop$inlines;
    let $ = $splitter.split(ctx.cache.sp_inline, ctx.state.start);
    let l;
    let sep;
    let r;
    l = $[0];
    sep = $[1];
    r = $[2];
    let acc$1 = acc + l;
    if (sep === "") {
      return new InlineState(ctx, push_text(acc$1, inlines));
    } else if (sep === ">") {
      let ch = sep;
      loop$ctx = $context.with_state(ctx, r);
      loop$acc = acc$1 + ch;
      loop$inlines = inlines;
    } else if (sep === "&") {
      let ch = sep;
      loop$ctx = $context.with_state(ctx, r);
      loop$acc = acc$1 + ch;
      loop$inlines = inlines;
    } else if (sep === "\"") {
      let ch = sep;
      loop$ctx = $context.with_state(ctx, r);
      loop$acc = acc$1 + ch;
      loop$inlines = inlines;
    } else if (sep === "\\") {
      return do_inline_escape($context.with_state(ctx, r), acc$1, inlines);
    } else if (sep === "<") {
      return do_parse_inline_html($context.with_state(ctx, r), acc$1, inlines);
    } else if (sep === "![") {
      return do_parse_image($context.with_state(ctx, r), acc$1, inlines);
    } else if (sep === "[^") {
      return do_parse_footnote($context.with_state(ctx, r), acc$1, inlines);
    } else if (sep === "[") {
      return do_parse_linkref($context.with_state(ctx, r), acc$1, inlines);
    } else if (sep === "`") {
      let $1 = $util.take_quot_run(r, 1);
      let run;
      let rest;
      run = $1[0];
      rest = $1[1];
      return do_parse_codespan(
        $context.with_state(ctx, rest),
        run,
        acc$1,
        inlines,
      );
    } else if (sep === "*") {
      let $1 = $util.take_star_run(r, 1);
      let run;
      let rest;
      run = $1[0];
      rest = $1[1];
      return parse_delim(
        $context.with_state(ctx, rest),
        "*",
        run,
        acc$1,
        inlines,
      );
    } else if (sep === "_") {
      let $1 = $util.take_unds_run(r, 1);
      let run;
      let rest;
      run = $1[0];
      rest = $1[1];
      return parse_delim(
        $context.with_state(ctx, rest),
        "_",
        run,
        acc$1,
        inlines,
      );
    } else if (sep === "\n") {
      loop$ctx = $context.with_state(ctx, r);
      loop$acc = "";
      loop$inlines = make_break(acc$1, inlines);
    } else if (sep === "]") {
      let $1 = ctx.stack;
      if ($1 instanceof $Empty) {
        loop$ctx = $context.with_state(ctx, r);
        loop$acc = acc$1 + "]";
        loop$inlines = inlines;
      } else {
        let $2 = $1.head;
        if ($2 === "]") {
          let stack = $1.tail;
          let ctx$1 = new Context(
            ctx.cache,
            $parser.new_state(r, ctx.cache.sp_line),
            stack,
            ctx.doc,
            ctx.nest,
          );
          return new InlineState(ctx$1, push_text(acc$1, inlines));
        } else {
          throw makeError(
            "panic",
            FILEPATH,
            "mork/internal/inlines",
            127,
            "do_parse_inlines",
            "non-bracket on the stack",
            {}
          )
        }
      }
    } else {
      throw makeError(
        "panic",
        FILEPATH,
        "mork/internal/inlines",
        129,
        "do_parse_inlines",
        "unimplemented inline",
        {}
      )
    }
  }
}

function do_parse_image(ctx, acc, inlines) {
  return parse_common_linkref(
    ctx,
    acc,
    inlines,
    "![",
    (var0, var1) => { return new FullImage(var0, var1); },
    (var0, var1) => { return new RefImage(var0, var1); },
  );
}

function parse_delim(ctx, style, len, acc, inlines) {
  let _block;
  let $ = acc !== "";
  if ($) {
    _block = acc;
  } else {
    _block = last_char_of(inlines);
  }
  let before = _block;
  let rest = ctx.state.start;
  let before_is_ws = ctx.cache.ends_with_ws(before);
  let before_is_p = ctx.cache.ends_with_p(before);
  let after_is_ws = ctx.cache.starts_with_ws(rest);
  let after_is_p = ctx.cache.starts_with_p(rest);
  let left_flanking = !after_is_ws && ((!after_is_p || before_is_ws) || before_is_p);
  let right_flanking = !before_is_ws && ((!before_is_p || after_is_ws) || after_is_p);
  let _block$1;
  if (style === "_") {
    _block$1 = [
      left_flanking && (!right_flanking || before_is_p),
      right_flanking && (!left_flanking || after_is_p),
    ];
  } else {
    _block$1 = [left_flanking, right_flanking];
  }
  let $1 = _block$1;
  let can_open;
  let can_close;
  can_open = $1[0];
  can_close = $1[1];
  let inlines$1 = push_text(acc, inlines);
  return do_parse_inlines(
    ctx,
    "",
    listPrepend(new Delim(style, len, can_open, can_close), inlines$1),
  );
}

function do_parse_footnote(ctx, acc, inlines) {
  return do_parse_inlines(ctx, acc + "[^", inlines);
}

function do_parse_linkref(ctx, acc, inlines) {
  return parse_common_linkref(
    ctx,
    acc,
    inlines,
    "[",
    (var0, var1) => { return new FullLink(var0, var1); },
    (var0, var1) => { return new RefLink(var0, var1); },
  );
}

function link_handle_reference(
  ctx,
  start,
  rest,
  acc,
  text,
  inner_inlines,
  inlines,
  ref
) {
  let fail = () => {
    let inlines$1 = $list.flatten(
      toList([
        toList([new Text("]")]),
        inner_inlines,
        toList([new Text(start)]),
        inlines,
      ]),
    );
    return do_parse_inlines(ctx, "", inlines$1);
  };
  let _block;
  if (acc === "[") {
    _block = $util.gobble_link_label(ctx.cache.sp_link_label, rest);
  } else if (acc === "[]") {
    _block = [text, rest];
  } else if (acc === "") {
    _block = [text, rest];
  } else {
    throw makeError(
      "panic",
      FILEPATH,
      "mork/internal/inlines",
      475,
      "link_handle_reference",
      ("unreachable label case, acc=" + acc),
      {}
    )
  }
  let $ = _block;
  let raw_label;
  let rest$1;
  raw_label = $[0];
  rest$1 = $[1];
  return lazy_guard(
    raw_label === "",
    fail,
    () => {
      let _block$1;
      let _pipe = raw_label;
      _block$1 = $util.casefold(_pipe);
      let raw_label$1 = _block$1;
      let link = $document.lookup_link(ctx.doc, raw_label$1);
      if (link instanceof Ok) {
        return do_parse_inlines(
          $context.with_state(ctx, rest$1),
          "",
          listPrepend(
            ref(
              (() => {
                let _pipe$1 = inner_inlines;
                return $list.reverse(_pipe$1);
              })(),
              raw_label$1,
            ),
            inlines,
          ),
        );
      } else {
        return fail();
      }
    },
  );
}

function link_handle_parens(
  ctx,
  start,
  rest,
  text,
  inner_inlines,
  inlines,
  ref,
  full
) {
  let $ = parse_link_paren(ctx, rest);
  if ($ instanceof Ok) {
    let data = $[0][0];
    let rest$1 = $[0][1];
    return do_parse_inlines(
      $context.with_state(ctx, rest$1),
      "",
      listPrepend(
        full(
          (() => {
            let _pipe = inner_inlines;
            return $list.reverse(_pipe);
          })(),
          data,
        ),
        inlines,
      ),
    );
  } else {
    return link_handle_reference(
      ctx,
      start,
      "(" + rest,
      "",
      text,
      inner_inlines,
      inlines,
      ref,
    );
  }
}

function do_parse_inline_html(ctx, acc, inlines) {
  let $ = split_at_tag(ctx, ctx.state.start);
  let html;
  let gt;
  let tail;
  html = $[0];
  gt = $[1];
  tail = $[2];
  return lazy_guard(
    gt === "",
    () => { return do_parse_inlines(ctx, acc + "<", inlines); },
    () => {
      let $1 = $regexp.from_string(
        "^[A-Za-z][A-Za-z0-9+.-]{1,31}:[^\\x00-\\x20<> ]*$",
      );
      let autolink;
      if ($1 instanceof Ok) {
        autolink = $1[0];
      } else {
        throw makeError(
          "let_assert",
          FILEPATH,
          "mork/internal/inlines",
          617,
          "do_parse_inline_html",
          "Pattern match failed, no pattern matched the value.",
          {
            value: $1,
            start: 17521,
            end: 17622,
            pattern_start: 17532,
            pattern_end: 17544
          }
        )
      }
      return lazy_guard(
        $regexp.check(autolink, html),
        () => {
          return do_parse_inlines(
            $context.with_state(ctx, tail),
            "",
            listPrepend(new Autolink(html), listPrepend(new Text(acc), inlines)),
          );
        },
        () => {
          let $2 = $regexp.from_string(
            "^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)*$",
          );
          let email_autolink;
          if ($2 instanceof Ok) {
            email_autolink = $2[0];
          } else {
            throw makeError(
              "let_assert",
              FILEPATH,
              "mork/internal/inlines",
              626,
              "do_parse_inline_html",
              "Pattern match failed, no pattern matched the value.",
              {
                value: $2,
                start: 17807,
                end: 18011,
                pattern_start: 17818,
                pattern_end: 17836
              }
            )
          }
          return lazy_guard(
            $regexp.check(email_autolink, html),
            () => {
              return do_parse_inlines(
                $context.with_state(ctx, tail),
                "",
                listPrepend(
                  new EmailAutolink(html),
                  listPrepend(new Text(acc), inlines),
                ),
              );
            },
            () => {
              return lazy_guard(
                ctx.cache.is_a_html_tag(("<" + html) + ">", false, false),
                () => {
                  return do_parse_inlines(
                    $context.with_state(ctx, tail),
                    "",
                    listPrepend(
                      new RawHtml(("<" + html) + ">"),
                      listPrepend(new Text(acc), inlines),
                    ),
                  );
                },
                () => {
                  if (html === "![CDATA[") {
                    let $3 = $string.split_once(tail, "]]>");
                    if ($3 instanceof Ok) {
                      let bod = $3[0][0];
                      let tail$1 = $3[0][1];
                      return do_parse_inlines(
                        $context.with_state(ctx, tail$1),
                        "",
                        listPrepend(
                          new RawHtml(((("<" + html) + ">") + bod) + "]]>"),
                          listPrepend(new Text(acc), inlines),
                        ),
                      );
                    } else {
                      return do_parse_inlines(ctx, acc + "<", inlines);
                    }
                  } else if (html.startsWith("!")) {
                    return do_parse_inlines(
                      $context.with_state(ctx, tail),
                      "",
                      listPrepend(
                        new RawHtml(("<" + html) + ">"),
                        listPrepend(new Text(acc), inlines),
                      ),
                    );
                  } else if (html.startsWith("?")) {
                    return do_parse_inlines(
                      $context.with_state(ctx, tail),
                      "",
                      listPrepend(
                        new RawHtml(("<" + html) + ">"),
                        listPrepend(new Text(acc), inlines),
                      ),
                    );
                  } else {
                    return do_parse_inlines(ctx, acc + "<", inlines);
                  }
                },
              );
            },
          );
        },
      );
    },
  );
}

function do_parse_codespan_end(ctx, runsplit, run, acc, inlines) {
  let $ = $splitter.split(runsplit, ctx.state.start);
  let pre;
  let runend;
  let post;
  pre = $[0];
  runend = $[1];
  post = $[2];
  return lazy_guard(
    runend === "",
    () => {
      return do_parse_inlines(
        $context.with_state(ctx, acc + ctx.state.start),
        run,
        inlines,
      );
    },
    () => {
      return lazy_guard(
        post === "",
        () => {
          return new InlineState(
            ctx,
            listPrepend(
              (() => {
                let _pipe = (acc + pre);
                return make_codespan(_pipe);
              })(),
              inlines,
            ),
          );
        },
        () => {
          let body = acc + pre;
          let marker = $result.lazy_unwrap(
            $string.first(run),
            () => {
              throw makeError(
                "panic",
                FILEPATH,
                "mork/internal/inlines",
                711,
                "do_parse_codespan_end",
                "`panic` expression evaluated.",
                {}
              )
            },
          );
          return lazy_guard(
            $string.starts_with(post, marker),
            () => {
              let $1 = take_while(post, marker);
              let runrest;
              let post$1;
              runrest = $1[0];
              post$1 = $1[1];
              let acc$1 = (body + runend) + runrest;
              return do_parse_codespan_end(
                $context.with_state(ctx, post$1),
                runsplit,
                run,
                acc$1,
                inlines,
              );
            },
            () => {
              let $1 = "";
              if (!(body !== $1)) {
                throw makeError(
                  "assert",
                  FILEPATH,
                  "mork/internal/inlines",
                  725,
                  "do_parse_codespan_end",
                  "Unreachable = empty code",
                  {
                    kind: "binary_operator",
                    operator: "!=",
                    left: {
                      kind: "expression",
                      value: body,
                      start: 20599,
                      end: 20603
                    },
                    right: {
                      kind: "literal",
                      value: $1,
                      start: 20607,
                      end: 20609
                    },
                    start: 20592,
                    end: 20609,
                    expression_start: 20599
                  }
                )
              }
              return do_parse_inlines(
                $context.with_state(ctx, post),
                "",
                listPrepend(
                  (() => {
                    let _pipe = body;
                    return make_codespan(_pipe);
                  })(),
                  inlines,
                ),
              );
            },
          );
        },
      );
    },
  );
}

function do_parse_codespan(ctx, run, acc, inlines) {
  let _block;
  let $1 = run === 1;
  if ($1) {
    _block = ["`", ctx.cache.sp_1backquote];
  } else {
    let runs = $string.repeat("`", run);
    _block = [runs, $splitter.new$(toList([runs]))];
  }
  let $ = _block;
  let runs;
  let runsplit;
  runs = $[0];
  runsplit = $[1];
  let rest = ctx.state.start;
  return lazy_guard(
    rest === "",
    () => { return new InlineState(ctx, push_text(acc + runs, inlines)); },
    () => {
      return do_parse_codespan_end(
        ctx,
        runsplit,
        runs,
        "",
        push_text(acc, inlines),
      );
    },
  );
}

function do_inline_escape(ctx, acc, inlines) {
  let $ = ctx.state.start;
  if ($ === "") {
    return new InlineState(ctx, listPrepend(new Text(acc + "\\"), inlines));
  } else if ($.startsWith("\"")) {
    let rest = $.slice(1);
    return do_parse_inlines(
      $context.with_state(ctx, rest),
      acc + "\\\"",
      inlines,
    );
  } else if ($.startsWith("&")) {
    let rest = $.slice(1);
    return do_parse_inlines(
      $context.with_state(ctx, rest),
      acc + "\\&",
      inlines,
    );
  } else if ($.startsWith("<")) {
    let rest = $.slice(1);
    return do_parse_inlines(
      $context.with_state(ctx, rest),
      acc + "\\<",
      inlines,
    );
  } else if ($.startsWith(">")) {
    let rest = $.slice(1);
    return do_parse_inlines(
      $context.with_state(ctx, rest),
      acc + "\\>",
      inlines,
    );
  } else if ($.startsWith("\\")) {
    let ch = "\\";
    let rest = $.slice(1);
    return do_parse_inlines($context.with_state(ctx, rest), acc + ch, inlines);
  } else if ($.startsWith("!")) {
    let ch = "!";
    let rest = $.slice(1);
    return do_parse_inlines($context.with_state(ctx, rest), acc + ch, inlines);
  } else if ($.startsWith("#")) {
    let ch = "#";
    let rest = $.slice(1);
    return do_parse_inlines($context.with_state(ctx, rest), acc + ch, inlines);
  } else if ($.startsWith("$")) {
    let ch = "$";
    let rest = $.slice(1);
    return do_parse_inlines($context.with_state(ctx, rest), acc + ch, inlines);
  } else if ($.startsWith("%")) {
    let ch = "%";
    let rest = $.slice(1);
    return do_parse_inlines($context.with_state(ctx, rest), acc + ch, inlines);
  } else if ($.startsWith("'")) {
    let ch = "'";
    let rest = $.slice(1);
    return do_parse_inlines($context.with_state(ctx, rest), acc + ch, inlines);
  } else if ($.startsWith("(")) {
    let ch = "(";
    let rest = $.slice(1);
    return do_parse_inlines($context.with_state(ctx, rest), acc + ch, inlines);
  } else if ($.startsWith(")")) {
    let ch = ")";
    let rest = $.slice(1);
    return do_parse_inlines($context.with_state(ctx, rest), acc + ch, inlines);
  } else if ($.startsWith("*")) {
    let ch = "*";
    let rest = $.slice(1);
    return do_parse_inlines($context.with_state(ctx, rest), acc + ch, inlines);
  } else if ($.startsWith("+")) {
    let ch = "+";
    let rest = $.slice(1);
    return do_parse_inlines($context.with_state(ctx, rest), acc + ch, inlines);
  } else if ($.startsWith(",")) {
    let ch = ",";
    let rest = $.slice(1);
    return do_parse_inlines($context.with_state(ctx, rest), acc + ch, inlines);
  } else if ($.startsWith("-")) {
    let ch = "-";
    let rest = $.slice(1);
    return do_parse_inlines($context.with_state(ctx, rest), acc + ch, inlines);
  } else if ($.startsWith(".")) {
    let ch = ".";
    let rest = $.slice(1);
    return do_parse_inlines($context.with_state(ctx, rest), acc + ch, inlines);
  } else if ($.startsWith("/")) {
    let ch = "/";
    let rest = $.slice(1);
    return do_parse_inlines($context.with_state(ctx, rest), acc + ch, inlines);
  } else if ($.startsWith(":")) {
    let ch = ":";
    let rest = $.slice(1);
    return do_parse_inlines($context.with_state(ctx, rest), acc + ch, inlines);
  } else if ($.startsWith(";")) {
    let ch = ";";
    let rest = $.slice(1);
    return do_parse_inlines($context.with_state(ctx, rest), acc + ch, inlines);
  } else if ($.startsWith("=")) {
    let ch = "=";
    let rest = $.slice(1);
    return do_parse_inlines($context.with_state(ctx, rest), acc + ch, inlines);
  } else if ($.startsWith("?")) {
    let ch = "?";
    let rest = $.slice(1);
    return do_parse_inlines($context.with_state(ctx, rest), acc + ch, inlines);
  } else if ($.startsWith("@")) {
    let ch = "@";
    let rest = $.slice(1);
    return do_parse_inlines($context.with_state(ctx, rest), acc + ch, inlines);
  } else if ($.startsWith("[")) {
    let ch = "[";
    let rest = $.slice(1);
    return do_parse_inlines($context.with_state(ctx, rest), acc + ch, inlines);
  } else if ($.startsWith("]")) {
    let ch = "]";
    let rest = $.slice(1);
    return do_parse_inlines($context.with_state(ctx, rest), acc + ch, inlines);
  } else if ($.startsWith("^")) {
    let ch = "^";
    let rest = $.slice(1);
    return do_parse_inlines($context.with_state(ctx, rest), acc + ch, inlines);
  } else if ($.startsWith("_")) {
    let ch = "_";
    let rest = $.slice(1);
    return do_parse_inlines($context.with_state(ctx, rest), acc + ch, inlines);
  } else if ($.startsWith("`")) {
    let ch = "`";
    let rest = $.slice(1);
    return do_parse_inlines($context.with_state(ctx, rest), acc + ch, inlines);
  } else if ($.startsWith("{")) {
    let ch = "{";
    let rest = $.slice(1);
    return do_parse_inlines($context.with_state(ctx, rest), acc + ch, inlines);
  } else if ($.startsWith("|")) {
    let ch = "|";
    let rest = $.slice(1);
    return do_parse_inlines($context.with_state(ctx, rest), acc + ch, inlines);
  } else if ($.startsWith("}")) {
    let ch = "}";
    let rest = $.slice(1);
    return do_parse_inlines($context.with_state(ctx, rest), acc + ch, inlines);
  } else if ($.startsWith("~")) {
    let ch = "~";
    let rest = $.slice(1);
    return do_parse_inlines($context.with_state(ctx, rest), acc + ch, inlines);
  } else if ($.startsWith("\n")) {
    let rest = $.slice(1);
    return do_parse_inlines(
      $context.with_state(ctx, rest),
      "",
      listPrepend(new HardBreak(), push_text(acc, inlines)),
    );
  } else {
    return do_parse_inlines(ctx, acc + "\\", inlines);
  }
}

function consume_delims(ctx, style, pre_len, post_len, inner) {
  return lazy_guard(
    pre_len === 0,
    () => {
      if (post_len === 0) {
        return inner;
      } else {
        return $list.append(
          inner,
          toList([new Delim(style, post_len, false, true)]),
        );
      }
    },
    () => {
      return lazy_guard(
        post_len === 0,
        () => {
          if (pre_len === 0) {
            return inner;
          } else {
            return listPrepend(new Delim(style, pre_len, true, false), inner);
          }
        },
        () => {
          let _block;
          let _pipe = new InlineState(ctx, inner);
          _block = resolve_delims(_pipe);
          let state = _block;
          let inner$1 = state.inlines;
          return lazy_guard(
            (pre_len > 1) && (post_len > 1),
            () => {
              return consume_delims(
                ctx,
                style,
                pre_len - 2,
                post_len - 2,
                toList([new Strong(inner$1)]),
              );
            },
            () => {
              return consume_delims(
                ctx,
                style,
                pre_len - 1,
                post_len - 1,
                toList([new Emphasis(inner$1)]),
              );
            },
          );
        },
      );
    },
  );
}

function resolve_delims(state) {
  return rec_resolve_delims(state, 0);
}

function rec_resolve_delims(loop$state, loop$depth) {
  while (true) {
    let state = loop$state;
    let depth = loop$depth;
    let $ = do_resolve_delims(state.ctx, state.inlines, toList([]), false);
    let inlines;
    let resolves;
    inlines = $[0];
    resolves = $[1];
    if (resolves && depth < 14) {
      loop$state = new InlineState(state.ctx, inlines);
      loop$depth = depth + 1;
    } else {
      return new InlineState(state.ctx, inlines);
    }
  }
}

function do_resolve_delims(loop$ctx, loop$inlines, loop$acc, loop$resolves) {
  while (true) {
    let ctx = loop$ctx;
    let inlines = loop$inlines;
    let acc = loop$acc;
    let resolves = loop$resolves;
    if (inlines instanceof $Empty) {
      return [
        (() => {
          let _pipe = acc;
          return $list.reverse(_pipe);
        })(),
        resolves,
      ];
    } else {
      let $ = inlines.head;
      if ($ instanceof Delim) {
        let $1 = $.can_close;
        if ($1) {
          let rest = inlines.tail;
          let style = $.style;
          let len = $.len;
          let can_open = $.can_open;
          let $2 = matching_opener(
            ctx,
            style,
            len,
            toList([]),
            rest,
            true,
            resolves,
          );
          let inner;
          let opener;
          let tail;
          let resolves$1;
          inner = $2[0];
          opener = $2[1];
          tail = $2[2];
          resolves$1 = $2[3];
          if (opener instanceof Some) {
            let opener$1 = opener[0];
            if (!(opener$1 instanceof Delim)) {
              throw makeError(
                "let_assert",
                FILEPATH,
                "mork/internal/inlines",
                231,
                "do_resolve_delims",
                "Pattern match failed, no pattern matched the value.",
                {
                  value: opener$1,
                  start: 7035,
                  end: 7064,
                  pattern_start: 7046,
                  pattern_end: 7055
                }
              )
            }
            loop$ctx = ctx;
            loop$inlines = tail;
            loop$acc = $list.flatten(
              toList([consume_delims(ctx, style, opener$1.len, len, inner), acc]),
            );
            loop$resolves = true;
          } else {
            let $3 = matching_opener(
              ctx,
              style,
              len,
              toList([]),
              rest,
              false,
              resolves$1,
            );
            let inner$1;
            let opener$1;
            let tail$1;
            let resolves$2;
            inner$1 = $3[0];
            opener$1 = $3[1];
            tail$1 = $3[2];
            resolves$2 = $3[3];
            if (opener$1 instanceof Some) {
              let opener$2 = opener$1[0];
              if (!(opener$2 instanceof Delim)) {
                throw makeError(
                  "let_assert",
                  FILEPATH,
                  "mork/internal/inlines",
                  247,
                  "do_resolve_delims",
                  "Pattern match failed, no pattern matched the value.",
                  {
                    value: opener$2,
                    start: 7504,
                    end: 7533,
                    pattern_start: 7515,
                    pattern_end: 7524
                  }
                )
              }
              loop$ctx = ctx;
              loop$inlines = tail$1;
              loop$acc = $list.flatten(
                toList([
                  consume_delims(ctx, style, opener$2.len, len, inner$1),
                  acc,
                ]),
              );
              loop$resolves = true;
            } else {
              loop$ctx = ctx;
              loop$inlines = rest;
              loop$acc = listPrepend(new Delim(style, len, can_open, true), acc);
              loop$resolves = resolves$2;
            }
          }
        } else {
          let any = $;
          let rest = inlines.tail;
          loop$ctx = ctx;
          loop$inlines = rest;
          loop$acc = listPrepend(any, acc);
          loop$resolves = resolves;
        }
      } else {
        let any = $;
        let rest = inlines.tail;
        loop$ctx = ctx;
        loop$inlines = rest;
        loop$acc = listPrepend(any, acc);
        loop$resolves = resolves;
      }
    }
  }
}

function parse_inlines(ctx) {
  let _pipe = do_parse_inlines(ctx, "", toList([]));
  return resolve_delims(_pipe);
}

function parse_raw_inlines(ctx) {
  let _pipe = parse_inlines(ctx).inlines;
  return $list.reverse(_pipe);
}

function do_inlines(ctx, inlines) {
  if (inlines instanceof $Empty) {
    return $list.flat_map(
      inlines,
      (inline) => {
        if (inline instanceof UnparsedInline) {
          let raw = inline[0];
          return parse_raw_inlines($context.with_state(ctx, raw));
        } else {
          let inline$1 = inline;
          return toList([inline$1]);
        }
      },
    );
  } else {
    let $ = inlines.tail;
    if ($ instanceof $Empty) {
      let $1 = inlines.head;
      if ($1 instanceof UnparsedInline) {
        let raw = $1[0];
        return parse_raw_inlines($context.with_state(ctx, raw));
      } else {
        return $list.flat_map(
          inlines,
          (inline) => {
            if (inline instanceof UnparsedInline) {
              let raw = inline[0];
              return parse_raw_inlines($context.with_state(ctx, raw));
            } else {
              let inline$1 = inline;
              return toList([inline$1]);
            }
          },
        );
      }
    } else {
      return $list.flat_map(
        inlines,
        (inline) => {
          if (inline instanceof UnparsedInline) {
            let raw = inline[0];
            return parse_raw_inlines($context.with_state(ctx, raw));
          } else {
            let inline$1 = inline;
            return toList([inline$1]);
          }
        },
      );
    }
  }
}

function parse_block_inlines(ctx, block) {
  if (block instanceof BlockQuote) {
    let blocks = block.blocks;
    return new BlockQuote(
      $list.map(
        blocks,
        (_capture) => { return parse_block_inlines(ctx, _capture); },
      ),
    );
  } else if (block instanceof BulletList) {
    let pack = block.pack;
    let items = block.items;
    return new BulletList(
      pack,
      $list.map(
        items,
        (item) => {
          return new ListItem(
            $list.map(
              item.blocks,
              (_capture) => { return parse_block_inlines(ctx, _capture); },
            ),
            item.ends_with_blank,
            item.contains_blank,
          );
        },
      ),
    );
  } else if (block instanceof Heading) {
    let level = block.level;
    let text = block.text;
    return new Heading(level, do_inlines(ctx, text));
  } else if (block instanceof OrderedList) {
    let pack = block.pack;
    let items = block.items;
    let start = block.start;
    return new OrderedList(
      pack,
      $list.map(
        items,
        (item) => {
          return new ListItem(
            $list.map(
              item.blocks,
              (_capture) => { return parse_block_inlines(ctx, _capture); },
            ),
            item.ends_with_blank,
            item.contains_blank,
          );
        },
      ),
      start,
    );
  } else if (block instanceof Paragraph) {
    let text = block.text;
    return new Paragraph(do_inlines(ctx, text));
  } else {
    return block;
  }
}

/**
 * Scan through every block and convert any
 * UnparsedInline into another type of inline block.
 * Then return the parsed Document.
 */
export function process_inlines(ctx) {
  let blocks = $list.map(
    ctx.doc.blocks,
    (_capture) => { return parse_block_inlines(ctx, _capture); },
  );
  let _record = ctx.doc;
  return new Document(blocks, _record.links, _record.footnotes);
}

function matching_opener(
  loop$ctx,
  loop$style,
  loop$len,
  loop$acc,
  loop$rest,
  loop$strict,
  loop$resolves
) {
  while (true) {
    let ctx = loop$ctx;
    let style = loop$style;
    let len = loop$len;
    let acc = loop$acc;
    let rest = loop$rest;
    let strict = loop$strict;
    let resolves = loop$resolves;
    if (rest instanceof $Empty) {
      return [toList([]), new None(), acc, resolves];
    } else {
      let $ = rest.head;
      if ($ instanceof Delim) {
        let $1 = $.can_open;
        if ($1) {
          let match_style = $.style;
          let match_len = $.len;
          if ((match_style === style) && (!strict || (match_len === len))) {
            let tail = rest.tail;
            let can_close = $.can_close;
            return [
              acc,
              new Some(new Delim(style, match_len, true, can_close)),
              tail,
              true,
            ];
          } else {
            let inline = $;
            let tail = rest.tail;
            loop$ctx = ctx;
            loop$style = style;
            loop$len = len;
            loop$acc = listPrepend(inline, acc);
            loop$rest = tail;
            loop$strict = strict;
            loop$resolves = resolves;
          }
        } else {
          let $2 = $.can_close;
          if ($2) {
            let $3 = do_resolve_delims(ctx, rest, toList([]), resolves);
            let new_rest;
            let resolves$1;
            new_rest = $3[0];
            resolves$1 = $3[1];
            if (new_rest instanceof $Empty) {
              loop$ctx = ctx;
              loop$style = style;
              loop$len = len;
              loop$acc = acc;
              loop$rest = new_rest;
              loop$strict = strict;
              loop$resolves = resolves$1;
            } else {
              let $4 = new_rest.head;
              if ($4 instanceof Delim) {
                let $5 = $4.can_open;
                if (!$5) {
                  let $6 = $4.can_close;
                  if ($6) {
                    let new_rest$1 = new_rest.tail;
                    let style$1 = $4.style;
                    let len$1 = $4.len;
                    loop$ctx = ctx;
                    loop$style = style$1;
                    loop$len = len$1;
                    loop$acc = listPrepend(
                      new Delim(style$1, len$1, false, true),
                      acc,
                    );
                    loop$rest = new_rest$1;
                    loop$strict = strict;
                    loop$resolves = resolves$1;
                  } else {
                    loop$ctx = ctx;
                    loop$style = style;
                    loop$len = len;
                    loop$acc = acc;
                    loop$rest = new_rest;
                    loop$strict = strict;
                    loop$resolves = resolves$1;
                  }
                } else {
                  loop$ctx = ctx;
                  loop$style = style;
                  loop$len = len;
                  loop$acc = acc;
                  loop$rest = new_rest;
                  loop$strict = strict;
                  loop$resolves = resolves$1;
                }
              } else {
                loop$ctx = ctx;
                loop$style = style;
                loop$len = len;
                loop$acc = acc;
                loop$rest = new_rest;
                loop$strict = strict;
                loop$resolves = resolves$1;
              }
            }
          } else {
            let inline = $;
            let tail = rest.tail;
            loop$ctx = ctx;
            loop$style = style;
            loop$len = len;
            loop$acc = listPrepend(inline, acc);
            loop$rest = tail;
            loop$strict = strict;
            loop$resolves = resolves;
          }
        }
      } else {
        let inline = $;
        let tail = rest.tail;
        loop$ctx = ctx;
        loop$style = style;
        loop$len = len;
        loop$acc = listPrepend(inline, acc);
        loop$rest = tail;
        loop$strict = strict;
        loop$resolves = resolves;
      }
    }
  }
}
