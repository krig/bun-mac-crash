import * as $document from "./mork/document.mjs";
import * as $blocks from "./mork/internal/blocks.mjs";
import * as $context from "./mork/internal/context.mjs";
import * as $inlines from "./mork/internal/inlines.mjs";
import * as $to_html from "./mork/internal/to_html.mjs";

/**
 * Parse a string containing Markdown
 * into a Document structure. Document
 * can be turned into HTML using the
 * to_html function.
 *
 * ```gleam
 * import mork
 *
 * pub fn main() {
 *   let md = "# hello world\n"
 *   let html = md
 *     |> mork.parse
 *     |> mork.to_html
 *   io.print(html)
 * }
 * ```
 */
export function parse(md) {
  let ctx = $context.from_string(md);
  let ctx$1 = $blocks.parse_blocks(ctx);
  return $inlines.process_inlines(ctx$1);
}

export function parse_debug(md, callback) {
  let ctx = $context.from_string(md);
  callback("parse_blocks:start");
  let ctx$1 = $blocks.parse_blocks(ctx);
  callback("process_inlines:start");
  let ctx$2 = $inlines.process_inlines(ctx$1);
  callback("parse:done");
  return ctx$2;
}

/**
 * Convert a Document structure to HTML.
 */
export function to_html(doc) {
  let output = $to_html.to_html(doc);
  return output;
}
