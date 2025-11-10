import * as $dict from "../../gleam_stdlib/gleam/dict.mjs";
import * as $option from "../../gleam_stdlib/gleam/option.mjs";
import * as $string from "../../gleam_stdlib/gleam/string.mjs";
import { toList, CustomType as $CustomType } from "../gleam.mjs";

/**
 * Creates a new Document structure.
 */
export class Document extends $CustomType {
  constructor(blocks, links, footnotes) {
    super();
    this.blocks = blocks;
    this.links = links;
    this.footnotes = footnotes;
  }
}
export const Document$Document = (blocks, links, footnotes) =>
  new Document(blocks, links, footnotes);
export const Document$isDocument = (value) => value instanceof Document;
export const Document$Document$blocks = (value) => value.blocks;
export const Document$Document$0 = (value) => value.blocks;
export const Document$Document$links = (value) => value.links;
export const Document$Document$1 = (value) => value.links;
export const Document$Document$footnotes = (value) => value.footnotes;
export const Document$Document$2 = (value) => value.footnotes;

export class BlockQuote extends $CustomType {
  constructor(blocks) {
    super();
    this.blocks = blocks;
  }
}
export const Block$BlockQuote = (blocks) => new BlockQuote(blocks);
export const Block$isBlockQuote = (value) => value instanceof BlockQuote;
export const Block$BlockQuote$blocks = (value) => value.blocks;
export const Block$BlockQuote$0 = (value) => value.blocks;

export class BulletList extends $CustomType {
  constructor(pack, items) {
    super();
    this.pack = pack;
    this.items = items;
  }
}
export const Block$BulletList = (pack, items) => new BulletList(pack, items);
export const Block$isBulletList = (value) => value instanceof BulletList;
export const Block$BulletList$pack = (value) => value.pack;
export const Block$BulletList$0 = (value) => value.pack;
export const Block$BulletList$items = (value) => value.items;
export const Block$BulletList$1 = (value) => value.items;

export class Code extends $CustomType {
  constructor(lang, text) {
    super();
    this.lang = lang;
    this.text = text;
  }
}
export const Block$Code = (lang, text) => new Code(lang, text);
export const Block$isCode = (value) => value instanceof Code;
export const Block$Code$lang = (value) => value.lang;
export const Block$Code$0 = (value) => value.lang;
export const Block$Code$text = (value) => value.text;
export const Block$Code$1 = (value) => value.text;

export class Empty extends $CustomType {}
export const Block$Empty = () => new Empty();
export const Block$isEmpty = (value) => value instanceof Empty;

export class Heading extends $CustomType {
  constructor(level, text) {
    super();
    this.level = level;
    this.text = text;
  }
}
export const Block$Heading = (level, text) => new Heading(level, text);
export const Block$isHeading = (value) => value instanceof Heading;
export const Block$Heading$level = (value) => value.level;
export const Block$Heading$0 = (value) => value.level;
export const Block$Heading$text = (value) => value.text;
export const Block$Heading$1 = (value) => value.text;

export class HtmlBlock extends $CustomType {
  constructor(raw) {
    super();
    this.raw = raw;
  }
}
export const Block$HtmlBlock = (raw) => new HtmlBlock(raw);
export const Block$isHtmlBlock = (value) => value instanceof HtmlBlock;
export const Block$HtmlBlock$raw = (value) => value.raw;
export const Block$HtmlBlock$0 = (value) => value.raw;

export class Newline extends $CustomType {}
export const Block$Newline = () => new Newline();
export const Block$isNewline = (value) => value instanceof Newline;

export class OrderedList extends $CustomType {
  constructor(pack, items, start) {
    super();
    this.pack = pack;
    this.items = items;
    this.start = start;
  }
}
export const Block$OrderedList = (pack, items, start) =>
  new OrderedList(pack, items, start);
export const Block$isOrderedList = (value) => value instanceof OrderedList;
export const Block$OrderedList$pack = (value) => value.pack;
export const Block$OrderedList$0 = (value) => value.pack;
export const Block$OrderedList$items = (value) => value.items;
export const Block$OrderedList$1 = (value) => value.items;
export const Block$OrderedList$start = (value) => value.start;
export const Block$OrderedList$2 = (value) => value.start;

export class Paragraph extends $CustomType {
  constructor(text) {
    super();
    this.text = text;
  }
}
export const Block$Paragraph = (text) => new Paragraph(text);
export const Block$isParagraph = (value) => value instanceof Paragraph;
export const Block$Paragraph$text = (value) => value.text;
export const Block$Paragraph$0 = (value) => value.text;

export class ThematicBreak extends $CustomType {}
export const Block$ThematicBreak = () => new ThematicBreak();
export const Block$isThematicBreak = (value) => value instanceof ThematicBreak;

export class Autolink extends $CustomType {
  constructor(uri) {
    super();
    this.uri = uri;
  }
}
export const Inline$Autolink = (uri) => new Autolink(uri);
export const Inline$isAutolink = (value) => value instanceof Autolink;
export const Inline$Autolink$uri = (value) => value.uri;
export const Inline$Autolink$0 = (value) => value.uri;

export class CodeSpan extends $CustomType {
  constructor($0) {
    super();
    this[0] = $0;
  }
}
export const Inline$CodeSpan = ($0) => new CodeSpan($0);
export const Inline$isCodeSpan = (value) => value instanceof CodeSpan;
export const Inline$CodeSpan$0 = (value) => value[0];

export class EmailAutolink extends $CustomType {
  constructor(mail) {
    super();
    this.mail = mail;
  }
}
export const Inline$EmailAutolink = (mail) => new EmailAutolink(mail);
export const Inline$isEmailAutolink = (value) => value instanceof EmailAutolink;
export const Inline$EmailAutolink$mail = (value) => value.mail;
export const Inline$EmailAutolink$0 = (value) => value.mail;

export class Emphasis extends $CustomType {
  constructor($0) {
    super();
    this[0] = $0;
  }
}
export const Inline$Emphasis = ($0) => new Emphasis($0);
export const Inline$isEmphasis = (value) => value instanceof Emphasis;
export const Inline$Emphasis$0 = (value) => value[0];

export class Footnote extends $CustomType {
  constructor(num, label) {
    super();
    this.num = num;
    this.label = label;
  }
}
export const Inline$Footnote = (num, label) => new Footnote(num, label);
export const Inline$isFootnote = (value) => value instanceof Footnote;
export const Inline$Footnote$num = (value) => value.num;
export const Inline$Footnote$0 = (value) => value.num;
export const Inline$Footnote$label = (value) => value.label;
export const Inline$Footnote$1 = (value) => value.label;

export class FullImage extends $CustomType {
  constructor(text, data) {
    super();
    this.text = text;
    this.data = data;
  }
}
export const Inline$FullImage = (text, data) => new FullImage(text, data);
export const Inline$isFullImage = (value) => value instanceof FullImage;
export const Inline$FullImage$text = (value) => value.text;
export const Inline$FullImage$0 = (value) => value.text;
export const Inline$FullImage$data = (value) => value.data;
export const Inline$FullImage$1 = (value) => value.data;

export class FullLink extends $CustomType {
  constructor(text, data) {
    super();
    this.text = text;
    this.data = data;
  }
}
export const Inline$FullLink = (text, data) => new FullLink(text, data);
export const Inline$isFullLink = (value) => value instanceof FullLink;
export const Inline$FullLink$text = (value) => value.text;
export const Inline$FullLink$0 = (value) => value.text;
export const Inline$FullLink$data = (value) => value.data;
export const Inline$FullLink$1 = (value) => value.data;

export class HardBreak extends $CustomType {}
export const Inline$HardBreak = () => new HardBreak();
export const Inline$isHardBreak = (value) => value instanceof HardBreak;

export class InlineFootnote extends $CustomType {
  constructor(num, text) {
    super();
    this.num = num;
    this.text = text;
  }
}
export const Inline$InlineFootnote = (num, text) =>
  new InlineFootnote(num, text);
export const Inline$isInlineFootnote = (value) =>
  value instanceof InlineFootnote;
export const Inline$InlineFootnote$num = (value) => value.num;
export const Inline$InlineFootnote$0 = (value) => value.num;
export const Inline$InlineFootnote$text = (value) => value.text;
export const Inline$InlineFootnote$1 = (value) => value.text;

export class InlineHtml extends $CustomType {
  constructor(tag, attrs, children) {
    super();
    this.tag = tag;
    this.attrs = attrs;
    this.children = children;
  }
}
export const Inline$InlineHtml = (tag, attrs, children) =>
  new InlineHtml(tag, attrs, children);
export const Inline$isInlineHtml = (value) => value instanceof InlineHtml;
export const Inline$InlineHtml$tag = (value) => value.tag;
export const Inline$InlineHtml$0 = (value) => value.tag;
export const Inline$InlineHtml$attrs = (value) => value.attrs;
export const Inline$InlineHtml$1 = (value) => value.attrs;
export const Inline$InlineHtml$children = (value) => value.children;
export const Inline$InlineHtml$2 = (value) => value.children;

export class RawHtml extends $CustomType {
  constructor($0) {
    super();
    this[0] = $0;
  }
}
export const Inline$RawHtml = ($0) => new RawHtml($0);
export const Inline$isRawHtml = (value) => value instanceof RawHtml;
export const Inline$RawHtml$0 = (value) => value[0];

export class RefImage extends $CustomType {
  constructor(text, label) {
    super();
    this.text = text;
    this.label = label;
  }
}
export const Inline$RefImage = (text, label) => new RefImage(text, label);
export const Inline$isRefImage = (value) => value instanceof RefImage;
export const Inline$RefImage$text = (value) => value.text;
export const Inline$RefImage$0 = (value) => value.text;
export const Inline$RefImage$label = (value) => value.label;
export const Inline$RefImage$1 = (value) => value.label;

export class RefLink extends $CustomType {
  constructor(text, label) {
    super();
    this.text = text;
    this.label = label;
  }
}
export const Inline$RefLink = (text, label) => new RefLink(text, label);
export const Inline$isRefLink = (value) => value instanceof RefLink;
export const Inline$RefLink$text = (value) => value.text;
export const Inline$RefLink$0 = (value) => value.text;
export const Inline$RefLink$label = (value) => value.label;
export const Inline$RefLink$1 = (value) => value.label;

export class SoftBreak extends $CustomType {}
export const Inline$SoftBreak = () => new SoftBreak();
export const Inline$isSoftBreak = (value) => value instanceof SoftBreak;

export class Strong extends $CustomType {
  constructor($0) {
    super();
    this[0] = $0;
  }
}
export const Inline$Strong = ($0) => new Strong($0);
export const Inline$isStrong = (value) => value instanceof Strong;
export const Inline$Strong$0 = (value) => value[0];

export class Text extends $CustomType {
  constructor($0) {
    super();
    this[0] = $0;
  }
}
export const Inline$Text = ($0) => new Text($0);
export const Inline$isText = (value) => value instanceof Text;
export const Inline$Text$0 = (value) => value[0];

/**
 * Delimiters are consecutive runs of * or _, which are first
 * parsed into Delim elements and then resolved into the correct
 * Emphasis, Strong or literal Text in a second pass.
 */
export class Delim extends $CustomType {
  constructor(style, len, can_open, can_close) {
    super();
    this.style = style;
    this.len = len;
    this.can_open = can_open;
    this.can_close = can_close;
  }
}
export const Inline$Delim = (style, len, can_open, can_close) =>
  new Delim(style, len, can_open, can_close);
export const Inline$isDelim = (value) => value instanceof Delim;
export const Inline$Delim$style = (value) => value.style;
export const Inline$Delim$0 = (value) => value.style;
export const Inline$Delim$len = (value) => value.len;
export const Inline$Delim$1 = (value) => value.len;
export const Inline$Delim$can_open = (value) => value.can_open;
export const Inline$Delim$2 = (value) => value.can_open;
export const Inline$Delim$can_close = (value) => value.can_close;
export const Inline$Delim$3 = (value) => value.can_close;

/**
 * Parsing is performed in two phases: During block parsing,
 * the inline contents are stored in an UnparsedInline element
 * which is later parsed into the correct elements. This is
 * because we need to parse the entire document once to find
 * all link references before parsing inline content.
 */
export class UnparsedInline extends $CustomType {
  constructor($0) {
    super();
    this[0] = $0;
  }
}
export const Inline$UnparsedInline = ($0) => new UnparsedInline($0);
export const Inline$isUnparsedInline = (value) =>
  value instanceof UnparsedInline;
export const Inline$UnparsedInline$0 = (value) => value[0];

export class Loose extends $CustomType {}
export const ListPack$Loose = () => new Loose();
export const ListPack$isLoose = (value) => value instanceof Loose;

export class Tight extends $CustomType {}
export const ListPack$Tight = () => new Tight();
export const ListPack$isTight = (value) => value instanceof Tight;

export class ListItem extends $CustomType {
  constructor(blocks, ends_with_blank, contains_blank) {
    super();
    this.blocks = blocks;
    this.ends_with_blank = ends_with_blank;
    this.contains_blank = contains_blank;
  }
}
export const ListItem$ListItem = (blocks, ends_with_blank, contains_blank) =>
  new ListItem(blocks, ends_with_blank, contains_blank);
export const ListItem$isListItem = (value) => value instanceof ListItem;
export const ListItem$ListItem$blocks = (value) => value.blocks;
export const ListItem$ListItem$0 = (value) => value.blocks;
export const ListItem$ListItem$ends_with_blank = (value) =>
  value.ends_with_blank;
export const ListItem$ListItem$1 = (value) => value.ends_with_blank;
export const ListItem$ListItem$contains_blank = (value) => value.contains_blank;
export const ListItem$ListItem$2 = (value) => value.contains_blank;

export class LinkData extends $CustomType {
  constructor(dest, title) {
    super();
    this.dest = dest;
    this.title = title;
  }
}
export const LinkData$LinkData = (dest, title) => new LinkData(dest, title);
export const LinkData$isLinkData = (value) => value instanceof LinkData;
export const LinkData$LinkData$dest = (value) => value.dest;
export const LinkData$LinkData$0 = (value) => value.dest;
export const LinkData$LinkData$title = (value) => value.title;
export const LinkData$LinkData$1 = (value) => value.title;

export class FootnoteData extends $CustomType {
  constructor(num, blocks) {
    super();
    this.num = num;
    this.blocks = blocks;
  }
}
export const FootnoteData$FootnoteData = (num, blocks) =>
  new FootnoteData(num, blocks);
export const FootnoteData$isFootnoteData = (value) =>
  value instanceof FootnoteData;
export const FootnoteData$FootnoteData$num = (value) => value.num;
export const FootnoteData$FootnoteData$0 = (value) => value.num;
export const FootnoteData$FootnoteData$blocks = (value) => value.blocks;
export const FootnoteData$FootnoteData$1 = (value) => value.blocks;

export class Absolute extends $CustomType {
  constructor(uri) {
    super();
    this.uri = uri;
  }
}
export const Destination$Absolute = (uri) => new Absolute(uri);
export const Destination$isAbsolute = (value) => value instanceof Absolute;
export const Destination$Absolute$uri = (value) => value.uri;
export const Destination$Absolute$0 = (value) => value.uri;

export class Relative extends $CustomType {
  constructor(uri) {
    super();
    this.uri = uri;
  }
}
export const Destination$Relative = (uri) => new Relative(uri);
export const Destination$isRelative = (value) => value instanceof Relative;
export const Destination$Relative$uri = (value) => value.uri;
export const Destination$Relative$0 = (value) => value.uri;

export class Anchor extends $CustomType {
  constructor(id) {
    super();
    this.id = id;
  }
}
export const Destination$Anchor = (id) => new Anchor(id);
export const Destination$isAnchor = (value) => value instanceof Anchor;
export const Destination$Anchor$id = (value) => value.id;
export const Destination$Anchor$0 = (value) => value.id;

/**
 * Create a new empty Document structure.
 */
export function new$() {
  return new Document(toList([]), $dict.new$(), $dict.new$());
}

/**
 * Look up information about a link in the document.
 * Returns Error(Nil) if the link label has not been defined.
 */
export function lookup_link(doc, label) {
  return $dict.get(doc.links, label);
}

/**
 * Creates a link Destination from a string containing
 * a URI.
 */
export function new_destination(uri) {
  if (uri.startsWith("#")) {
    let anchor = uri.slice(1);
    return new Anchor(anchor);
  } else {
    let $ = $string.contains(uri, ":");
    if ($) {
      return new Absolute(uri);
    } else {
      return new Relative(uri);
    }
  }
}
