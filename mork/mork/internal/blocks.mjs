import * as $regexp from "../../../gleam_regexp/gleam/regexp.mjs";
import * as $bool from "../../../gleam_stdlib/gleam/bool.mjs";
import { guard, lazy_guard } from "../../../gleam_stdlib/gleam/bool.mjs";
import * as $dict from "../../../gleam_stdlib/gleam/dict.mjs";
import * as $list from "../../../gleam_stdlib/gleam/list.mjs";
import * as $option from "../../../gleam_stdlib/gleam/option.mjs";
import { None, Some } from "../../../gleam_stdlib/gleam/option.mjs";
import * as $result from "../../../gleam_stdlib/gleam/result.mjs";
import * as $string from "../../../gleam_stdlib/gleam/string.mjs";
import {
  Ok,
  Error,
  toList,
  Empty as $Empty,
  prepend as listPrepend,
  CustomType as $CustomType,
  makeError,
  isEqual,
} from "../../gleam.mjs";
import * as $document from "../../mork/document.mjs";
import {
  BlockQuote,
  BulletList,
  Code,
  Document,
  Heading,
  HtmlBlock,
  LinkData,
  ListItem,
  Loose,
  Newline,
  OrderedList,
  Paragraph,
  ThematicBreak,
  Tight,
  UnparsedInline,
} from "../../mork/document.mjs";
import * as $context from "../../mork/internal/context.mjs";
import { Context, NestItem } from "../../mork/internal/context.mjs";
import * as $parser from "../../mork/internal/parser.mjs";
import * as $util from "../../mork/internal/util.mjs";

const FILEPATH = "src/mork/internal/blocks.gleam";

class SetextH1 extends $CustomType {}

class SetextH2 extends $CustomType {}

class SetextNot extends $CustomType {}

function try_parse_blank(ctx, cont) {
  let $ = (() => {
    let _pipe = ctx.state.pos;
    return $util.is_blank(_pipe);
  })();
  if ($) {
    return $context.advance_line_with_blocks(
      ctx,
      listPrepend(new Newline(), ctx.doc.blocks),
    );
  } else {
    return cont();
  }
}

function try_parse_thematic_break(ctx, cont) {
  return lazy_guard(
    !$util.match_hr(ctx.state.pos),
    cont,
    () => {
      return $context.advance_line_with_blocks(
        ctx,
        listPrepend(new ThematicBreak(), ctx.doc.blocks),
      );
    },
  );
}

function take_hashes(loop$input, loop$acc) {
  while (true) {
    let input = loop$input;
    let acc = loop$acc;
    if (input.startsWith("#")) {
      let input$1 = input.slice(1);
      loop$input = input$1;
      loop$acc = acc + 1;
    } else {
      return [acc, input];
    }
  }
}

function take_hspaces(loop$tail, loop$rest) {
  while (true) {
    let tail = loop$tail;
    let rest = loop$rest;
    if (tail.startsWith(" ")) {
      let tail$1 = tail.slice(1);
      loop$tail = tail$1;
      loop$rest = rest;
    } else if (tail.startsWith("\t")) {
      let tail$1 = tail.slice(1);
      loop$tail = tail$1;
      loop$rest = rest;
    } else {
      return rest(tail);
    }
  }
}

function take_hspaces1(tail, cont, rest) {
  if (tail.startsWith(" ")) {
    let tail$1 = tail.slice(1);
    return take_hspaces(tail$1, rest);
  } else if (tail.startsWith("\t")) {
    let tail$1 = tail.slice(1);
    return take_hspaces(tail$1, rest);
  } else if (tail === "") {
    return rest(tail);
  } else {
    return cont();
  }
}

/**
 * Tries to match an ATX-style heading: ## ...
 * rest is ctx.state.pos forwarded past the first #
 * 
 * @ignore
 */
function try_parse_atx_heading(ctx, rest, cont) {
  let $ = take_hashes(rest, 1);
  let num;
  let rest$1;
  num = $[0];
  rest$1 = $[1];
  return lazy_guard(
    num > 6,
    cont,
    () => {
      return take_hspaces1(
        rest$1,
        cont,
        (rest) => {
          let rest$1 = $regexp.replace(ctx.cache.atx_heading_tail, rest, "");
          let _block;
          let $1 = $regexp.check(ctx.cache.atx_heading_empty, rest$1);
          if ($1) {
            _block = "";
          } else {
            _block = rest$1;
          }
          let rest$2 = _block;
          return $context.advance_line_with_blocks(
            ctx,
            listPrepend(
              new Heading(num, toList([new UnparsedInline(rest$2)])),
              ctx.doc.blocks,
            ),
          );
        },
      );
    },
  );
}

function try_or(res, when_err, when_ok) {
  if (res instanceof Ok) {
    let v = res[0];
    return when_ok(v);
  } else {
    return when_err();
  }
}

function are_separated(items) {
  if (items instanceof $Empty) {
    return false;
  } else {
    let $ = items.tail;
    if ($ instanceof $Empty) {
      return false;
    } else {
      let item = items.head;
      let rest = $;
      return item.ends_with_blank || are_separated(rest);
    }
  }
}

function calculate_list_pack(items) {
  let contains = $list.any(items, (item) => { return item.contains_blank; });
  return $util.check(contains || are_separated(items), new Loose(), new Tight());
}

function list_item_indent(ctx, line, marker) {
  if (marker === ".") {
    let $ = $util.parse_ordinal_item(ctx.cache.sp_dot_paren, line);
    if ($ instanceof Ok) {
      let indent = $[0][1];
      return indent;
    } else {
      return 0;
    }
  } else if (marker === ")") {
    let $ = $util.parse_ordinal_item(ctx.cache.sp_dot_paren, line);
    if ($ instanceof Ok) {
      let indent = $[0][1];
      return indent;
    } else {
      return 0;
    }
  } else {
    let $ = $util.parse_bullet_item(line);
    if ($ instanceof Ok) {
      let indent = $[0][1];
      return indent;
    } else {
      return 0;
    }
  }
}

function list_item_line_start(ctx, marker, require_indent) {
  let line = ctx.state.pos;
  return guard(
    $util.is_blank(line),
    [new None(), require_indent],
    () => {
      let line_indent = $util.find_indent(line);
      let list_indent = list_item_indent(ctx, line, marker);
      return guard(
        line_indent > require_indent,
        [new None(), list_indent],
        () => {
          return guard(
            $util.match_hr(line),
            [new None(), list_indent],
            () => {
              return lazy_guard(
                $util.is_empty_list(ctx.cache.sp_dot_paren, line),
                () => {
                  let $ = $util.has_list_marker(line, marker);
                  if ($) {
                    return [new Some(""), list_indent];
                  } else {
                    return [new None(), list_indent];
                  }
                },
                () => {
                  return lazy_guard(
                    $util.has_list_marker(line, marker),
                    () => {
                      return [
                        new Some($util.clear_marker(line, marker, list_indent)),
                        list_indent,
                      ];
                    },
                    () => { return [new None(), list_indent]; },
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

function is_list_item(ctx, line) {
  return guard(
    $util.match_hr(line),
    false,
    () => {
      let $ = $util.parse_bullet_item(line);
      if ($ instanceof Ok) {
        return true;
      } else {
        let $1 = $util.parse_ordinal_item(ctx.cache.sp_dot_paren, line);
        if ($1 instanceof Ok) {
          return true;
        } else {
          return false;
        }
      }
    },
  );
}

function item_ends_with_blank(lines) {
  let _block;
  let _pipe = lines;
  _block = $list.reverse(_pipe);
  let lines$1 = _block;
  if (lines$1 instanceof $Empty) {
    return false;
  } else {
    let $ = lines$1.tail;
    if ($ instanceof $Empty) {
      return false;
    } else {
      let head = lines$1.head;
      return head === "";
    }
  }
}

function block_contains_blank(block) {
  return isEqual(block, new Newline());
}

function item_contains_blank(blocks) {
  return ($list.count(
    blocks,
    (block) => {
      if (block instanceof Paragraph) {
        return true;
      } else {
        return false;
      }
    },
  ) > 1) || $list.any(blocks, block_contains_blank);
}

function set_nest_listitem(ctx, indent) {
  return new Context(
    ctx.cache,
    ctx.state,
    ctx.stack,
    ctx.doc,
    listPrepend(new NestItem(indent), ctx.nest),
  );
}

function set_nest_blockquote(ctx) {
  let $ = ctx.nest;
  if ($ instanceof $Empty) {
    return new Context(
      ctx.cache,
      ctx.state,
      ctx.stack,
      ctx.doc,
      listPrepend(new NestItem(0), ctx.nest),
    );
  } else {
    return ctx;
  }
}

function new_code_block(lang, lines) {
  return new Code(lang, $string.join($list.reverse(lines), "\n") + "\n");
}

function drop_empty(lines) {
  if (lines instanceof $Empty) {
    return lines;
  } else {
    let $ = lines.head;
    if ($ === "") {
      let lines$1 = lines.tail;
      return lines$1;
    } else {
      return lines;
    }
  }
}

function drop_empty_tail(lines) {
  let _pipe = lines;
  let _pipe$1 = $list.reverse(_pipe);
  let _pipe$2 = drop_empty(_pipe$1);
  return $list.reverse(_pipe$2);
}

function add_indented_code_block(ctx, lines) {
  let _block;
  let _pipe = lines;
  let _pipe$1 = drop_empty(_pipe);
  _block = drop_empty_tail(_pipe$1);
  let lines$1 = _block;
  return $context.update_blocks(
    ctx,
    listPrepend(new_code_block(new None(), lines$1), ctx.doc.blocks),
  );
}

function do_indented(loop$ctx, loop$indent, loop$lines) {
  while (true) {
    let ctx = loop$ctx;
    let indent = loop$indent;
    let lines = loop$lines;
    let to_drop = 4 + indent;
    let lines$1 = listPrepend($util.drop_indent(ctx.state.line, to_drop), lines);
    let ctx$1 = new Context(
      ctx.cache,
      $parser.advance_line(ctx.state),
      ctx.stack,
      ctx.doc,
      ctx.nest,
    );
    let $ = !$parser.at_eof(ctx$1.state) && ((ctx$1.state.indent >= to_drop) || $util.is_blank(
      ctx$1.state.pos,
    ));
    if ($) {
      loop$ctx = ctx$1;
      loop$indent = indent;
      loop$lines = lines$1;
    } else {
      return add_indented_code_block(ctx$1, lines$1);
    }
  }
}

function line_is_codeblock(line) {
  let indent = $util.find_indent(line);
  return guard(
    indent >= 4,
    true,
    () => {
      let line$1 = $util.drop_3_spaces(line);
      if (line$1.startsWith("`")) {
        let line$2 = line$1.slice(1);
        let $ = $util.take_quot_run(line$2, 1);
        let len;
        let line$3;
        len = $[0];
        line$3 = $[1];
        return guard(
          len < 3,
          false,
          () => {
            return guard(
              $string.contains(line$3, "`"),
              false,
              () => { return true; },
            );
          },
        );
      } else if (line$1.startsWith("~")) {
        let line$2 = line$1.slice(1);
        let $ = $util.take_tilde_run(line$2, 1);
        let len;
        len = $[0];
        return guard(len < 3, false, () => { return true; });
      } else {
        return false;
      }
    },
  );
}

function is_blockquote_line(line) {
  let line$1 = $util.drop_3_spaces(line);
  if (line$1.startsWith(">")) {
    return true;
  } else {
    return false;
  }
}

function setext_underline(ctx, line) {
  return guard(
    $regexp.check(ctx.cache.setext_h1, line),
    new SetextH1(),
    () => {
      return guard(
        $regexp.check(ctx.cache.setext_h2, line),
        new SetextH2(),
        () => { return new SetextNot(); },
      );
    },
  );
}

function do_take_lines(loop$ctx, loop$cond, loop$acc) {
  while (true) {
    let ctx = loop$ctx;
    let cond = loop$cond;
    let acc = loop$acc;
    let $ = $parser.at_eof(ctx.state);
    if ($) {
      return [ctx, acc];
    } else {
      let $1 = cond(ctx.state.pos);
      if ($1 instanceof Some) {
        let line = $1[0];
        loop$ctx = $context.advance_line(ctx);
        loop$cond = cond;
        loop$acc = listPrepend(line, acc);
      } else {
        return [ctx, acc];
      }
    }
  }
}

function take_lines(ctx, cond) {
  let $ = do_take_lines(ctx, cond, toList([]));
  let ctx$1;
  let lines;
  ctx$1 = $[0];
  lines = $[1];
  return [ctx$1, $list.reverse(lines)];
}

function try_parse_fenced_code(ctx, fence_ch, rest, cont) {
  let $ = $util.take_fence_run(rest, fence_ch);
  let fence_len;
  let rest$1;
  fence_len = $[0];
  rest$1 = $[1];
  return lazy_guard(
    fence_len < 3,
    cont,
    () => {
      return take_hspaces(
        rest$1,
        (rest) => {
          return lazy_guard(
            (fence_ch === "`") && $string.contains(rest, "`"),
            cont,
            () => {
              let _block;
              if (rest === "") {
                _block = new None();
              } else {
                _block = new Some(rest);
              }
              let lang = _block;
              let nspaces = $util.count_spaces(ctx.state.line, 0);
              let ctx$1 = $context.advance_line(ctx);
              let $1 = take_lines(
                ctx$1,
                (line) => {
                  let dropped = $util.drop_indent(line, nspaces);
                  let text = $util.drop_3_spaces(dropped);
                  let $2 = $util.take_fence_run(text, fence_ch);
                  let endlen_plus_1;
                  let text$1;
                  endlen_plus_1 = $2[0];
                  text$1 = $2[1];
                  return guard(
                    endlen_plus_1 <= fence_len,
                    new Some(dropped),
                    () => {
                      return guard(
                        !$util.is_blank(text$1),
                        new Some(dropped),
                        () => { return new None(); },
                      );
                    },
                  );
                },
              );
              let ctx$2;
              let lines;
              ctx$2 = $1[0];
              lines = $1[1];
              let _block$1;
              if (lines instanceof $Empty) {
                _block$1 = "";
              } else {
                _block$1 = $string.join(lines, "\n") + "\n";
              }
              let body = _block$1;
              return $context.advance_line_with_blocks(
                ctx$2,
                listPrepend(new Code(lang, body), ctx$2.doc.blocks),
              );
            },
          );
        },
      );
    },
  );
}

function do_take_lines_with_state(ctx, state, cond, acc) {
  return guard(
    $parser.at_eof(ctx.state),
    [ctx, acc],
    () => {
      let $ = cond(ctx.state.pos, state);
      let $1 = $[0];
      if ($1 instanceof Some) {
        let state$1 = $[1];
        let line = $1[0];
        let ctx$1 = new Context(
          ctx.cache,
          $parser.advance_line(ctx.state),
          ctx.stack,
          ctx.doc,
          ctx.nest,
        );
        return do_take_lines_with_state(
          ctx$1,
          state$1,
          cond,
          listPrepend(line, acc),
        );
      } else {
        return [ctx, acc];
      }
    },
  );
}

function take_lines_with_state(ctx, state, cond) {
  let $ = do_take_lines_with_state(ctx, state, cond, toList([]));
  let ctx$1;
  let lines;
  ctx$1 = $[0];
  lines = $[1];
  return [ctx$1, $list.reverse(lines)];
}

function raw_line_minus_nest(ctx) {
  let $ = ctx.nest;
  if ($ instanceof $Empty) {
    return ctx.state.line;
  } else {
    let indent = $.head.indent;
    return $util.drop_indent(ctx.state.line, indent);
  }
}

function do_take_lines_until_inclusive(ctx, strict, end_cond, acc) {
  return lazy_guard(
    $parser.at_eof(ctx.state),
    () => {
      return [
        ctx,
        (() => {
          if (strict) {
            return toList([]);
          } else {
            return acc;
          }
        })(),
      ];
    },
    () => {
      let line = raw_line_minus_nest(ctx);
      let next = new Context(
        ctx.cache,
        $parser.advance_line(ctx.state),
        ctx.stack,
        ctx.doc,
        ctx.nest,
      );
      let $ = end_cond(ctx.state);
      if ($) {
        return [next, listPrepend(line, acc)];
      } else {
        return do_take_lines_until_inclusive(
          next,
          strict,
          end_cond,
          listPrepend(line, acc),
        );
      }
    },
  );
}

function take_lines_until_inclusive(ctx, strict, end_cond) {
  let $ = do_take_lines_until_inclusive(ctx, strict, end_cond, toList([]));
  let ctx$1;
  let lines;
  ctx$1 = $[0];
  lines = $[1];
  return [ctx$1, $list.reverse(lines)];
}

function html_block_condition(ctx, strict, start, end, cont) {
  return lazy_guard(
    !start(ctx.state),
    () => { return cont(); },
    () => {
      let $ = take_lines_until_inclusive(ctx, strict, end);
      let ctx$1;
      let lines;
      ctx$1 = $[0];
      lines = $[1];
      if (lines instanceof $Empty) {
        return cont();
      } else {
        let html = $string.join(lines, "\n") + "\n";
        return $context.update_blocks(
          ctx$1,
          listPrepend(new HtmlBlock(html), ctx$1.doc.blocks),
        );
      }
    },
  );
}

function try_parse_html(ctx, cont) {
  return html_block_condition(
    ctx,
    true,
    (state) => { return $string.starts_with(state.pos, "<!--"); },
    (state) => { return $string.contains(state.pos, "-->"); },
    () => {
      return html_block_condition(
        ctx,
        true,
        (state) => { return $string.starts_with(state.pos, "<!--"); },
        (state) => { return $string.contains(state.pos, "-->"); },
        () => {
          return html_block_condition(
            ctx,
            true,
            (state) => { return $string.starts_with(state.pos, "<?"); },
            (state) => { return $string.contains(state.pos, "?>"); },
            () => {
              return html_block_condition(
                ctx,
                true,
                (state) => {
                  return $string.starts_with(state.pos, "<![CDATA[");
                },
                (state) => { return $string.contains(state.pos, "]]>"); },
                () => {
                  return html_block_condition(
                    ctx,
                    true,
                    (state) => {
                      return $regexp.check(ctx.cache.html_3_start, state.pos);
                    },
                    (state) => { return $string.contains(state.pos, ">"); },
                    () => {
                      return html_block_condition(
                        ctx,
                        false,
                        (state) => {
                          let ok = $regexp.check(
                            ctx.cache.html_1_start,
                            state.pos,
                          );
                          return ok;
                        },
                        (state) => {
                          return lazy_guard(
                            $parser.at_eof(state),
                            () => { return true; },
                            () => {
                              let ok = $regexp.check(
                                ctx.cache.html_1_end,
                                state.pos,
                              );
                              return ok;
                            },
                          );
                        },
                        () => {
                          return html_block_condition(
                            ctx,
                            true,
                            (state) => {
                              return guard(
                                $regexp.check(ctx.cache.html_2_start, state.pos),
                                true,
                                () => {
                                  return guard(
                                    state.pos === "<!-->",
                                    true,
                                    () => {
                                      return guard(
                                        state.pos === "<!--->",
                                        true,
                                        () => {
                                          return guard(
                                            $string.starts_with(
                                              state.pos,
                                              "<!--",
                                            ) && $string.ends_with(
                                              state.pos,
                                              "-->",
                                            ),
                                            true,
                                            () => {
                                              return ctx.cache.is_a_html_tag(
                                                state.pos,
                                                true,
                                                true,
                                              );
                                            },
                                          );
                                        },
                                      );
                                    },
                                  );
                                },
                              );
                            },
                            $parser.next_line_is_blank,
                            () => { return cont(); },
                          );
                        },
                      );
                    },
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

function next_line_if_blank(ctx, in$) {
  let $ = $util.is_blank(in$);
  if ($) {
    let ctx$1 = $context.advance_line(ctx);
    return [ctx$1, ctx$1.state.pos];
  } else {
    return [ctx, in$];
  }
}

function starts_title(in$) {
  return ($string.starts_with(in$, "\"") || $string.starts_with(in$, "'")) || $string.starts_with(
    in$,
    "(",
  );
}

function set_link(doc, label, dest, title) {
  let _block;
  let _pipe = label;
  _block = $util.casefold(_pipe);
  let label$1 = _block;
  let new_links = $dict.upsert(
    doc.links,
    label$1,
    (current) => {
      if (current instanceof Some) {
        let v = current[0];
        return v;
      } else {
        return new LinkData(dest, title);
      }
    },
  );
  return new Document(doc.blocks, new_links, doc.footnotes);
}

function with_doc(ctx, doc) {
  return new Context(ctx.cache, ctx.state, ctx.stack, doc, ctx.nest);
}

function do_try_parse_link(ctx) {
  let state = ctx.state;
  return $parser.next_nonspace(
    state,
    (state) => {
      return $parser.merge_until_unescaped_end_bracket(
        state,
        ctx.cache.sp_lbrbescn,
        (state) => {
          let $ = $util.gobble_link_label(ctx.cache.sp_link_label, state.pos);
          let label;
          let pos;
          label = $[0];
          pos = $[1];
          return guard(
            label === "",
            new Error(undefined),
            () => {
              let state$1 = $parser.update_pos(state, pos);
              return $parser.next_nonspace(
                state$1,
                (state) => {
                  return $parser.try_drop(
                    state,
                    "]",
                    (state) => {
                      return $parser.try_pop(
                        state,
                        ":",
                        () => { return new Error(undefined); },
                        (state) => {
                          return $parser.next_line_if_blank(
                            state,
                            (state) => {
                              let ctx$1 = new Context(
                                ctx.cache,
                                state,
                                ctx.stack,
                                ctx.doc,
                                ctx.nest,
                              );
                              let in$ = state.pos;
                              return $util.parse_link_dest(
                                in$,
                                ctx$1.cache.sp_link_dest,
                                ctx$1.cache.sp_link_dest_tag,
                                (dest, in$) => {
                                  let in$1 = $util.gobble_hspace(in$);
                                  let state$1 = $parser.update_pos(state, in$1);
                                  let with_title = (ctx, in$) => {
                                    return $util.parse_link_title(
                                      in$,
                                      ctx.cache.sp_link_title,
                                      (title, in$) => {
                                        let $1 = $util.is_blankn(in$);
                                        if ($1) {
                                          let doc = set_link(
                                            ctx.doc,
                                            label,
                                            dest,
                                            title,
                                          );
                                          let ctx$1 = new Context(
                                            ctx.cache,
                                            $parser.new_state(
                                              in$,
                                              ctx.cache.sp_line,
                                            ),
                                            ctx.stack,
                                            doc,
                                            ctx.nest,
                                          );
                                          return new Ok(ctx$1);
                                        } else {
                                          return new Error(undefined);
                                        }
                                      },
                                    );
                                  };
                                  return lazy_guard(
                                    starts_title(in$1),
                                    () => {
                                      let $1 = with_title(
                                        ctx$1,
                                        (in$1 + "\n") + state$1.rest,
                                      );
                                      if ($1 instanceof Ok) {
                                        return $1;
                                      } else {
                                        return new Error(undefined);
                                      }
                                    },
                                    () => {
                                      let $1 = next_line_if_blank(ctx$1, in$1);
                                      let ctx$2;
                                      let in$2;
                                      ctx$2 = $1[0];
                                      in$2 = $1[1];
                                      let state$2 = ctx$2.state;
                                      let in$3 = $util.gobble_hspace(in$2);
                                      let $2 = starts_title(in$3);
                                      if ($2) {
                                        let $3 = with_title(
                                          ctx$2,
                                          (in$3 + "\n") + state$2.rest,
                                        );
                                        if ($3 instanceof Ok) {
                                          return $3;
                                        } else {
                                          return new Ok(
                                            with_doc(
                                              ctx$2,
                                              set_link(
                                                ctx$2.doc,
                                                label,
                                                dest,
                                                new None(),
                                              ),
                                            ),
                                          );
                                        }
                                      } else {
                                        return new Ok(
                                          with_doc(
                                            ctx$2,
                                            set_link(
                                              ctx$2.doc,
                                              label,
                                              dest,
                                              new None(),
                                            ),
                                          ),
                                        );
                                      }
                                    },
                                  );
                                },
                              );
                            },
                          );
                        },
                      );
                    },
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

function try_parse_link(ctx, cont) {
  return $result.lazy_unwrap(do_try_parse_link(ctx), cont);
}

function try_parse_footnote(_, cont) {
  return cont();
}

function nest_indent(ctx) {
  let $ = ctx.nest;
  if ($ instanceof $Empty) {
    return 0;
  } else {
    let indent = $.head.indent;
    return indent;
  }
}

function list_item_line(ctx, line, indent, lazy) {
  let line_indent = $util.find_indent(line);
  let nest = nest_indent(ctx);
  return lazy_guard(
    $util.is_blank(line),
    () => { return new Some(""); },
    () => {
      return lazy_guard(
        !lazy && (line_indent < (nest + indent)),
        () => { return new None(); },
        () => {
          return lazy_guard(
            (line_indent < indent) && $util.is_empty_list(
              ctx.cache.sp_dot_paren,
              line,
            ),
            () => { return new None(); },
            () => {
              return lazy_guard(
                (line_indent <= nest) && is_list_item(ctx, line),
                () => { return new None(); },
                () => {
                  return guard(
                    lazy && ctx.cache.is_paragraph_continuation_text(line),
                    new Some(line),
                    () => {
                      return lazy_guard(
                        (lazy && (ctx.state.indent > 0)) && (!isEqual(
                          setext_underline(ctx, line),
                          new SetextNot()
                        )),
                        () => { return new Some(line); },
                        () => {
                          let $ = line_indent >= indent;
                          if ($) {
                            return new Some(line);
                          } else {
                            return new None();
                          }
                        },
                      );
                    },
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

function try_parse_indented_code(ctx, cont) {
  let nest_indent$1 = nest_indent(ctx);
  return lazy_guard(
    (ctx.state.indent - nest_indent$1) < 4,
    cont,
    () => { return do_indented(ctx, nest_indent$1, toList([])); },
  );
}

function take_first_paragraph_line(ctx, cont, when_ok) {
  let line = ctx.state.pos;
  let $ = $util.is_blank(line);
  if ($) {
    return cont();
  } else {
    return when_ok($context.advance_line(ctx), line);
  }
}

function try_parse_paragraph(ctx, cont) {
  return take_first_paragraph_line(
    ctx,
    cont,
    (ctx, line) => {
      let nest = nest_indent(ctx);
      let $ = take_lines(
        ctx,
        (line) => {
          let undented = $util.drop_indent(line, nest);
          let line_indent = $util.find_indent(line);
          let $1 = !(is_blockquote_line(undented) || ((!isEqual(
            setext_underline(ctx, undented),
            new SetextNot()
          )) && ((isEqual(ctx.nest, toList([]))) || (ctx.state.indent > 0)))) && (($util.is_empty_list(
            ctx.cache.sp_dot_paren,
            line,
          ) || ((nest > line_indent) && (line_indent > 3))) || ctx.cache.is_paragraph_continuation_text(
            undented,
          ));
          if ($1) {
            return new Some(undented);
          } else {
            return new None();
          }
        },
      );
      let ctx$1;
      let lines;
      ctx$1 = $[0];
      lines = $[1];
      let lines$1 = listPrepend(line, lines);
      return lazy_guard(
        isEqual(lines$1, toList([])),
        cont,
        () => {
          let body = new UnparsedInline($string.join(lines$1, "\n"));
          return lazy_guard(
            (!isEqual(ctx$1.nest, toList([]))) && (ctx$1.state.indent === 0),
            () => {
              return $context.update_blocks(
                ctx$1,
                listPrepend(new Paragraph(toList([body])), ctx$1.doc.blocks),
              );
            },
            () => {
              let $1 = setext_underline(ctx$1, ctx$1.state.pos);
              if ($1 instanceof SetextH1) {
                return $context.advance_line_with_blocks(
                  ctx$1,
                  listPrepend(new Heading(1, toList([body])), ctx$1.doc.blocks),
                );
              } else if ($1 instanceof SetextH2) {
                return $context.advance_line_with_blocks(
                  ctx$1,
                  listPrepend(new Heading(2, toList([body])), ctx$1.doc.blocks),
                );
              } else {
                return $context.update_blocks(
                  ctx$1,
                  listPrepend(new Paragraph(toList([body])), ctx$1.doc.blocks),
                );
              }
            },
          );
        },
      );
    },
  );
}

function block_fallback(ctx) {
  return try_parse_paragraph(
    ctx,
    () => {
      return try_parse_blank(
        ctx,
        () => {
          throw makeError(
            "panic",
            FILEPATH,
            "mork/internal/blocks",
            59,
            "block_fallback",
            ("try_parse_block could not parse: " + $string.inspect(ctx)),
            {}
          )
        },
      );
    },
  );
}

function collect_list_item(ctx, marker, require_indent) {
  let $ = list_item_line_start(ctx, marker, require_indent);
  let item;
  let indent;
  item = $[0];
  indent = $[1];
  let empty = isEqual(item, new Some(""));
  if (item instanceof Some) {
    let first_line = item[0];
    let ctx$1 = $context.advance_line(ctx);
    let _block;
    if (empty) {
      _block = take_lines(
        ctx$1,
        (line) => {
          let $2 = list_item_line(ctx$1, line, indent, false);
          if ($2 instanceof Some) {
            let $3 = $2[0];
            if ($3 === "") {
              return new None();
            } else {
              return $2;
            }
          } else {
            return $2;
          }
        },
      );
    } else {
      _block = take_lines_with_state(
        ctx$1,
        true,
        (line, lazy) => {
          let $2 = list_item_line(ctx$1, line, indent, lazy);
          if ($2 instanceof Some) {
            let $3 = $2[0];
            if ($3 === "") {
              return $util.check(
                empty,
                [new None(), lazy],
                [new Some(""), false],
              );
            } else {
              let text = $3;
              return [new Some(text), lazy];
            }
          } else {
            return [new None(), lazy];
          }
        },
      );
    }
    let $1 = _block;
    let ctx$2;
    let lines;
    ctx$2 = $1[0];
    lines = $1[1];
    let _block$1;
    let $3 = empty && $util.is_blank(ctx$2.state.pos);
    if ($3) {
      _block$1 = [$context.advance_line(ctx$2), true];
    } else {
      _block$1 = [ctx$2, false];
    }
    let $2 = _block$1;
    let ctx$3;
    let ends_with_blank;
    ctx$3 = $2[0];
    ends_with_blank = $2[1];
    let _block$2;
    if (first_line === "") {
      _block$2 = lines;
    } else {
      _block$2 = listPrepend(first_line, lines);
    }
    let lines$1 = _block$2;
    let inner_text = $string.join(lines$1, "\n") + "\n";
    let _block$3;
    let _pipe = $context.with_state_reset_blocks(ctx$3, inner_text);
    let _pipe$1 = set_nest_listitem(_pipe, indent);
    _block$3 = parse_blocks(_pipe$1);
    let inner_ctx = _block$3;
    let ends_with_blank$1 = ends_with_blank || item_ends_with_blank(lines$1);
    let blocks = inner_ctx.doc.blocks;
    return [
      $context.merge(ctx$3, inner_ctx, ctx$3.doc.blocks),
      indent,
      new Some(
        new ListItem(blocks, ends_with_blank$1, item_contains_blank(blocks)),
      ),
    ];
  } else {
    return [ctx, indent, new None()];
  }
}

/**
 * Continues reading from the current state
 * and adds blocks to the head of the document
 * Invoking this multiple times will have strange
 * results.
 */
export function parse_blocks(ctx) {
  let ctx$1 = do_parse_blocks(ctx);
  return $context.update_blocks(
    ctx$1,
    (() => {
      let _pipe = ctx$1.doc.blocks;
      return $list.reverse(_pipe);
    })(),
  );
}

export function do_parse_blocks(loop$ctx) {
  while (true) {
    let ctx = loop$ctx;
    let $ = (() => {
      let _pipe = ctx.state;
      return $parser.at_eof(_pipe);
    })();
    if ($) {
      return ctx;
    } else {
      let $1 = ctx.nest;
      if ($1 instanceof $Empty) {
        let _pipe = ctx;
        let _pipe$1 = try_parse_block(_pipe);
        loop$ctx = _pipe$1;
      } else {
        let indent = $1.head.indent;
        let $2 = $util.is_blank(ctx.state.pos);
        if ($2) {
          let _pipe = $context.advance_pos(ctx, "");
          let _pipe$1 = try_parse_block(_pipe);
          loop$ctx = _pipe$1;
        } else {
          let got_indent = $util.find_indent(ctx.state.pos);
          if (got_indent < indent) {
            return ctx;
          } else {
            let _pipe = $context.advance_pos(
              ctx,
              $util.drop_indent(ctx.state.pos, indent),
            );
            let _pipe$1 = try_parse_block(_pipe);
            loop$ctx = _pipe$1;
          }
        }
      }
    }
  }
}

function try_parse_block(ctx) {
  let $ = ctx.state.pos;
  if ($.startsWith("    ")) {
    return try_parse_indented_code(ctx, () => { return block_fallback(ctx); });
  } else if ($.startsWith("   ")) {
    let rest = $.slice(3);
    if (rest.startsWith("#")) {
      let tail = rest.slice(1);
      return try_parse_atx_heading(
        ctx,
        tail,
        () => { return block_fallback(ctx); },
      );
    } else if (rest.startsWith("`")) {
      let fence = "`";
      let tail = rest.slice(1);
      return try_parse_fenced_code(
        ctx,
        fence,
        tail,
        () => { return block_fallback(ctx); },
      );
    } else if (rest.startsWith("~")) {
      let fence = "~";
      let tail = rest.slice(1);
      return try_parse_fenced_code(
        ctx,
        fence,
        tail,
        () => { return block_fallback(ctx); },
      );
    } else if (rest.startsWith(">")) {
      return try_parse_blockquote(ctx);
    } else if (rest.startsWith("<")) {
      return try_parse_html(
        $context.advance_pos(ctx, rest),
        () => { return block_fallback(ctx); },
      );
    } else if (rest.startsWith("[")) {
      let post_bracket = rest.slice(1);
      let link_ctx = $context.advance_pos(ctx, post_bracket);
      return try_parse_link(
        link_ctx,
        () => {
          return try_parse_footnote(
            link_ctx,
            () => { return block_fallback(ctx); },
          );
        },
      );
    } else if (rest.startsWith("*")) {
      return try_parse_thematic_break(
        ctx,
        () => {
          return try_parse_bullet_list(
            ctx,
            () => { return block_fallback(ctx); },
          );
        },
      );
    } else if (rest.startsWith("-")) {
      return try_parse_thematic_break(
        ctx,
        () => {
          return try_parse_bullet_list(
            ctx,
            () => { return block_fallback(ctx); },
          );
        },
      );
    } else if (rest.startsWith("_")) {
      return try_parse_thematic_break(
        ctx,
        () => { return block_fallback(ctx); },
      );
    } else if (rest.startsWith("+")) {
      return try_parse_bullet_list(ctx, () => { return block_fallback(ctx); });
    } else if (rest.startsWith("\t")) {
      return try_parse_indented_code(ctx, () => { return block_fallback(ctx); });
    } else if (rest.startsWith("0")) {
      return try_parse_ordered_list(ctx, () => { return block_fallback(ctx); });
    } else if (rest.startsWith("1")) {
      return try_parse_ordered_list(ctx, () => { return block_fallback(ctx); });
    } else if (rest.startsWith("2")) {
      return try_parse_ordered_list(ctx, () => { return block_fallback(ctx); });
    } else if (rest.startsWith("3")) {
      return try_parse_ordered_list(ctx, () => { return block_fallback(ctx); });
    } else if (rest.startsWith("4")) {
      return try_parse_ordered_list(ctx, () => { return block_fallback(ctx); });
    } else if (rest.startsWith("5")) {
      return try_parse_ordered_list(ctx, () => { return block_fallback(ctx); });
    } else if (rest.startsWith("6")) {
      return try_parse_ordered_list(ctx, () => { return block_fallback(ctx); });
    } else if (rest.startsWith("7")) {
      return try_parse_ordered_list(ctx, () => { return block_fallback(ctx); });
    } else if (rest.startsWith("8")) {
      return try_parse_ordered_list(ctx, () => { return block_fallback(ctx); });
    } else if (rest.startsWith("9")) {
      return try_parse_ordered_list(ctx, () => { return block_fallback(ctx); });
    } else {
      return block_fallback(ctx);
    }
  } else if ($.startsWith("  ")) {
    let rest = $.slice(2);
    if (rest.startsWith("#")) {
      let tail = rest.slice(1);
      return try_parse_atx_heading(
        ctx,
        tail,
        () => { return block_fallback(ctx); },
      );
    } else if (rest.startsWith("`")) {
      let fence = "`";
      let tail = rest.slice(1);
      return try_parse_fenced_code(
        ctx,
        fence,
        tail,
        () => { return block_fallback(ctx); },
      );
    } else if (rest.startsWith("~")) {
      let fence = "~";
      let tail = rest.slice(1);
      return try_parse_fenced_code(
        ctx,
        fence,
        tail,
        () => { return block_fallback(ctx); },
      );
    } else if (rest.startsWith(">")) {
      return try_parse_blockquote(ctx);
    } else if (rest.startsWith("<")) {
      return try_parse_html(
        $context.advance_pos(ctx, rest),
        () => { return block_fallback(ctx); },
      );
    } else if (rest.startsWith("[")) {
      let post_bracket = rest.slice(1);
      let link_ctx = $context.advance_pos(ctx, post_bracket);
      return try_parse_link(
        link_ctx,
        () => {
          return try_parse_footnote(
            link_ctx,
            () => { return block_fallback(ctx); },
          );
        },
      );
    } else if (rest.startsWith("*")) {
      return try_parse_thematic_break(
        ctx,
        () => {
          return try_parse_bullet_list(
            ctx,
            () => { return block_fallback(ctx); },
          );
        },
      );
    } else if (rest.startsWith("-")) {
      return try_parse_thematic_break(
        ctx,
        () => {
          return try_parse_bullet_list(
            ctx,
            () => { return block_fallback(ctx); },
          );
        },
      );
    } else if (rest.startsWith("_")) {
      return try_parse_thematic_break(
        ctx,
        () => { return block_fallback(ctx); },
      );
    } else if (rest.startsWith("+")) {
      return try_parse_bullet_list(ctx, () => { return block_fallback(ctx); });
    } else if (rest.startsWith("\t")) {
      return try_parse_indented_code(ctx, () => { return block_fallback(ctx); });
    } else if (rest.startsWith("0")) {
      return try_parse_ordered_list(ctx, () => { return block_fallback(ctx); });
    } else if (rest.startsWith("1")) {
      return try_parse_ordered_list(ctx, () => { return block_fallback(ctx); });
    } else if (rest.startsWith("2")) {
      return try_parse_ordered_list(ctx, () => { return block_fallback(ctx); });
    } else if (rest.startsWith("3")) {
      return try_parse_ordered_list(ctx, () => { return block_fallback(ctx); });
    } else if (rest.startsWith("4")) {
      return try_parse_ordered_list(ctx, () => { return block_fallback(ctx); });
    } else if (rest.startsWith("5")) {
      return try_parse_ordered_list(ctx, () => { return block_fallback(ctx); });
    } else if (rest.startsWith("6")) {
      return try_parse_ordered_list(ctx, () => { return block_fallback(ctx); });
    } else if (rest.startsWith("7")) {
      return try_parse_ordered_list(ctx, () => { return block_fallback(ctx); });
    } else if (rest.startsWith("8")) {
      return try_parse_ordered_list(ctx, () => { return block_fallback(ctx); });
    } else if (rest.startsWith("9")) {
      return try_parse_ordered_list(ctx, () => { return block_fallback(ctx); });
    } else {
      return block_fallback(ctx);
    }
  } else if ($.startsWith(" ")) {
    let rest = $.slice(1);
    if (rest.startsWith("#")) {
      let tail = rest.slice(1);
      return try_parse_atx_heading(
        ctx,
        tail,
        () => { return block_fallback(ctx); },
      );
    } else if (rest.startsWith("`")) {
      let fence = "`";
      let tail = rest.slice(1);
      return try_parse_fenced_code(
        ctx,
        fence,
        tail,
        () => { return block_fallback(ctx); },
      );
    } else if (rest.startsWith("~")) {
      let fence = "~";
      let tail = rest.slice(1);
      return try_parse_fenced_code(
        ctx,
        fence,
        tail,
        () => { return block_fallback(ctx); },
      );
    } else if (rest.startsWith(">")) {
      return try_parse_blockquote(ctx);
    } else if (rest.startsWith("<")) {
      return try_parse_html(
        $context.advance_pos(ctx, rest),
        () => { return block_fallback(ctx); },
      );
    } else if (rest.startsWith("[")) {
      let post_bracket = rest.slice(1);
      let link_ctx = $context.advance_pos(ctx, post_bracket);
      return try_parse_link(
        link_ctx,
        () => {
          return try_parse_footnote(
            link_ctx,
            () => { return block_fallback(ctx); },
          );
        },
      );
    } else if (rest.startsWith("*")) {
      return try_parse_thematic_break(
        ctx,
        () => {
          return try_parse_bullet_list(
            ctx,
            () => { return block_fallback(ctx); },
          );
        },
      );
    } else if (rest.startsWith("-")) {
      return try_parse_thematic_break(
        ctx,
        () => {
          return try_parse_bullet_list(
            ctx,
            () => { return block_fallback(ctx); },
          );
        },
      );
    } else if (rest.startsWith("_")) {
      return try_parse_thematic_break(
        ctx,
        () => { return block_fallback(ctx); },
      );
    } else if (rest.startsWith("+")) {
      return try_parse_bullet_list(ctx, () => { return block_fallback(ctx); });
    } else if (rest.startsWith("\t")) {
      return try_parse_indented_code(ctx, () => { return block_fallback(ctx); });
    } else if (rest.startsWith("0")) {
      return try_parse_ordered_list(ctx, () => { return block_fallback(ctx); });
    } else if (rest.startsWith("1")) {
      return try_parse_ordered_list(ctx, () => { return block_fallback(ctx); });
    } else if (rest.startsWith("2")) {
      return try_parse_ordered_list(ctx, () => { return block_fallback(ctx); });
    } else if (rest.startsWith("3")) {
      return try_parse_ordered_list(ctx, () => { return block_fallback(ctx); });
    } else if (rest.startsWith("4")) {
      return try_parse_ordered_list(ctx, () => { return block_fallback(ctx); });
    } else if (rest.startsWith("5")) {
      return try_parse_ordered_list(ctx, () => { return block_fallback(ctx); });
    } else if (rest.startsWith("6")) {
      return try_parse_ordered_list(ctx, () => { return block_fallback(ctx); });
    } else if (rest.startsWith("7")) {
      return try_parse_ordered_list(ctx, () => { return block_fallback(ctx); });
    } else if (rest.startsWith("8")) {
      return try_parse_ordered_list(ctx, () => { return block_fallback(ctx); });
    } else if (rest.startsWith("9")) {
      return try_parse_ordered_list(ctx, () => { return block_fallback(ctx); });
    } else {
      return block_fallback(ctx);
    }
  } else {
    let rest = $;
    if (rest.startsWith("#")) {
      let tail = rest.slice(1);
      return try_parse_atx_heading(
        ctx,
        tail,
        () => { return block_fallback(ctx); },
      );
    } else if (rest.startsWith("`")) {
      let fence = "`";
      let tail = rest.slice(1);
      return try_parse_fenced_code(
        ctx,
        fence,
        tail,
        () => { return block_fallback(ctx); },
      );
    } else if (rest.startsWith("~")) {
      let fence = "~";
      let tail = rest.slice(1);
      return try_parse_fenced_code(
        ctx,
        fence,
        tail,
        () => { return block_fallback(ctx); },
      );
    } else if (rest.startsWith(">")) {
      return try_parse_blockquote(ctx);
    } else if (rest.startsWith("<")) {
      return try_parse_html(
        $context.advance_pos(ctx, rest),
        () => { return block_fallback(ctx); },
      );
    } else if (rest.startsWith("[")) {
      let post_bracket = rest.slice(1);
      let link_ctx = $context.advance_pos(ctx, post_bracket);
      return try_parse_link(
        link_ctx,
        () => {
          return try_parse_footnote(
            link_ctx,
            () => { return block_fallback(ctx); },
          );
        },
      );
    } else if (rest.startsWith("*")) {
      return try_parse_thematic_break(
        ctx,
        () => {
          return try_parse_bullet_list(
            ctx,
            () => { return block_fallback(ctx); },
          );
        },
      );
    } else if (rest.startsWith("-")) {
      return try_parse_thematic_break(
        ctx,
        () => {
          return try_parse_bullet_list(
            ctx,
            () => { return block_fallback(ctx); },
          );
        },
      );
    } else if (rest.startsWith("_")) {
      return try_parse_thematic_break(
        ctx,
        () => { return block_fallback(ctx); },
      );
    } else if (rest.startsWith("+")) {
      return try_parse_bullet_list(ctx, () => { return block_fallback(ctx); });
    } else if (rest.startsWith("\t")) {
      return try_parse_indented_code(ctx, () => { return block_fallback(ctx); });
    } else if (rest.startsWith("0")) {
      return try_parse_ordered_list(ctx, () => { return block_fallback(ctx); });
    } else if (rest.startsWith("1")) {
      return try_parse_ordered_list(ctx, () => { return block_fallback(ctx); });
    } else if (rest.startsWith("2")) {
      return try_parse_ordered_list(ctx, () => { return block_fallback(ctx); });
    } else if (rest.startsWith("3")) {
      return try_parse_ordered_list(ctx, () => { return block_fallback(ctx); });
    } else if (rest.startsWith("4")) {
      return try_parse_ordered_list(ctx, () => { return block_fallback(ctx); });
    } else if (rest.startsWith("5")) {
      return try_parse_ordered_list(ctx, () => { return block_fallback(ctx); });
    } else if (rest.startsWith("6")) {
      return try_parse_ordered_list(ctx, () => { return block_fallback(ctx); });
    } else if (rest.startsWith("7")) {
      return try_parse_ordered_list(ctx, () => { return block_fallback(ctx); });
    } else if (rest.startsWith("8")) {
      return try_parse_ordered_list(ctx, () => { return block_fallback(ctx); });
    } else if (rest.startsWith("9")) {
      return try_parse_ordered_list(ctx, () => { return block_fallback(ctx); });
    } else {
      return block_fallback(ctx);
    }
  }
}

function try_parse_bullet_list(ctx, cont) {
  return try_or(
    $util.parse_bullet_item(ctx.state.pos),
    cont,
    (_use0) => {
      let marker;
      let indent;
      marker = _use0[0];
      indent = _use0[1];
      let $ = collect_list_items(ctx, marker, indent);
      let ctx$1;
      let items;
      ctx$1 = $[0];
      items = $[1];
      let pack = calculate_list_pack(items);
      return $context.update_blocks(
        ctx$1,
        listPrepend(new BulletList(pack, items), ctx$1.doc.blocks),
      );
    },
  );
}

function collect_list_items(ctx, marker, indent) {
  let $ = do_collect_list_items(ctx, marker, indent, toList([]));
  let ctx$1;
  let items;
  ctx$1 = $[0];
  items = $[1];
  return [
    ctx$1,
    (() => {
      let _pipe = items;
      return $list.reverse(_pipe);
    })(),
  ];
}

function do_collect_list_items(loop$ctx, loop$marker, loop$indent, loop$items) {
  while (true) {
    let ctx = loop$ctx;
    let marker = loop$marker;
    let indent = loop$indent;
    let items = loop$items;
    let $ = collect_list_item(ctx, marker, indent);
    let ctx$1;
    let new_indent;
    let item;
    ctx$1 = $[0];
    new_indent = $[1];
    item = $[2];
    if (item instanceof Some) {
      let item$1 = item[0];
      loop$ctx = ctx$1;
      loop$marker = marker;
      loop$indent = new_indent;
      loop$items = listPrepend(item$1, items);
    } else {
      return [ctx$1, items];
    }
  }
}

function try_parse_ordered_list(ctx, cont) {
  return try_or(
    $util.parse_ordinal_item(ctx.cache.sp_dot_paren, ctx.state.pos),
    cont,
    (_use0) => {
      let marker;
      let indent;
      let ordinal;
      marker = _use0[0];
      indent = _use0[1];
      ordinal = _use0[2];
      let ordinal$1 = $util.check(ordinal !== 1, new Some(ordinal), new None());
      let $ = collect_list_items(ctx, marker, indent);
      let ctx$1;
      let items;
      ctx$1 = $[0];
      items = $[1];
      let pack = calculate_list_pack(items);
      return $context.update_blocks(
        ctx$1,
        listPrepend(new OrderedList(pack, items, ordinal$1), ctx$1.doc.blocks),
      );
    },
  );
}

function try_parse_blockquote(ctx) {
  let $ = take_lines_with_state(
    ctx,
    "",
    (line, state) => {
      return guard(
        is_blockquote_line(line),
        [new Some(line), line],
        () => {
          let prev = $util.drop_all_blockquote_markers(state);
          return guard(
            line_is_codeblock(prev),
            [new None(), line],
            () => {
              return guard(
                $util.is_blank(prev),
                [new None(), line],
                () => {
                  return guard(
                    ctx.cache.is_paragraph_continuation_text(line),
                    [new Some(line), line],
                    () => { return [new None(), line]; },
                  );
                },
              );
            },
          );
        },
      );
    },
  );
  let ctx$1;
  let lines;
  ctx$1 = $[0];
  lines = $[1];
  let inner_text = $string.join(
    $list.map(lines, $util.drop_blockquote_marker),
    "\n",
  ) + "\n";
  let _block;
  let _pipe = $context.with_state_reset_blocks(ctx$1, inner_text);
  let _pipe$1 = set_nest_blockquote(_pipe);
  _block = parse_blocks(_pipe$1);
  let inner_ctx = _block;
  return $context.merge(
    ctx$1,
    inner_ctx,
    listPrepend(new BlockQuote(inner_ctx.doc.blocks), ctx$1.doc.blocks),
  );
}
