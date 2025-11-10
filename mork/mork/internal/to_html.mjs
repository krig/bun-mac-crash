import * as $regexp from "../../../gleam_regexp/gleam/regexp.mjs";
import * as $bool from "../../../gleam_stdlib/gleam/bool.mjs";
import { guard, lazy_guard } from "../../../gleam_stdlib/gleam/bool.mjs";
import * as $dict from "../../../gleam_stdlib/gleam/dict.mjs";
import * as $int from "../../../gleam_stdlib/gleam/int.mjs";
import * as $list from "../../../gleam_stdlib/gleam/list.mjs";
import * as $option from "../../../gleam_stdlib/gleam/option.mjs";
import { None, Some } from "../../../gleam_stdlib/gleam/option.mjs";
import * as $result from "../../../gleam_stdlib/gleam/result.mjs";
import * as $string from "../../../gleam_stdlib/gleam/string.mjs";
import * as $uri from "../../../gleam_stdlib/gleam/uri.mjs";
import * as $splitter from "../../../splitter/splitter.mjs";
import {
  Ok,
  toList,
  Empty as $Empty,
  prepend as listPrepend,
  CustomType as $CustomType,
  makeError,
  isEqual,
} from "../../gleam.mjs";
import * as $document from "../../mork/document.mjs";
import {
  Absolute,
  Anchor,
  Autolink,
  BlockQuote,
  BulletList,
  Code,
  CodeSpan,
  Delim,
  EmailAutolink,
  Emphasis,
  Empty,
  Footnote,
  FullImage,
  FullLink,
  HardBreak,
  Heading,
  HtmlBlock,
  InlineFootnote,
  InlineHtml,
  LinkData,
  Loose,
  Newline,
  OrderedList,
  Paragraph,
  RawHtml,
  RefImage,
  RefLink,
  Relative,
  SoftBreak,
  Strong,
  Text,
  ThematicBreak,
  Tight,
  UnparsedInline,
} from "../../mork/document.mjs";
import * as $escapes from "../../mork/internal/escapes.mjs";

const FILEPATH = "src/mork/internal/to_html.gleam";

class Pair extends $CustomType {
  constructor(key, value) {
    super();
    this.key = key;
    this.value = value;
  }
}

class Key extends $CustomType {
  constructor(key) {
    super();
    this.key = key;
  }
}

class Cache extends $CustomType {
  constructor(trim_start, trim_end, hspaces, scheme, query, amp, semi, html, codeblock, esc) {
    super();
    this.trim_start = trim_start;
    this.trim_end = trim_end;
    this.hspaces = hspaces;
    this.scheme = scheme;
    this.query = query;
    this.amp = amp;
    this.semi = semi;
    this.html = html;
    this.codeblock = codeblock;
    this.esc = esc;
  }
}

function create_cache() {
  let m = new $regexp.Options(false, true);
  let $ = $regexp.compile("^[ \\t]+", m);
  let trim_start;
  if ($ instanceof Ok) {
    trim_start = $[0];
  } else {
    throw makeError(
      "let_assert",
      FILEPATH,
      "mork/internal/to_html",
      44,
      "create_cache",
      "Pattern match failed, no pattern matched the value.",
      {
        value: $,
        start: 1211,
        end: 1268,
        pattern_start: 1222,
        pattern_end: 1236
      }
    )
  }
  let $1 = $regexp.from_string("[ \\t]+$");
  let trim_end;
  if ($1 instanceof Ok) {
    trim_end = $1[0];
  } else {
    throw makeError(
      "let_assert",
      FILEPATH,
      "mork/internal/to_html",
      45,
      "create_cache",
      "Pattern match failed, no pattern matched the value.",
      {
        value: $1,
        start: 1271,
        end: 1327,
        pattern_start: 1282,
        pattern_end: 1294
      }
    )
  }
  let hspaces = $splitter.new$(toList([" ", "\t"]));
  let scheme = $splitter.new$(toList(["://", ":"]));
  let query = $splitter.new$(toList(["?"]));
  let amp = $splitter.new$(toList(["&", "\\"]));
  let semi = $splitter.new$(toList([";"]));
  let html = $splitter.new$(toList(["&", "<", ">", "\"", "\\"]));
  let codeblock = $splitter.new$(toList(["<", ">", "&", "\""]));
  let esc = $splitter.new$(toList(["\\"]));
  return new Cache(
    trim_start,
    trim_end,
    hspaces,
    scheme,
    query,
    amp,
    semi,
    html,
    codeblock,
    esc,
  );
}

function start_attr(start) {
  if (start instanceof Some) {
    let n = start[0];
    return toList([new Pair("start", $int.to_string(n))]);
  } else {
    return toList([]);
  }
}

function trim_around_newlines(cache, inlines) {
  return $list.map_fold(
    inlines,
    new SoftBreak(),
    (acc, inline) => {
      if (acc instanceof HardBreak && inline instanceof Text) {
        let text = inline[0];
        return [inline, new Text($regexp.replace(cache.trim_start, text, ""))];
      } else if (acc instanceof SoftBreak && inline instanceof Text) {
        let text = inline[0];
        return [inline, new Text($regexp.replace(cache.trim_start, text, ""))];
      } else {
        return [inline, inline];
      }
    },
  )[1];
}

function escape_text(cache, inlines) {
  return $list.map(
    inlines,
    (inline) => {
      if (inline instanceof Text) {
        let text = inline[0];
        let _pipe = $escapes.html_escape(text, cache.html);
        return new Text(_pipe);
      } else {
        return inline;
      }
    },
  );
}

function trim_line_endings(cache, para) {
  let para$1 = $regexp.replace(cache.trim_end, para, "");
  return para$1;
}

function trim_lines(cache, para) {
  let para$1 = $regexp.replace(cache.trim_end, para, "");
  let para$2 = $regexp.replace(cache.trim_start, para$1, "");
  return para$2;
}

function maybe_lang(cache, lang) {
  if (lang instanceof Some) {
    let lang$1 = lang[0];
    let $ = $splitter.split(cache.hspaces, lang$1);
    let lang$2;
    lang$2 = $[0];
    return guard(
      lang$2 === "",
      toList([]),
      () => {
        return toList([
          new Pair(
            "class",
            "language-" + (() => {
              let _pipe = lang$2;
              let _pipe$1 = $escapes.unescape(_pipe, cache.esc);
              return $escapes.html_escape(_pipe$1, cache.html);
            })(),
          ),
        ]);
      },
    );
  } else {
    return toList([]);
  }
}

function thematic_break_to_html(_) {
  return "<hr />\n";
}

function inlines_to_attr(cache, inlines) {
  return $string.join(
    $list.map(
      inlines,
      (inline) => {
        if (inline instanceof Autolink) {
          return "";
        } else if (inline instanceof CodeSpan) {
          let text = inline[0];
          return text;
        } else if (inline instanceof EmailAutolink) {
          return "";
        } else if (inline instanceof Emphasis) {
          let inlines$1 = inline[0];
          return inlines_to_attr(cache, inlines$1);
        } else if (inline instanceof Footnote) {
          let label = inline.label;
          return label;
        } else if (inline instanceof FullImage) {
          let text = inline.text;
          return inlines_to_attr(cache, text);
        } else if (inline instanceof FullLink) {
          let text = inline.text;
          return inlines_to_attr(cache, text);
        } else if (inline instanceof HardBreak) {
          return "";
        } else if (inline instanceof InlineFootnote) {
          let text = inline.text;
          return inlines_to_attr(cache, text);
        } else if (inline instanceof InlineHtml) {
          return "";
        } else if (inline instanceof RawHtml) {
          let text = inline[0];
          let _pipe = text;
          return ((_capture) => { return trim_lines(cache, _capture); })(_pipe);
        } else if (inline instanceof RefImage) {
          let text = inline.text;
          return inlines_to_attr(cache, text);
        } else if (inline instanceof RefLink) {
          let text = inline.text;
          return inlines_to_attr(cache, text);
        } else if (inline instanceof SoftBreak) {
          return "";
        } else if (inline instanceof Strong) {
          let inlines$1 = inline[0];
          return inlines_to_attr(cache, inlines$1);
        } else if (inline instanceof Text) {
          let text = inline[0];
          return text;
        } else if (inline instanceof Delim) {
          let style = inline.style;
          let len = inline.len;
          return $string.repeat(style, len);
        } else {
          throw makeError(
            "panic",
            FILEPATH,
            "mork/internal/to_html",
            369,
            "inlines_to_attr",
            "Encountered unparsed inline",
            {}
          )
        }
      },
    ),
    "",
  );
}

function softbreak_to_html(_) {
  return "\n";
}

function list_to_attrs(list) {
  return $list.map(list, (pair) => { return new Pair(pair[0], pair[1]); });
}

function encode_segment(cache, segment) {
  let _pipe = segment;
  let _pipe$1 = $escapes.html_escape_2(_pipe, cache.html);
  return $uri.percent_encode(_pipe$1);
}

function normalize_path(cache, path) {
  let $ = $string.split(path, "/");
  if ($ instanceof $Empty) {
    return $uri.percent_encode(path);
  } else {
    let $1 = $.tail;
    if ($1 instanceof $Empty) {
      let base = $.head;
      let $2 = $string.split_once(base, ":");
      if ($2 instanceof Ok) {
        let host = $2[0][0];
        let port = $2[0][1];
        return ($uri.percent_encode(host) + ":") + port;
      } else {
        let _pipe = base;
        return $uri.percent_encode(_pipe);
      }
    } else {
      let base = $.head;
      let segments = $1;
      let _block;
      let $2 = $string.split_once(base, ":");
      if ($2 instanceof Ok) {
        let host = $2[0][0];
        let port = $2[0][1];
        _block = ($uri.percent_encode(host) + ":") + port;
      } else {
        _block = $uri.percent_encode(base);
      }
      let base$1 = _block;
      let segments$1 = $string.join(
        $list.map(
          segments,
          (_capture) => { return encode_segment(cache, _capture); },
        ),
        "/",
      );
      return (base$1 + "/") + segments$1;
    }
  }
}

function normalize_params(params) {
  let paramlist = $list.map(
    $string.split(params, "&"),
    (p) => { return $result.unwrap($string.split_once(p, "="), [p, ""]); },
  );
  let params$1 = $list.map(
    paramlist,
    (p) => {
      let $ = p[1];
      if ($ === "") {
        return p[0];
      } else {
        return (p[0] + "=") + $uri.percent_encode(p[1]);
      }
    },
  );
  return $string.join(params$1, "&");
}

function normalize_uri(cache, uri) {
  let schemesplitter = cache.scheme;
  let querysplitter = cache.query;
  let $ = $splitter.split(schemesplitter, uri);
  let scheme;
  let colon;
  let rest;
  scheme = $[0];
  colon = $[1];
  rest = $[2];
  let _block;
  if (colon === "") {
    _block = ["", scheme];
  } else {
    _block = [scheme, rest];
  }
  let $1 = _block;
  let scheme$1;
  let rest$1;
  scheme$1 = $1[0];
  rest$1 = $1[1];
  let $2 = $splitter.split(querysplitter, rest$1);
  let path;
  let question;
  let params;
  path = $2[0];
  question = $2[1];
  params = $2[2];
  let _block$1;
  if (scheme$1 === "mailto") {
    let $3 = $string.split_once(path, "@");
    if ($3 instanceof Ok) {
      let head = $3[0][0];
      let tail = $3[0][1];
      _block$1 = ($uri.percent_encode(head) + "@") + $uri.percent_encode(tail);
    } else {
      _block$1 = $uri.percent_encode(path);
    }
  } else if (scheme$1 === "http") {
    let $3 = $string.split_once(path, "#");
    if ($3 instanceof Ok) {
      let path$1 = $3[0][0];
      let fragment = $3[0][1];
      _block$1 = (normalize_path(cache, path$1) + "#") + $uri.percent_encode(
        fragment,
      );
    } else {
      _block$1 = normalize_path(cache, path);
    }
  } else if (scheme$1 === "https") {
    let $3 = $string.split_once(path, "#");
    if ($3 instanceof Ok) {
      let path$1 = $3[0][0];
      let fragment = $3[0][1];
      _block$1 = (normalize_path(cache, path$1) + "#") + $uri.percent_encode(
        fragment,
      );
    } else {
      _block$1 = normalize_path(cache, path);
    }
  } else if (scheme$1 === "") {
    let $3 = $string.split_once(path, "#");
    if ($3 instanceof Ok) {
      let path$1 = $3[0][0];
      let fragment = $3[0][1];
      _block$1 = (normalize_path(cache, path$1) + "#") + $uri.percent_encode(
        fragment,
      );
    } else {
      _block$1 = normalize_path(cache, path);
    }
  } else {
    _block$1 = path;
  }
  let path$1 = _block$1;
  let _block$2;
  if (question === "?") {
    let $3 = $string.split_once(params, "#");
    if ($3 instanceof Ok) {
      let params$1 = $3[0][0];
      let fragment = $3[0][1];
      _block$2 = (normalize_params(params$1) + "#") + $uri.percent_encode(
        fragment,
      );
    } else {
      _block$2 = normalize_params(params);
    }
  } else {
    _block$2 = "";
  }
  let params$1 = _block$2;
  let uri$1 = $string.join(
    toList([scheme$1, colon, path$1, question, params$1]),
    "",
  );
  let _block$3;
  let _pipe = uri$1;
  _block$3 = $escapes.html_escape(_pipe, cache.html);
  let uri$2 = _block$3;
  return uri$2;
}

function normalize_dest(cache, d) {
  let _pipe = $escapes.entityrefs(d, cache.amp, cache.semi);
  let _pipe$1 = $uri.percent_decode(_pipe);
  let _pipe$2 = $result.unwrap(_pipe$1, d);
  return ((_capture) => { return normalize_uri(cache, _capture); })(_pipe$2);
}

function dest_to_string(cache, dest) {
  if (dest instanceof Absolute) {
    let uri = dest.uri;
    let _pipe = uri;
    return ((_capture) => { return normalize_dest(cache, _capture); })(_pipe);
  } else if (dest instanceof Relative) {
    let uri = dest.uri;
    let _pipe = uri;
    return ((_capture) => { return normalize_dest(cache, _capture); })(_pipe);
  } else {
    let id = dest.id;
    return "#" + $uri.percent_encode(id);
  }
}

function html_is_block(tag) {
  if (tag === "blockquote") {
    return true;
  } else if (tag === "ul") {
    return true;
  } else if (tag === "ol") {
    return true;
  } else {
    return false;
  }
}

function html_is_container(tag) {
  if (tag === "a") {
    return true;
  } else if (tag === "p") {
    return true;
  } else if (tag === "blockquote") {
    return true;
  } else if (tag === "ul") {
    return true;
  } else if (tag === "ol") {
    return true;
  } else if (tag === "li") {
    return true;
  } else if (tag === "pre") {
    return true;
  } else if (tag === "code") {
    return true;
  } else if (tag === "h1") {
    return true;
  } else if (tag === "h2") {
    return true;
  } else if (tag === "h3") {
    return true;
  } else if (tag === "h4") {
    return true;
  } else if (tag === "h5") {
    return true;
  } else if (tag === "h6") {
    return true;
  } else {
    return false;
  }
}

function html_render_attr(attr) {
  if (attr instanceof Pair) {
    let key = attr.key;
    let value = attr.value;
    return $string.join(toList([key, ("\"" + value) + "\""]), "=");
  } else {
    let key = attr.key;
    return key;
  }
}

function html_render_attrs(attrs) {
  if (attrs instanceof $Empty) {
    return "";
  } else {
    return " " + $string.join($list.map(attrs, html_render_attr), " ");
  }
}

function html_container_loose(tag, body) {
  return ((((("<" + tag) + ">\n") + body) + "</") + tag) + ">\n";
}

function html_container_tight(tag, body) {
  return ((((("<" + tag) + ">") + body) + "</") + tag) + ">";
}

function codespan_to_html(_, text) {
  return html_container_tight("code", text);
}

function html_element(tag, attrs, body) {
  let closer = () => {
    return lazy_guard(
      html_is_block(tag),
      () => { return (((">\n" + body) + "</") + tag) + ">"; },
      () => {
        return lazy_guard(
          html_is_container(tag),
          () => { return (((">" + body) + "</") + tag) + ">"; },
          () => {
            return lazy_guard(
              body !== "",
              () => { return (((">" + body) + "</") + tag) + ">"; },
              () => { return " />"; },
            );
          },
        );
      },
    );
  };
  if (tag === "hr") {
    return "<hr />\n";
  } else if (tag === "br") {
    return "<br />\n";
  } else {
    return (("<" + tag) + html_render_attrs(attrs)) + closer();
  }
}

function codeblock_to_html(cache, lang, text) {
  return html_element(
    "pre",
    toList([]),
    html_element(
      "code",
      maybe_lang(cache, lang),
      $escapes.codeblock_escape(cache.codeblock, text),
    ),
  ) + "\n";
}

function hardbreak_to_html(_) {
  return html_element("br", toList([]), "");
}

function autolink_to_html(cache, uri) {
  let _block;
  let _pipe = uri;
  let _pipe$1 = ((_capture) => { return trim_lines(cache, _capture); })(_pipe);
  _block = ((_capture) => { return normalize_uri(cache, _capture); })(_pipe$1);
  let href = _block;
  return html_element(
    "a",
    toList([new Pair("href", href)]),
    (() => {
      let _pipe$2 = uri;
      return $escapes.html_escape(_pipe$2, cache.html);
    })(),
  );
}

function email_autolink_to_html(mail) {
  return html_element("a", toList([new Pair("href", "mailto:" + mail)]), mail);
}

function image_to_html(cache, text, dest, title) {
  let attrs = toList([]);
  let _block;
  if (title instanceof Some) {
    let title$1 = title[0];
    _block = listPrepend(
      new Pair(
        "title",
        (() => {
          let _pipe = title$1;
          return $escapes.html_escape(_pipe, cache.html);
        })(),
      ),
      attrs,
    );
  } else {
    _block = attrs;
  }
  let attrs$1 = _block;
  let _block$1;
  if (text instanceof $Empty) {
    _block$1 = listPrepend(new Pair("alt", ""), attrs$1);
  } else {
    _block$1 = listPrepend(
      new Pair(
        "alt",
        (() => {
          let _pipe = inlines_to_attr(cache, text);
          return $escapes.html_escape(_pipe, cache.html);
        })(),
      ),
      attrs$1,
    );
  }
  let attrs$2 = _block$1;
  let attrs$3 = listPrepend(
    new Pair("src", dest_to_string(cache, dest)),
    attrs$2,
  );
  return html_element("img", attrs$3, "");
}

function refimage_to_html(cache, doc, text, label) {
  let $ = $document.lookup_link(doc, label);
  if ($ instanceof Ok) {
    let link = $[0];
    return image_to_html(cache, text, link.dest, link.title);
  } else {
    return image_to_html(cache, text, new Absolute(""), new None());
  }
}

function footnote_to_html(_, num, label) {
  return html_element(
    "sup",
    toList([new Pair("class", "footnote-ref")]),
    html_element(
      "a",
      toList([
        new Pair("id", "fnref:" + $int.to_string(num)),
        new Pair("href", "#fn:" + $int.to_string(num)),
        new Key("data-footnote-ref"),
        new Pair("aria-described-by", "footnotes"),
      ]),
      label,
    ),
  );
}

function inline_footnote_to_html(doc, num, _) {
  return footnote_to_html(doc, num, $int.to_string(num));
}

function item_to_html(cache, doc, pack, item) {
  let $ = $list.map_fold(
    item.blocks,
    "",
    (acc, block) => {
      let text = block_to_html(cache, doc, block, pack);
      let _block;
      let $1 = $string.ends_with(acc, "\n");
      if (acc === "") {
        _block = "";
      } else if ($1) {
        _block = "";
      } else {
        _block = "\n";
      }
      let apres = _block;
      return [text, apres + text];
    },
  );
  let blocks;
  blocks = $[1];
  let _block;
  let $1 = $list.first(item.blocks);
  if ($1 instanceof Ok) {
    let $2 = $1[0];
    if ($2 instanceof Paragraph) {
      _block = "";
    } else {
      _block = "\n";
    }
  } else {
    _block = "";
  }
  let startbreak = _block;
  if (pack instanceof Loose) {
    if (isEqual(blocks, toList([]))) {
      return html_container_tight("li", "") + "\n";
    } else {
      return html_container_loose("li", $string.join(blocks, ""));
    }
  } else {
    return html_container_tight("li", startbreak + $string.join(blocks, "")) + "\n";
  }
}

function block_to_html(cache, doc, block, pack) {
  if (block instanceof BlockQuote) {
    let blocks = block.blocks;
    return blockquote_to_html(cache, doc, blocks);
  } else if (block instanceof BulletList) {
    let pack$1 = block.pack;
    let items = block.items;
    return ul_to_html(cache, doc, pack$1, items);
  } else if (block instanceof Code) {
    let lang = block.lang;
    let text = block.text;
    return codeblock_to_html(cache, lang, text);
  } else if (block instanceof Empty) {
    return "";
  } else if (block instanceof Heading) {
    let level = block.level;
    let text = block.text;
    return heading_to_html(cache, doc, level, text);
  } else if (block instanceof HtmlBlock) {
    let raw = block.raw;
    return raw;
  } else if (block instanceof Newline) {
    return "";
  } else if (block instanceof OrderedList) {
    let pack$1 = block.pack;
    let items = block.items;
    let start = block.start;
    return ol_to_html(cache, doc, pack$1, items, start);
  } else if (block instanceof Paragraph) {
    let text = block.text;
    return paragraph_to_html(cache, doc, text, pack);
  } else {
    return thematic_break_to_html(doc);
  }
}

function ul_to_html(cache, doc, pack, items) {
  return html_element("ul", toList([]), items_to_html(cache, doc, pack, items)) + "\n";
}

function items_to_html(cache, doc, pack, items) {
  return $string.join(
    $list.map(
      items,
      (_capture) => { return item_to_html(cache, doc, pack, _capture); },
    ),
    "",
  );
}

function footnote_entry(cache, doc, footnote) {
  return html_element(
    "li",
    toList([new Pair("id", "fnref:" + $int.to_string(footnote[1].num))]),
    $string.join(
      $list.map(
        footnote[1].blocks,
        (_capture) => {
          return block_to_html(cache, doc, _capture, new Loose());
        },
      ),
      "",
    ),
  );
}

function with_footnotes(cache, doc, body) {
  return guard(
    $dict.is_empty(doc.footnotes),
    body,
    () => {
      let footnotes = $list.sort(
        $dict.to_list(doc.footnotes),
        (a, b) => { return $string.compare(a[0], b[0]); },
      );
      return body + html_element(
        "section",
        toList([new Pair("class", "footnotes"), new Key("data-footnotes")]),
        html_element(
          "ol",
          toList([new Key("data-footnotes")]),
          $string.join(
            $list.map(
              footnotes,
              (_capture) => { return footnote_entry(cache, doc, _capture); },
            ),
            "",
          ),
        ),
      );
    },
  );
}

export function to_html(doc) {
  let cache = create_cache();
  let output = $list.fold(
    doc.blocks,
    "",
    (acc, block) => {
      return acc + block_to_html(cache, doc, block, new Loose());
    },
  );
  return with_footnotes(cache, doc, output);
}

function ol_to_html(cache, doc, pack, items, start) {
  return html_element(
    "ol",
    start_attr(start),
    items_to_html(cache, doc, pack, items),
  ) + "\n";
}

function blockquote_to_html(cache, doc, blocks) {
  return html_container_loose(
    "blockquote",
    $string.join(
      $list.map(
        blocks,
        (_capture) => {
          return block_to_html(cache, doc, _capture, new Loose());
        },
      ),
      "",
    ),
  );
}

function inline_html_to_html(cache, doc, tag, attrs, children) {
  return html_element(
    tag,
    (() => {
      let _pipe = attrs;
      let _pipe$1 = $dict.to_list(_pipe);
      return list_to_attrs(_pipe$1);
    })(),
    inlines_to_html(cache, doc, children),
  );
}

function inlines_to_html(cache, doc, inlines) {
  return $string.join(
    $list.map(
      inlines,
      (_capture) => { return inline_to_html(cache, doc, _capture); },
    ),
    "",
  );
}

function inline_to_html(cache, doc, inline) {
  if (inline instanceof Autolink) {
    let uri = inline.uri;
    return autolink_to_html(cache, uri);
  } else if (inline instanceof CodeSpan) {
    let text = inline[0];
    return codespan_to_html(
      doc,
      (() => {
        let _pipe = text;
        return ((_capture) => {
          return $escapes.codeblock_escape(cache.codeblock, _capture);
        })(_pipe);
      })(),
    );
  } else if (inline instanceof EmailAutolink) {
    let mail = inline.mail;
    return email_autolink_to_html(mail);
  } else if (inline instanceof Emphasis) {
    let inlines = inline[0];
    return em_to_html(cache, doc, inlines);
  } else if (inline instanceof Footnote) {
    let num = inline.num;
    let label = inline.label;
    return footnote_to_html(doc, num, label);
  } else if (inline instanceof FullImage) {
    let text = inline.text;
    let data = inline.data;
    return image_to_html(cache, text, data.dest, data.title);
  } else if (inline instanceof FullLink) {
    let text = inline.text;
    let data = inline.data;
    return link_to_html(cache, doc, text, data);
  } else if (inline instanceof HardBreak) {
    return hardbreak_to_html(doc);
  } else if (inline instanceof InlineFootnote) {
    let num = inline.num;
    let text = inline.text;
    return inline_footnote_to_html(doc, num, text);
  } else if (inline instanceof InlineHtml) {
    let tag = inline.tag;
    let attrs = inline.attrs;
    let children = inline.children;
    return inline_html_to_html(cache, doc, tag, attrs, children);
  } else if (inline instanceof RawHtml) {
    let text = inline[0];
    return text;
  } else if (inline instanceof RefImage) {
    let text = inline.text;
    let label = inline.label;
    return refimage_to_html(cache, doc, text, label);
  } else if (inline instanceof RefLink) {
    let text = inline.text;
    let label = inline.label;
    return reflink_to_html(cache, doc, text, label);
  } else if (inline instanceof SoftBreak) {
    return softbreak_to_html(doc);
  } else if (inline instanceof Strong) {
    let inlines = inline[0];
    return strong_to_html(cache, doc, inlines);
  } else if (inline instanceof Text) {
    let text = inline[0];
    return text;
  } else if (inline instanceof Delim) {
    let style = inline.style;
    let len = inline.len;
    return $string.repeat(style, len);
  } else {
    throw makeError(
      "panic",
      FILEPATH,
      "mork/internal/to_html",
      340,
      "inline_to_html",
      "Encountered unparsed inline",
      {}
    )
  }
}

function paragraph_to_html(cache, doc, text, pack) {
  let _block;
  let _pipe = text;
  let _pipe$1 = ((_capture) => { return trim_around_newlines(cache, _capture); })(
    _pipe,
  );
  let _pipe$2 = ((_capture) => { return escape_text(cache, _capture); })(
    _pipe$1,
  );
  let _pipe$3 = ((_capture) => { return inlines_to_html(cache, doc, _capture); })(
    _pipe$2,
  );
  _block = ((_capture) => { return trim_line_endings(cache, _capture); })(
    _pipe$3,
  );
  let text$1 = _block;
  if (pack instanceof Loose) {
    return html_element("p", toList([]), text$1) + "\n";
  } else {
    return text$1;
  }
}

function heading_to_html(cache, doc, level, text) {
  return html_element(
    "h" + $int.to_string(level),
    toList([]),
    $string.trim(
      (() => {
        let _pipe = text;
        let _pipe$1 = ((_capture) => { return escape_text(cache, _capture); })(
          _pipe,
        );
        return ((_capture) => { return inlines_to_html(cache, doc, _capture); })(
          _pipe$1,
        );
      })(),
    ),
  ) + "\n";
}

function link_to_html(cache, doc, text, data) {
  let attrs = listPrepend(
    new Pair("href", dest_to_string(cache, data.dest)),
    (() => {
      let $ = data.title;
      if ($ instanceof Some) {
        let title = $[0];
        return toList([
          new Pair(
            "title",
            (() => {
              let _pipe = title;
              return $escapes.html_escape(_pipe, cache.html);
            })(),
          ),
        ]);
      } else {
        return toList([]);
      }
    })(),
  );
  return html_element("a", attrs, inlines_to_html(cache, doc, text));
}

function reflink_to_html(cache, doc, text, label) {
  let $ = $document.lookup_link(doc, label);
  if ($ instanceof Ok) {
    let link = $[0];
    return link_to_html(cache, doc, text, link);
  } else {
    return link_to_html(
      cache,
      doc,
      text,
      new LinkData(new Absolute(""), new None()),
    );
  }
}

function strong_to_html(cache, doc, inlines) {
  return html_container_tight(
    "strong",
    (() => {
      let _pipe = inlines;
      let _pipe$1 = ((_capture) => { return escape_text(cache, _capture); })(
        _pipe,
      );
      return ((_capture) => { return inlines_to_html(cache, doc, _capture); })(
        _pipe$1,
      );
    })(),
  );
}

function em_to_html(cache, doc, inlines) {
  return html_container_tight(
    "em",
    (() => {
      let _pipe = inlines;
      let _pipe$1 = ((_capture) => { return escape_text(cache, _capture); })(
        _pipe,
      );
      return ((_capture) => { return inlines_to_html(cache, doc, _capture); })(
        _pipe$1,
      );
    })(),
  );
}
