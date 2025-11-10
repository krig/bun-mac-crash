import * as $regexp from "../../../gleam_regexp/gleam/regexp.mjs";
import { check } from "../../../gleam_regexp/gleam/regexp.mjs";
import * as $bool from "../../../gleam_stdlib/gleam/bool.mjs";
import { guard } from "../../../gleam_stdlib/gleam/bool.mjs";
import * as $string from "../../../gleam_stdlib/gleam/string.mjs";
import * as $splitter from "../../../splitter/splitter.mjs";
import { Ok, toList, CustomType as $CustomType, makeError } from "../../gleam.mjs";
import * as $util from "../../mork/internal/util.mjs";

const FILEPATH = "src/mork/internal/cache.gleam";

export class Cache extends $CustomType {
  constructor(atx_heading_empty, atx_heading_tail, setext_h1, setext_h2, open_tag, close_tag, is_html_block_start, is_paragraph_continuation_text, is_a_html_tag, starts_with_ws, ends_with_ws, starts_with_p, ends_with_p, html_1_start, html_1_end, html_2_start, html_3_start, sp_hspace, sp_line, sp_scheme, sp_semi, sp_question, sp_escape, sp_html_escape, sp_dot_paren, sp_tag, sp_lbrbescn, sp_link_dest, sp_inline, sp_link_label, sp_link_title, sp_link_dest_tag, sp_1backquote) {
    super();
    this.atx_heading_empty = atx_heading_empty;
    this.atx_heading_tail = atx_heading_tail;
    this.setext_h1 = setext_h1;
    this.setext_h2 = setext_h2;
    this.open_tag = open_tag;
    this.close_tag = close_tag;
    this.is_html_block_start = is_html_block_start;
    this.is_paragraph_continuation_text = is_paragraph_continuation_text;
    this.is_a_html_tag = is_a_html_tag;
    this.starts_with_ws = starts_with_ws;
    this.ends_with_ws = ends_with_ws;
    this.starts_with_p = starts_with_p;
    this.ends_with_p = ends_with_p;
    this.html_1_start = html_1_start;
    this.html_1_end = html_1_end;
    this.html_2_start = html_2_start;
    this.html_3_start = html_3_start;
    this.sp_hspace = sp_hspace;
    this.sp_line = sp_line;
    this.sp_scheme = sp_scheme;
    this.sp_semi = sp_semi;
    this.sp_question = sp_question;
    this.sp_escape = sp_escape;
    this.sp_html_escape = sp_html_escape;
    this.sp_dot_paren = sp_dot_paren;
    this.sp_tag = sp_tag;
    this.sp_lbrbescn = sp_lbrbescn;
    this.sp_link_dest = sp_link_dest;
    this.sp_inline = sp_inline;
    this.sp_link_label = sp_link_label;
    this.sp_link_title = sp_link_title;
    this.sp_link_dest_tag = sp_link_dest_tag;
    this.sp_1backquote = sp_1backquote;
  }
}
export const Cache$Cache = (atx_heading_empty, atx_heading_tail, setext_h1, setext_h2, open_tag, close_tag, is_html_block_start, is_paragraph_continuation_text, is_a_html_tag, starts_with_ws, ends_with_ws, starts_with_p, ends_with_p, html_1_start, html_1_end, html_2_start, html_3_start, sp_hspace, sp_line, sp_scheme, sp_semi, sp_question, sp_escape, sp_html_escape, sp_dot_paren, sp_tag, sp_lbrbescn, sp_link_dest, sp_inline, sp_link_label, sp_link_title, sp_link_dest_tag, sp_1backquote) =>
  new Cache(atx_heading_empty,
  atx_heading_tail,
  setext_h1,
  setext_h2,
  open_tag,
  close_tag,
  is_html_block_start,
  is_paragraph_continuation_text,
  is_a_html_tag,
  starts_with_ws,
  ends_with_ws,
  starts_with_p,
  ends_with_p,
  html_1_start,
  html_1_end,
  html_2_start,
  html_3_start,
  sp_hspace,
  sp_line,
  sp_scheme,
  sp_semi,
  sp_question,
  sp_escape,
  sp_html_escape,
  sp_dot_paren,
  sp_tag,
  sp_lbrbescn,
  sp_link_dest,
  sp_inline,
  sp_link_label,
  sp_link_title,
  sp_link_dest_tag,
  sp_1backquote);
export const Cache$isCache = (value) => value instanceof Cache;
export const Cache$Cache$atx_heading_empty = (value) => value.atx_heading_empty;
export const Cache$Cache$0 = (value) => value.atx_heading_empty;
export const Cache$Cache$atx_heading_tail = (value) => value.atx_heading_tail;
export const Cache$Cache$1 = (value) => value.atx_heading_tail;
export const Cache$Cache$setext_h1 = (value) => value.setext_h1;
export const Cache$Cache$2 = (value) => value.setext_h1;
export const Cache$Cache$setext_h2 = (value) => value.setext_h2;
export const Cache$Cache$3 = (value) => value.setext_h2;
export const Cache$Cache$open_tag = (value) => value.open_tag;
export const Cache$Cache$4 = (value) => value.open_tag;
export const Cache$Cache$close_tag = (value) => value.close_tag;
export const Cache$Cache$5 = (value) => value.close_tag;
export const Cache$Cache$is_html_block_start = (value) =>
  value.is_html_block_start;
export const Cache$Cache$6 = (value) => value.is_html_block_start;
export const Cache$Cache$is_paragraph_continuation_text = (value) =>
  value.is_paragraph_continuation_text;
export const Cache$Cache$7 = (value) => value.is_paragraph_continuation_text;
export const Cache$Cache$is_a_html_tag = (value) => value.is_a_html_tag;
export const Cache$Cache$8 = (value) => value.is_a_html_tag;
export const Cache$Cache$starts_with_ws = (value) => value.starts_with_ws;
export const Cache$Cache$9 = (value) => value.starts_with_ws;
export const Cache$Cache$ends_with_ws = (value) => value.ends_with_ws;
export const Cache$Cache$10 = (value) => value.ends_with_ws;
export const Cache$Cache$starts_with_p = (value) => value.starts_with_p;
export const Cache$Cache$11 = (value) => value.starts_with_p;
export const Cache$Cache$ends_with_p = (value) => value.ends_with_p;
export const Cache$Cache$12 = (value) => value.ends_with_p;
export const Cache$Cache$html_1_start = (value) => value.html_1_start;
export const Cache$Cache$13 = (value) => value.html_1_start;
export const Cache$Cache$html_1_end = (value) => value.html_1_end;
export const Cache$Cache$14 = (value) => value.html_1_end;
export const Cache$Cache$html_2_start = (value) => value.html_2_start;
export const Cache$Cache$15 = (value) => value.html_2_start;
export const Cache$Cache$html_3_start = (value) => value.html_3_start;
export const Cache$Cache$16 = (value) => value.html_3_start;
export const Cache$Cache$sp_hspace = (value) => value.sp_hspace;
export const Cache$Cache$17 = (value) => value.sp_hspace;
export const Cache$Cache$sp_line = (value) => value.sp_line;
export const Cache$Cache$18 = (value) => value.sp_line;
export const Cache$Cache$sp_scheme = (value) => value.sp_scheme;
export const Cache$Cache$19 = (value) => value.sp_scheme;
export const Cache$Cache$sp_semi = (value) => value.sp_semi;
export const Cache$Cache$20 = (value) => value.sp_semi;
export const Cache$Cache$sp_question = (value) => value.sp_question;
export const Cache$Cache$21 = (value) => value.sp_question;
export const Cache$Cache$sp_escape = (value) => value.sp_escape;
export const Cache$Cache$22 = (value) => value.sp_escape;
export const Cache$Cache$sp_html_escape = (value) => value.sp_html_escape;
export const Cache$Cache$23 = (value) => value.sp_html_escape;
export const Cache$Cache$sp_dot_paren = (value) => value.sp_dot_paren;
export const Cache$Cache$24 = (value) => value.sp_dot_paren;
export const Cache$Cache$sp_tag = (value) => value.sp_tag;
export const Cache$Cache$25 = (value) => value.sp_tag;
export const Cache$Cache$sp_lbrbescn = (value) => value.sp_lbrbescn;
export const Cache$Cache$26 = (value) => value.sp_lbrbescn;
export const Cache$Cache$sp_link_dest = (value) => value.sp_link_dest;
export const Cache$Cache$27 = (value) => value.sp_link_dest;
export const Cache$Cache$sp_inline = (value) => value.sp_inline;
export const Cache$Cache$28 = (value) => value.sp_inline;
export const Cache$Cache$sp_link_label = (value) => value.sp_link_label;
export const Cache$Cache$29 = (value) => value.sp_link_label;
export const Cache$Cache$sp_link_title = (value) => value.sp_link_title;
export const Cache$Cache$30 = (value) => value.sp_link_title;
export const Cache$Cache$sp_link_dest_tag = (value) => value.sp_link_dest_tag;
export const Cache$Cache$31 = (value) => value.sp_link_dest_tag;
export const Cache$Cache$sp_1backquote = (value) => value.sp_1backquote;
export const Cache$Cache$32 = (value) => value.sp_1backquote;

function re_from_string(re) {
  let $ = $regexp.from_string(re);
  let re$1;
  if ($ instanceof Ok) {
    re$1 = $[0];
  } else {
    throw makeError(
      "let_assert",
      FILEPATH,
      "mork/internal/cache",
      132,
      "re_from_string",
      "Pattern match failed, no pattern matched the value.",
      {
        value: $,
        start: 4387,
        end: 4429,
        pattern_start: 4398,
        pattern_end: 4404
      }
    )
  }
  return re$1;
}

function re_from_string_i(re) {
  let opt = new $regexp.Options(true, false);
  let $ = $regexp.compile(re, opt);
  let re$1;
  if ($ instanceof Ok) {
    re$1 = $[0];
  } else {
    throw makeError(
      "let_assert",
      FILEPATH,
      "mork/internal/cache",
      138,
      "re_from_string_i",
      "Pattern match failed, no pattern matched the value.",
      {
        value: $,
        start: 4544,
        end: 4587,
        pattern_start: 4555,
        pattern_end: 4561
      }
    )
  }
  return re$1;
}

function make_is_html_block_start(is_a_html_tag) {
  let re2 = re_from_string("^<![A-Za-z]");
  let re1 = re_from_string_i(
    "^<(?:pre|script|style|textarea)(?:(?:[ \\t>]$)|$)",
  );
  let re3 = re_from_string_i(
    "^<\\/?(?:address|article|aside|base|basefont|blockquote|body|caption|center|col|colgroup|dd|details|dialog|dir|div|dl|dt|fieldset|figcaption|figure|footer|form|frame|frameset|h1|h2|h3|h4|h5|h6|head|header|hr|html|iframe|legend|li|link|main|menu|menuitem|nav|noframes|ol|optgroup|option|p|param|search|section|summary|table|tbody|td|tfoot|th|thead|title|tr|track|ul)(?:(?:[ \\t>])|$|\\/>)",
  );
  return (line, inc_type_7) => {
    let line$1 = $util.drop_indent(line, 3);
    return guard(
      !$string.starts_with(line$1, "<"),
      false,
      () => {
        return guard(
          $string.starts_with(line$1, "<!--"),
          true,
          () => {
            return guard(
              $string.starts_with(line$1, "<?"),
              true,
              () => {
                return guard(
                  $string.starts_with(line$1, "<![CDATA["),
                  true,
                  () => {
                    return guard(
                      $regexp.check(re2, line$1),
                      true,
                      () => {
                        return guard(
                          $regexp.check(re1, line$1),
                          true,
                          () => {
                            return guard(
                              $regexp.check(re3, line$1),
                              true,
                              () => {
                                if (inc_type_7) {
                                  return is_a_html_tag(line$1, true, false);
                                } else {
                                  return inc_type_7;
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
  };
}

function make_is_paragraph_continuation_text(is_html_block, sp_dot_paren) {
  let $ = $regexp.from_string("^[ ]{0,2}([ ]?\\*[ \\t]?){3,}[ \\t\\*]*$");
  let re_hr_1;
  if ($ instanceof Ok) {
    re_hr_1 = $[0];
  } else {
    throw makeError(
      "let_assert",
      FILEPATH,
      "mork/internal/cache",
      216,
      "make_is_paragraph_continuation_text",
      "Pattern match failed, no pattern matched the value.",
      {
        value: $,
        start: 7300,
        end: 7391,
        pattern_start: 7311,
        pattern_end: 7322
      }
    )
  }
  let $1 = $regexp.from_string("^[ ]{0,2}([ ]?-[ \\t]?){3,}[ \\t-]*$");
  let re_hr_2;
  if ($1 instanceof Ok) {
    re_hr_2 = $1[0];
  } else {
    throw makeError(
      "let_assert",
      FILEPATH,
      "mork/internal/cache",
      218,
      "make_is_paragraph_continuation_text",
      "Pattern match failed, no pattern matched the value.",
      {
        value: $1,
        start: 7394,
        end: 7481,
        pattern_start: 7405,
        pattern_end: 7416
      }
    )
  }
  let $2 = $regexp.from_string("^[ ]{0,2}([ ]?_[ \\t]?){3,}[ \\t_]*$");
  let re_hr_3;
  if ($2 instanceof Ok) {
    re_hr_3 = $2[0];
  } else {
    throw makeError(
      "let_assert",
      FILEPATH,
      "mork/internal/cache",
      220,
      "make_is_paragraph_continuation_text",
      "Pattern match failed, no pattern matched the value.",
      {
        value: $2,
        start: 7484,
        end: 7571,
        pattern_start: 7495,
        pattern_end: 7506
      }
    )
  }
  let $3 = $regexp.from_string("^([`]{3,}|[~]{3,})[ \\t]*(.*)$");
  let re_fenced;
  if ($3 instanceof Ok) {
    re_fenced = $3[0];
  } else {
    throw makeError(
      "let_assert",
      FILEPATH,
      "mork/internal/cache",
      222,
      "make_is_paragraph_continuation_text",
      "Pattern match failed, no pattern matched the value.",
      {
        value: $3,
        start: 7574,
        end: 7657,
        pattern_start: 7585,
        pattern_end: 7598
      }
    )
  }
  let $4 = $regexp.from_string("^(#{1,6})[ \\t]+(.+)[ \\t]*#*$");
  let re_h_atx;
  if ($4 instanceof Ok) {
    re_h_atx = $4[0];
  } else {
    throw makeError(
      "let_assert",
      FILEPATH,
      "mork/internal/cache",
      224,
      "make_is_paragraph_continuation_text",
      "Pattern match failed, no pattern matched the value.",
      {
        value: $4,
        start: 7660,
        end: 7738,
        pattern_start: 7671,
        pattern_end: 7683
      }
    )
  }
  return (line) => {
    return guard(
      $util.is_blank(line),
      false,
      () => {
        return guard(
          $regexp.check(re_hr_1, line),
          false,
          () => {
            return guard(
              $regexp.check(re_hr_2, line),
              false,
              () => {
                return guard(
                  $regexp.check(re_hr_3, line),
                  false,
                  () => {
                    let line$1 = $util.drop_3_spaces(line);
                    return guard(
                      $regexp.check(re_fenced, line$1),
                      false,
                      () => {
                        let $5 = $regexp.from_string(
                          "^([-]|\\+|\\*)(?:[ ]|\\t)",
                        );
                        let re_list_1;
                        if ($5 instanceof Ok) {
                          re_list_1 = $5[0];
                        } else {
                          throw makeError(
                            "let_assert",
                            FILEPATH,
                            "mork/internal/cache",
                            237,
                            "make_is_paragraph_continuation_text",
                            "Pattern match failed, no pattern matched the value.",
                            {
                              value: $5,
                              start: 8281,
                              end: 8355,
                              pattern_start: 8292,
                              pattern_end: 8305
                            }
                          )
                        }
                        return guard(
                          $regexp.check(re_list_1, line$1),
                          false,
                          () => {
                            return guard(
                              $regexp.check(re_h_atx, line$1),
                              false,
                              () => {
                                return guard(
                                  is_html_block(line$1, false),
                                  false,
                                  () => {
                                    let $6 = $util.parse_ordinal_item(
                                      sp_dot_paren,
                                      line$1,
                                    );
                                    if ($6 instanceof Ok) {
                                      let ord = $6[0][2];
                                      return ord !== 1;
                                    } else {
                                      return true;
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
  };
}

const punctuation = "[!\"#$%&'()*+,\\-./:;<=>?@\\[\\]\\\\^_`{|}~\\p{P}\\p{S}]";

const tag_name = "[A-Za-z][A-Za-z0-9-]*";

const attribute_name = "[a-zA-Z_:][a-zA-Z0-9:._-]*";

const unquoted_value = "[^\"'=<>`\\x00-\\x20]+";

const singlequoted_value = "'[^']*'";

const doublequoted_value = "\"[^\"]*\"";

const attribute_value = "(?:" + unquoted_value + "|" + singlequoted_value + "|" + doublequoted_value + ")";

const attribute_value_spec = "(?:" + "\\s*=" + "\\s*" + attribute_value + ")";

const attribute = "(?:" + "\\s+" + attribute_name + attribute_value_spec + "?)";

function make_is_a_html_tag() {
  return (in$, anchor_start, anchor_end) => {
    let s = "^[ ]{0,3}";
    let e = "$";
    let $ = $regexp.from_string(
      ((("<" + tag_name) + attribute) + "*") + "\\s*/?>",
    );
    let open_tag;
    if ($ instanceof Ok) {
      open_tag = $[0];
    } else {
      throw makeError(
        "let_assert",
        FILEPATH,
        "mork/internal/cache",
        256,
        "make_is_a_html_tag",
        "Pattern match failed, no pattern matched the value.",
        {
          value: $,
          start: 8868,
          end: 8968,
          pattern_start: 8879,
          pattern_end: 8891
        }
      )
    }
    let $1 = $regexp.from_string(
      ((((s + "<") + tag_name) + attribute) + "*") + "\\s*/?>",
    );
    let open_tag_s;
    if ($1 instanceof Ok) {
      open_tag_s = $1[0];
    } else {
      throw makeError(
        "let_assert",
        FILEPATH,
        "mork/internal/cache",
        258,
        "make_is_a_html_tag",
        "Pattern match failed, no pattern matched the value.",
        {
          value: $1,
          start: 8973,
          end: 9080,
          pattern_start: 8984,
          pattern_end: 8998
        }
      )
    }
    let $2 = $regexp.from_string(
      (((("<" + tag_name) + attribute) + "*") + "\\s*/?>") + e,
    );
    let open_tag_e;
    if ($2 instanceof Ok) {
      open_tag_e = $2[0];
    } else {
      throw makeError(
        "let_assert",
        FILEPATH,
        "mork/internal/cache",
        260,
        "make_is_a_html_tag",
        "Pattern match failed, no pattern matched the value.",
        {
          value: $2,
          start: 9085,
          end: 9192,
          pattern_start: 9096,
          pattern_end: 9110
        }
      )
    }
    let $3 = $regexp.from_string(
      (((((s + "<") + tag_name) + attribute) + "*") + "\\s*/?>") + e,
    );
    let open_tag_se;
    if ($3 instanceof Ok) {
      open_tag_se = $3[0];
    } else {
      throw makeError(
        "let_assert",
        FILEPATH,
        "mork/internal/cache",
        262,
        "make_is_a_html_tag",
        "Pattern match failed, no pattern matched the value.",
        {
          value: $3,
          start: 9197,
          end: 9327,
          pattern_start: 9208,
          pattern_end: 9223
        }
      )
    }
    let $4 = $regexp.from_string(("</" + tag_name) + "\\s*[>]");
    let close_tag;
    if ($4 instanceof Ok) {
      close_tag = $4[0];
    } else {
      throw makeError(
        "let_assert",
        FILEPATH,
        "mork/internal/cache",
        266,
        "make_is_a_html_tag",
        "Pattern match failed, no pattern matched the value.",
        {
          value: $4,
          start: 9332,
          end: 9408,
          pattern_start: 9343,
          pattern_end: 9356
        }
      )
    }
    let $5 = $regexp.from_string(((s + "</") + tag_name) + "\\s*[>]");
    let close_tag_s;
    if ($5 instanceof Ok) {
      close_tag_s = $5[0];
    } else {
      throw makeError(
        "let_assert",
        FILEPATH,
        "mork/internal/cache",
        267,
        "make_is_a_html_tag",
        "Pattern match failed, no pattern matched the value.",
        {
          value: $5,
          start: 9413,
          end: 9502,
          pattern_start: 9424,
          pattern_end: 9439
        }
      )
    }
    let $6 = $regexp.from_string((("</" + tag_name) + "\\s*[>]") + e);
    let close_tag_e;
    if ($6 instanceof Ok) {
      close_tag_e = $6[0];
    } else {
      throw makeError(
        "let_assert",
        FILEPATH,
        "mork/internal/cache",
        269,
        "make_is_a_html_tag",
        "Pattern match failed, no pattern matched the value.",
        {
          value: $6,
          start: 9507,
          end: 9596,
          pattern_start: 9518,
          pattern_end: 9533
        }
      )
    }
    let $7 = $regexp.from_string((((s + "</") + tag_name) + "\\s*[>]") + e);
    let close_tag_se;
    if ($7 instanceof Ok) {
      close_tag_se = $7[0];
    } else {
      throw makeError(
        "let_assert",
        FILEPATH,
        "mork/internal/cache",
        271,
        "make_is_a_html_tag",
        "Pattern match failed, no pattern matched the value.",
        {
          value: $7,
          start: 9601,
          end: 9696,
          pattern_start: 9612,
          pattern_end: 9628
        }
      )
    }
    if (anchor_start) {
      if (anchor_end) {
        return check(open_tag_se, in$) || check(close_tag_se, in$);
      } else {
        return check(open_tag_s, in$) || check(close_tag_s, in$);
      }
    } else {
      if (anchor_end) {
        return check(open_tag_e, in$) || check(close_tag_e, in$);
      } else {
        return check(open_tag, in$) || check(close_tag, in$);
      }
    }
  };
}

export function new$() {
  let sp_dot_paren = $splitter.new$(toList([".", ")"]));
  let is_a_html_tag = make_is_a_html_tag();
  let is_html_block_start = make_is_html_block_start(is_a_html_tag);
  let is_pct = make_is_paragraph_continuation_text(
    is_html_block_start,
    sp_dot_paren,
  );
  let re_starts_with_ws = re_from_string("^\\s");
  let re_ends_with_ws = re_from_string("\\s$");
  let re_starts_with_p = re_from_string("^" + punctuation);
  let re_ends_with_p = re_from_string(punctuation + "$");
  let starts_with_ws = (s) => {
    return guard(
      s === "",
      true,
      () => { return $regexp.check(re_starts_with_ws, s); },
    );
  };
  let ends_with_ws = (s) => {
    return guard(
      s === "",
      true,
      () => { return $regexp.check(re_ends_with_ws, s); },
    );
  };
  let starts_with_p = (s) => { return $regexp.check(re_starts_with_p, s); };
  let ends_with_p = (s) => { return $regexp.check(re_ends_with_p, s); };
  let html_1_start = re_from_string_i(
    "^<(?:pre|script|style|textarea)(?:(?:[ \\t>])|$)",
  );
  let html_1_end = re_from_string_i("<\\/(?:pre|script|style|textarea)>");
  let html_2_start = re_from_string_i(
    "^<\\/?(?:address|article|aside|base|basefont|blockquote|body|caption|center|col|colgroup|dd|details|dialog|dir|div|dl|dt|fieldset|figcaption|figure|footer|form|frame|frameset|h1|h2|h3|h4|h5|h6|head|header|hr|html|iframe|legend|li|link|main|menu|menuitem|nav|noframes|ol|optgroup|option|p|param|search|section|summary|table|tbody|td|tfoot|th|thead|title|tr|track|ul)(?:(?:[ \\t>])|$|\\/>)",
  );
  let html_3_start = re_from_string("^<![A-Za-z]");
  return new Cache(
    re_from_string("^#+[ \\t]*$"),
    re_from_string("[ \\t]+#+[ \\t]*$"),
    re_from_string("^[ ]{0,3}=+[ \\t]*$"),
    re_from_string("^[ ]{0,3}-+[ \\t]*$"),
    re_from_string(((("<" + tag_name) + attribute) + "*") + "\\s/?>"),
    re_from_string(((("</" + tag_name) + attribute) + "*") + "\\s/?>"),
    is_html_block_start,
    is_pct,
    is_a_html_tag,
    starts_with_ws,
    ends_with_ws,
    starts_with_p,
    ends_with_p,
    html_1_start,
    html_1_end,
    html_2_start,
    html_3_start,
    $splitter.new$(toList([" ", "\t"])),
    $splitter.new$(toList(["\n", "\r\n"])),
    $splitter.new$(toList(["://", ":"])),
    $splitter.new$(toList([";"])),
    $splitter.new$(toList(["?"])),
    $splitter.new$(toList(["\\"])),
    $splitter.new$(toList(["\\", "&", "<", ">", "\""])),
    sp_dot_paren,
    $splitter.new$(toList([">", "\\", "\"", "'"])),
    $splitter.new$(toList(["[", "]", "\\", "\n"])),
    $splitter.new$(toList(["\\", " ", "\t", ")", "(", "\n"])),
    $splitter.new$(
      toList([
        "\\",
        "*",
        "_",
        "![",
        "[^",
        "[",
        "`",
        "<",
        ">",
        "&",
        "\"",
        "\n",
        "]",
      ]),
    ),
    $splitter.new$(toList(["\\", "[", "]"])),
    $splitter.new$(toList(["\\", "\"", "'", "(", ")", "\n"])),
    $splitter.new$(toList(["\\", "\n", "<", ">"])),
    $splitter.new$(toList(["`"])),
  );
}
