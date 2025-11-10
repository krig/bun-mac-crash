import * as $int from "../../../gleam_stdlib/gleam/int.mjs";
import { CustomType as $CustomType } from "../../gleam.mjs";

export class ParseError extends $CustomType {
  constructor(message, line, column, context) {
    super();
    this.message = message;
    this.line = line;
    this.column = column;
    this.context = context;
  }
}
export const ParseError$ParseError = (message, line, column, context) =>
  new ParseError(message, line, column, context);
export const ParseError$isParseError = (value) => value instanceof ParseError;
export const ParseError$ParseError$message = (value) => value.message;
export const ParseError$ParseError$0 = (value) => value.message;
export const ParseError$ParseError$line = (value) => value.line;
export const ParseError$ParseError$1 = (value) => value.line;
export const ParseError$ParseError$column = (value) => value.column;
export const ParseError$ParseError$2 = (value) => value.column;
export const ParseError$ParseError$context = (value) => value.context;
export const ParseError$ParseError$3 = (value) => value.context;

export function error_string(err) {
  return (((((err.context + " (") + $int.to_string(err.line)) + ":") + $int.to_string(
    err.column,
  )) + "): ") + err.message;
}
