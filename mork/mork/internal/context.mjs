import { toList, CustomType as $CustomType } from "../../gleam.mjs";
import * as $document from "../../mork/document.mjs";
import { Document } from "../../mork/document.mjs";
import * as $cache from "../../mork/internal/cache.mjs";
import * as $parser from "../../mork/internal/parser.mjs";

export class NestItem extends $CustomType {
  constructor(indent) {
    super();
    this.indent = indent;
  }
}
export const Nest$NestItem = (indent) => new NestItem(indent);
export const Nest$isNestItem = (value) => value instanceof NestItem;
export const Nest$NestItem$indent = (value) => value.indent;
export const Nest$NestItem$0 = (value) => value.indent;

export class Context extends $CustomType {
  constructor(cache, state, stack, doc, nest) {
    super();
    this.cache = cache;
    this.state = state;
    this.stack = stack;
    this.doc = doc;
    this.nest = nest;
  }
}
export const Context$Context = (cache, state, stack, doc, nest) =>
  new Context(cache, state, stack, doc, nest);
export const Context$isContext = (value) => value instanceof Context;
export const Context$Context$cache = (value) => value.cache;
export const Context$Context$0 = (value) => value.cache;
export const Context$Context$state = (value) => value.state;
export const Context$Context$1 = (value) => value.state;
export const Context$Context$stack = (value) => value.stack;
export const Context$Context$2 = (value) => value.stack;
export const Context$Context$doc = (value) => value.doc;
export const Context$Context$3 = (value) => value.doc;
export const Context$Context$nest = (value) => value.nest;
export const Context$Context$4 = (value) => value.nest;

export function from_string(text) {
  let cache = $cache.new$();
  return new Context(
    cache,
    $parser.new_state(text, cache.sp_line),
    toList([]),
    $document.new$(),
    toList([]),
  );
}

export function update_blocks(ctx, blocks) {
  return new Context(
    ctx.cache,
    ctx.state,
    ctx.stack,
    (() => {
      let _record = ctx.doc;
      return new Document(blocks, _record.links, _record.footnotes);
    })(),
    ctx.nest,
  );
}

export function advance_pos(ctx, pos) {
  return new Context(
    ctx.cache,
    $parser.update_pos(ctx.state, pos),
    ctx.stack,
    ctx.doc,
    ctx.nest,
  );
}

export function advance_line(ctx) {
  return new Context(
    ctx.cache,
    $parser.advance_line(ctx.state),
    ctx.stack,
    ctx.doc,
    ctx.nest,
  );
}

export function advance_line_with_blocks(ctx, blocks) {
  return new Context(
    ctx.cache,
    $parser.advance_line(ctx.state),
    ctx.stack,
    (() => {
      let _record = ctx.doc;
      return new Document(blocks, _record.links, _record.footnotes);
    })(),
    ctx.nest,
  );
}

export function with_state(ctx, raw) {
  return new Context(
    ctx.cache,
    $parser.new_state(raw, ctx.cache.sp_line),
    ctx.stack,
    ctx.doc,
    ctx.nest,
  );
}

export function with_state_reset_blocks(ctx, raw) {
  return new Context(
    ctx.cache,
    $parser.new_state(raw, ctx.cache.sp_line),
    toList([]),
    (() => {
      let _record = ctx.doc;
      return new Document(toList([]), _record.links, _record.footnotes);
    })(),
    toList([]),
  );
}

/**
 * Returns a Context with links and footnotes merged
 * from _other_.
 */
export function merge(ctx, other, blocks) {
  return new Context(
    ctx.cache,
    ctx.state,
    ctx.stack,
    new Document(blocks, other.doc.links, other.doc.footnotes),
    ctx.nest,
  );
}
