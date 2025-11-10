import * as $argv from "../argv/argv.mjs";
import * as $ansi from "../gleam_community_ansi/gleam_community/ansi.mjs";
import * as $io from "../gleam_stdlib/gleam/io.mjs";
import * as $string from "../gleam_stdlib/gleam/string.mjs";
import * as $mork from "../mork/mork.mjs";
import * as $simplifile from "../simplifile/simplifile.mjs";
import { Enoent } from "../simplifile/simplifile.mjs";
import { Ok, Empty as $Empty } from "./gleam.mjs";

/**
 * Print usage information to stderr.
 * 
 * @ignore
 */
function usage() {
  $io.print_error("mork cli\n\n");
  $io.print_error(
    $ansi.bold($ansi.magenta("Usage: gleam run -m cli MARKDOWN\n\n")),
  );
  $io.print_error("Parses MARKDOWN as a markdown file and writes\n");
  $io.print_error("the resulting HTML to standard out.\n\n");
  $io.print_error("Arguments:\n");
  return $io.print_error("  MARKDOWN\t\tA markdown file.\n\n");
}

/**
 * This example makes mork usable as a
 * command line utility by running
 *
 * ```sh
 * gleam run -m cli FILE
 * ```
 *
 * To convert a Markdown file to HTML, run
 * `gleam run -m cli example.md`.
 * By default, this writes the HTML directly
 * to standard out.
 */
export function main() {
  let args = $argv.load().arguments;
  if (args instanceof $Empty) {
    return usage();
  } else {
    let $ = args.tail;
    if ($ instanceof $Empty) {
      let filename = args.head;
      let $1 = $simplifile.read(filename);
      if ($1 instanceof Ok) {
        let markdown = $1[0];
        let _pipe = markdown;
        let _pipe$1 = $mork.parse(_pipe);
        let _pipe$2 = $mork.to_html(_pipe$1);
        return $io.println(_pipe$2);
      } else {
        let $2 = $1[0];
        if ($2 instanceof Enoent) {
          usage();
          return $io.print_error(
            $ansi.red(("File not found: " + $string.inspect(filename)) + "\n"),
          );
        } else {
          let err = $2;
          usage();
          return $io.print_error(
            $ansi.red(
              ((("Error reading " + $string.inspect(filename)) + ": ") + $string.inspect(
                err,
              )) + "\n",
            ),
          );
        }
      }
    } else {
      return usage();
    }
  }
}
