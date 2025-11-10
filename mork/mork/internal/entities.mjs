import { Ok, Error } from "../../gleam.mjs";

export function resolve(entity) {
  if (entity === "AElig") {
    return new Ok("\u{0000c6}");
  } else if (entity === "AMP") {
    return new Ok("\u{000026}");
  } else if (entity === "Aacute") {
    return new Ok("\u{0000c1}");
  } else if (entity === "Abreve") {
    return new Ok("\u{000102}");
  } else if (entity === "Acirc") {
    return new Ok("\u{0000c2}");
  } else if (entity === "Acy") {
    return new Ok("\u{000410}");
  } else if (entity === "Afr") {
    return new Ok("\u{01d504}");
  } else if (entity === "Agrave") {
    return new Ok("\u{0000c0}");
  } else if (entity === "Alpha") {
    return new Ok("\u{000391}");
  } else if (entity === "Amacr") {
    return new Ok("\u{000100}");
  } else if (entity === "And") {
    return new Ok("\u{002a53}");
  } else if (entity === "Aogon") {
    return new Ok("\u{000104}");
  } else if (entity === "Aopf") {
    return new Ok("\u{01d538}");
  } else if (entity === "ApplyFunction") {
    return new Ok("\u{002061}");
  } else if (entity === "Aring") {
    return new Ok("\u{0000c5}");
  } else if (entity === "Ascr") {
    return new Ok("\u{01d49c}");
  } else if (entity === "Assign") {
    return new Ok("\u{002254}");
  } else if (entity === "Atilde") {
    return new Ok("\u{0000c3}");
  } else if (entity === "Auml") {
    return new Ok("\u{0000c4}");
  } else if (entity === "Backslash") {
    return new Ok("\u{002216}");
  } else if (entity === "Barv") {
    return new Ok("\u{002ae7}");
  } else if (entity === "Barwed") {
    return new Ok("\u{002306}");
  } else if (entity === "Bcy") {
    return new Ok("\u{000411}");
  } else if (entity === "Because") {
    return new Ok("\u{002235}");
  } else if (entity === "Bernoullis") {
    return new Ok("\u{00212c}");
  } else if (entity === "Beta") {
    return new Ok("\u{000392}");
  } else if (entity === "Bfr") {
    return new Ok("\u{01d505}");
  } else if (entity === "Bopf") {
    return new Ok("\u{01d539}");
  } else if (entity === "Breve") {
    return new Ok("\u{0002d8}");
  } else if (entity === "Bscr") {
    return new Ok("\u{00212c}");
  } else if (entity === "Bumpeq") {
    return new Ok("\u{00224e}");
  } else if (entity === "CHcy") {
    return new Ok("\u{000427}");
  } else if (entity === "COPY") {
    return new Ok("\u{0000a9}");
  } else if (entity === "Cacute") {
    return new Ok("\u{000106}");
  } else if (entity === "Cap") {
    return new Ok("\u{0022d2}");
  } else if (entity === "CapitalDifferentialD") {
    return new Ok("\u{002145}");
  } else if (entity === "Cayleys") {
    return new Ok("\u{00212d}");
  } else if (entity === "Ccaron") {
    return new Ok("\u{00010c}");
  } else if (entity === "Ccedil") {
    return new Ok("\u{0000c7}");
  } else if (entity === "Ccirc") {
    return new Ok("\u{000108}");
  } else if (entity === "Cconint") {
    return new Ok("\u{002230}");
  } else if (entity === "Cdot") {
    return new Ok("\u{00010a}");
  } else if (entity === "Cedilla") {
    return new Ok("\u{0000b8}");
  } else if (entity === "CenterDot") {
    return new Ok("\u{0000b7}");
  } else if (entity === "Cfr") {
    return new Ok("\u{00212d}");
  } else if (entity === "Chi") {
    return new Ok("\u{0003a7}");
  } else if (entity === "CircleDot") {
    return new Ok("\u{002299}");
  } else if (entity === "CircleMinus") {
    return new Ok("\u{002296}");
  } else if (entity === "CirclePlus") {
    return new Ok("\u{002295}");
  } else if (entity === "CircleTimes") {
    return new Ok("\u{002297}");
  } else if (entity === "ClockwiseContourIntegral") {
    return new Ok("\u{002232}");
  } else if (entity === "CloseCurlyDoubleQuote") {
    return new Ok("\u{00201d}");
  } else if (entity === "CloseCurlyQuote") {
    return new Ok("\u{002019}");
  } else if (entity === "Colon") {
    return new Ok("\u{002237}");
  } else if (entity === "Colone") {
    return new Ok("\u{002a74}");
  } else if (entity === "Congruent") {
    return new Ok("\u{002261}");
  } else if (entity === "Conint") {
    return new Ok("\u{00222f}");
  } else if (entity === "ContourIntegral") {
    return new Ok("\u{00222e}");
  } else if (entity === "Copf") {
    return new Ok("\u{002102}");
  } else if (entity === "Coproduct") {
    return new Ok("\u{002210}");
  } else if (entity === "CounterClockwiseContourIntegral") {
    return new Ok("\u{002233}");
  } else if (entity === "Cross") {
    return new Ok("\u{002a2f}");
  } else if (entity === "Cscr") {
    return new Ok("\u{01d49e}");
  } else if (entity === "Cup") {
    return new Ok("\u{0022d3}");
  } else if (entity === "CupCap") {
    return new Ok("\u{00224d}");
  } else if (entity === "DD") {
    return new Ok("\u{002145}");
  } else if (entity === "DDotrahd") {
    return new Ok("\u{002911}");
  } else if (entity === "DJcy") {
    return new Ok("\u{000402}");
  } else if (entity === "DScy") {
    return new Ok("\u{000405}");
  } else if (entity === "DZcy") {
    return new Ok("\u{00040f}");
  } else if (entity === "Dagger") {
    return new Ok("\u{002021}");
  } else if (entity === "Darr") {
    return new Ok("\u{0021a1}");
  } else if (entity === "Dashv") {
    return new Ok("\u{002ae4}");
  } else if (entity === "Dcaron") {
    return new Ok("\u{00010e}");
  } else if (entity === "Dcy") {
    return new Ok("\u{000414}");
  } else if (entity === "Del") {
    return new Ok("\u{002207}");
  } else if (entity === "Delta") {
    return new Ok("\u{000394}");
  } else if (entity === "Dfr") {
    return new Ok("\u{01d507}");
  } else if (entity === "DiacriticalAcute") {
    return new Ok("\u{0000b4}");
  } else if (entity === "DiacriticalDot") {
    return new Ok("\u{0002d9}");
  } else if (entity === "DiacriticalDoubleAcute") {
    return new Ok("\u{0002dd}");
  } else if (entity === "DiacriticalGrave") {
    return new Ok("\u{000060}");
  } else if (entity === "DiacriticalTilde") {
    return new Ok("\u{0002dc}");
  } else if (entity === "Diamond") {
    return new Ok("\u{0022c4}");
  } else if (entity === "DifferentialD") {
    return new Ok("\u{002146}");
  } else if (entity === "Dopf") {
    return new Ok("\u{01d53b}");
  } else if (entity === "Dot") {
    return new Ok("\u{0000a8}");
  } else if (entity === "DotDot") {
    return new Ok("\u{0020dc}");
  } else if (entity === "DotEqual") {
    return new Ok("\u{002250}");
  } else if (entity === "DoubleContourIntegral") {
    return new Ok("\u{00222f}");
  } else if (entity === "DoubleDot") {
    return new Ok("\u{0000a8}");
  } else if (entity === "DoubleDownArrow") {
    return new Ok("\u{0021d3}");
  } else if (entity === "DoubleLeftArrow") {
    return new Ok("\u{0021d0}");
  } else if (entity === "DoubleLeftRightArrow") {
    return new Ok("\u{0021d4}");
  } else if (entity === "DoubleLeftTee") {
    return new Ok("\u{002ae4}");
  } else if (entity === "DoubleLongLeftArrow") {
    return new Ok("\u{0027f8}");
  } else if (entity === "DoubleLongLeftRightArrow") {
    return new Ok("\u{0027fa}");
  } else if (entity === "DoubleLongRightArrow") {
    return new Ok("\u{0027f9}");
  } else if (entity === "DoubleRightArrow") {
    return new Ok("\u{0021d2}");
  } else if (entity === "DoubleRightTee") {
    return new Ok("\u{0022a8}");
  } else if (entity === "DoubleUpArrow") {
    return new Ok("\u{0021d1}");
  } else if (entity === "DoubleUpDownArrow") {
    return new Ok("\u{0021d5}");
  } else if (entity === "DoubleVerticalBar") {
    return new Ok("\u{002225}");
  } else if (entity === "DownArrow") {
    return new Ok("\u{002193}");
  } else if (entity === "DownArrowBar") {
    return new Ok("\u{002913}");
  } else if (entity === "DownArrowUpArrow") {
    return new Ok("\u{0021f5}");
  } else if (entity === "DownBreve") {
    return new Ok("\u{000311}");
  } else if (entity === "DownLeftRightVector") {
    return new Ok("\u{002950}");
  } else if (entity === "DownLeftTeeVector") {
    return new Ok("\u{00295e}");
  } else if (entity === "DownLeftVector") {
    return new Ok("\u{0021bd}");
  } else if (entity === "DownLeftVectorBar") {
    return new Ok("\u{002956}");
  } else if (entity === "DownRightTeeVector") {
    return new Ok("\u{00295f}");
  } else if (entity === "DownRightVector") {
    return new Ok("\u{0021c1}");
  } else if (entity === "DownRightVectorBar") {
    return new Ok("\u{002957}");
  } else if (entity === "DownTee") {
    return new Ok("\u{0022a4}");
  } else if (entity === "DownTeeArrow") {
    return new Ok("\u{0021a7}");
  } else if (entity === "Downarrow") {
    return new Ok("\u{0021d3}");
  } else if (entity === "Dscr") {
    return new Ok("\u{01d49f}");
  } else if (entity === "Dstrok") {
    return new Ok("\u{000110}");
  } else if (entity === "ENG") {
    return new Ok("\u{00014a}");
  } else if (entity === "ETH") {
    return new Ok("\u{0000d0}");
  } else if (entity === "Eacute") {
    return new Ok("\u{0000c9}");
  } else if (entity === "Ecaron") {
    return new Ok("\u{00011a}");
  } else if (entity === "Ecirc") {
    return new Ok("\u{0000ca}");
  } else if (entity === "Ecy") {
    return new Ok("\u{00042d}");
  } else if (entity === "Edot") {
    return new Ok("\u{000116}");
  } else if (entity === "Efr") {
    return new Ok("\u{01d508}");
  } else if (entity === "Egrave") {
    return new Ok("\u{0000c8}");
  } else if (entity === "Element") {
    return new Ok("\u{002208}");
  } else if (entity === "Emacr") {
    return new Ok("\u{000112}");
  } else if (entity === "EmptySmallSquare") {
    return new Ok("\u{0025fb}");
  } else if (entity === "EmptyVerySmallSquare") {
    return new Ok("\u{0025ab}");
  } else if (entity === "Eogon") {
    return new Ok("\u{000118}");
  } else if (entity === "Eopf") {
    return new Ok("\u{01d53c}");
  } else if (entity === "Epsilon") {
    return new Ok("\u{000395}");
  } else if (entity === "Equal") {
    return new Ok("\u{002a75}");
  } else if (entity === "EqualTilde") {
    return new Ok("\u{002242}");
  } else if (entity === "Equilibrium") {
    return new Ok("\u{0021cc}");
  } else if (entity === "Escr") {
    return new Ok("\u{002130}");
  } else if (entity === "Esim") {
    return new Ok("\u{002a73}");
  } else if (entity === "Eta") {
    return new Ok("\u{000397}");
  } else if (entity === "Euml") {
    return new Ok("\u{0000cb}");
  } else if (entity === "Exists") {
    return new Ok("\u{002203}");
  } else if (entity === "ExponentialE") {
    return new Ok("\u{002147}");
  } else if (entity === "Fcy") {
    return new Ok("\u{000424}");
  } else if (entity === "Ffr") {
    return new Ok("\u{01d509}");
  } else if (entity === "FilledSmallSquare") {
    return new Ok("\u{0025fc}");
  } else if (entity === "FilledVerySmallSquare") {
    return new Ok("\u{0025aa}");
  } else if (entity === "Fopf") {
    return new Ok("\u{01d53d}");
  } else if (entity === "ForAll") {
    return new Ok("\u{002200}");
  } else if (entity === "Fouriertrf") {
    return new Ok("\u{002131}");
  } else if (entity === "Fscr") {
    return new Ok("\u{002131}");
  } else if (entity === "GJcy") {
    return new Ok("\u{000403}");
  } else if (entity === "GT") {
    return new Ok("\u{00003e}");
  } else if (entity === "Gamma") {
    return new Ok("\u{000393}");
  } else if (entity === "Gammad") {
    return new Ok("\u{0003dc}");
  } else if (entity === "Gbreve") {
    return new Ok("\u{00011e}");
  } else if (entity === "Gcedil") {
    return new Ok("\u{000122}");
  } else if (entity === "Gcirc") {
    return new Ok("\u{00011c}");
  } else if (entity === "Gcy") {
    return new Ok("\u{000413}");
  } else if (entity === "Gdot") {
    return new Ok("\u{000120}");
  } else if (entity === "Gfr") {
    return new Ok("\u{01d50a}");
  } else if (entity === "Gg") {
    return new Ok("\u{0022d9}");
  } else if (entity === "Gopf") {
    return new Ok("\u{01d53e}");
  } else if (entity === "GreaterEqual") {
    return new Ok("\u{002265}");
  } else if (entity === "GreaterEqualLess") {
    return new Ok("\u{0022db}");
  } else if (entity === "GreaterFullEqual") {
    return new Ok("\u{002267}");
  } else if (entity === "GreaterGreater") {
    return new Ok("\u{002aa2}");
  } else if (entity === "GreaterLess") {
    return new Ok("\u{002277}");
  } else if (entity === "GreaterSlantEqual") {
    return new Ok("\u{002a7e}");
  } else if (entity === "GreaterTilde") {
    return new Ok("\u{002273}");
  } else if (entity === "Gscr") {
    return new Ok("\u{01d4a2}");
  } else if (entity === "Gt") {
    return new Ok("\u{00226b}");
  } else if (entity === "HARDcy") {
    return new Ok("\u{00042a}");
  } else if (entity === "Hacek") {
    return new Ok("\u{0002c7}");
  } else if (entity === "Hat") {
    return new Ok("\u{00005e}");
  } else if (entity === "Hcirc") {
    return new Ok("\u{000124}");
  } else if (entity === "Hfr") {
    return new Ok("\u{00210c}");
  } else if (entity === "HilbertSpace") {
    return new Ok("\u{00210b}");
  } else if (entity === "Hopf") {
    return new Ok("\u{00210d}");
  } else if (entity === "HorizontalLine") {
    return new Ok("\u{002500}");
  } else if (entity === "Hscr") {
    return new Ok("\u{00210b}");
  } else if (entity === "Hstrok") {
    return new Ok("\u{000126}");
  } else if (entity === "HumpDownHump") {
    return new Ok("\u{00224e}");
  } else if (entity === "HumpEqual") {
    return new Ok("\u{00224f}");
  } else if (entity === "IEcy") {
    return new Ok("\u{000415}");
  } else if (entity === "IJlig") {
    return new Ok("\u{000132}");
  } else if (entity === "IOcy") {
    return new Ok("\u{000401}");
  } else if (entity === "Iacute") {
    return new Ok("\u{0000cd}");
  } else if (entity === "Icirc") {
    return new Ok("\u{0000ce}");
  } else if (entity === "Icy") {
    return new Ok("\u{000418}");
  } else if (entity === "Idot") {
    return new Ok("\u{000130}");
  } else if (entity === "Ifr") {
    return new Ok("\u{002111}");
  } else if (entity === "Igrave") {
    return new Ok("\u{0000cc}");
  } else if (entity === "Im") {
    return new Ok("\u{002111}");
  } else if (entity === "Imacr") {
    return new Ok("\u{00012a}");
  } else if (entity === "ImaginaryI") {
    return new Ok("\u{002148}");
  } else if (entity === "Implies") {
    return new Ok("\u{0021d2}");
  } else if (entity === "Int") {
    return new Ok("\u{00222c}");
  } else if (entity === "Integral") {
    return new Ok("\u{00222b}");
  } else if (entity === "Intersection") {
    return new Ok("\u{0022c2}");
  } else if (entity === "InvisibleComma") {
    return new Ok("\u{002063}");
  } else if (entity === "InvisibleTimes") {
    return new Ok("\u{002062}");
  } else if (entity === "Iogon") {
    return new Ok("\u{00012e}");
  } else if (entity === "Iopf") {
    return new Ok("\u{01d540}");
  } else if (entity === "Iota") {
    return new Ok("\u{000399}");
  } else if (entity === "Iscr") {
    return new Ok("\u{002110}");
  } else if (entity === "Itilde") {
    return new Ok("\u{000128}");
  } else if (entity === "Iukcy") {
    return new Ok("\u{000406}");
  } else if (entity === "Iuml") {
    return new Ok("\u{0000cf}");
  } else if (entity === "Jcirc") {
    return new Ok("\u{000134}");
  } else if (entity === "Jcy") {
    return new Ok("\u{000419}");
  } else if (entity === "Jfr") {
    return new Ok("\u{01d50d}");
  } else if (entity === "Jopf") {
    return new Ok("\u{01d541}");
  } else if (entity === "Jscr") {
    return new Ok("\u{01d4a5}");
  } else if (entity === "Jsercy") {
    return new Ok("\u{000408}");
  } else if (entity === "Jukcy") {
    return new Ok("\u{000404}");
  } else if (entity === "KHcy") {
    return new Ok("\u{000425}");
  } else if (entity === "KJcy") {
    return new Ok("\u{00040c}");
  } else if (entity === "Kappa") {
    return new Ok("\u{00039a}");
  } else if (entity === "Kcedil") {
    return new Ok("\u{000136}");
  } else if (entity === "Kcy") {
    return new Ok("\u{00041a}");
  } else if (entity === "Kfr") {
    return new Ok("\u{01d50e}");
  } else if (entity === "Kopf") {
    return new Ok("\u{01d542}");
  } else if (entity === "Kscr") {
    return new Ok("\u{01d4a6}");
  } else if (entity === "LJcy") {
    return new Ok("\u{000409}");
  } else if (entity === "LT") {
    return new Ok("\u{00003c}");
  } else if (entity === "Lacute") {
    return new Ok("\u{000139}");
  } else if (entity === "Lambda") {
    return new Ok("\u{00039b}");
  } else if (entity === "Lang") {
    return new Ok("\u{0027ea}");
  } else if (entity === "Laplacetrf") {
    return new Ok("\u{002112}");
  } else if (entity === "Larr") {
    return new Ok("\u{00219e}");
  } else if (entity === "Lcaron") {
    return new Ok("\u{00013d}");
  } else if (entity === "Lcedil") {
    return new Ok("\u{00013b}");
  } else if (entity === "Lcy") {
    return new Ok("\u{00041b}");
  } else if (entity === "LeftAngleBracket") {
    return new Ok("\u{0027e8}");
  } else if (entity === "LeftArrow") {
    return new Ok("\u{002190}");
  } else if (entity === "LeftArrowBar") {
    return new Ok("\u{0021e4}");
  } else if (entity === "LeftArrowRightArrow") {
    return new Ok("\u{0021c6}");
  } else if (entity === "LeftCeiling") {
    return new Ok("\u{002308}");
  } else if (entity === "LeftDoubleBracket") {
    return new Ok("\u{0027e6}");
  } else if (entity === "LeftDownTeeVector") {
    return new Ok("\u{002961}");
  } else if (entity === "LeftDownVector") {
    return new Ok("\u{0021c3}");
  } else if (entity === "LeftDownVectorBar") {
    return new Ok("\u{002959}");
  } else if (entity === "LeftFloor") {
    return new Ok("\u{00230a}");
  } else if (entity === "LeftRightArrow") {
    return new Ok("\u{002194}");
  } else if (entity === "LeftRightVector") {
    return new Ok("\u{00294e}");
  } else if (entity === "LeftTee") {
    return new Ok("\u{0022a3}");
  } else if (entity === "LeftTeeArrow") {
    return new Ok("\u{0021a4}");
  } else if (entity === "LeftTeeVector") {
    return new Ok("\u{00295a}");
  } else if (entity === "LeftTriangle") {
    return new Ok("\u{0022b2}");
  } else if (entity === "LeftTriangleBar") {
    return new Ok("\u{0029cf}");
  } else if (entity === "LeftTriangleEqual") {
    return new Ok("\u{0022b4}");
  } else if (entity === "LeftUpDownVector") {
    return new Ok("\u{002951}");
  } else if (entity === "LeftUpTeeVector") {
    return new Ok("\u{002960}");
  } else if (entity === "LeftUpVector") {
    return new Ok("\u{0021bf}");
  } else if (entity === "LeftUpVectorBar") {
    return new Ok("\u{002958}");
  } else if (entity === "LeftVector") {
    return new Ok("\u{0021bc}");
  } else if (entity === "LeftVectorBar") {
    return new Ok("\u{002952}");
  } else if (entity === "Leftarrow") {
    return new Ok("\u{0021d0}");
  } else if (entity === "Leftrightarrow") {
    return new Ok("\u{0021d4}");
  } else if (entity === "LessEqualGreater") {
    return new Ok("\u{0022da}");
  } else if (entity === "LessFullEqual") {
    return new Ok("\u{002266}");
  } else if (entity === "LessGreater") {
    return new Ok("\u{002276}");
  } else if (entity === "LessLess") {
    return new Ok("\u{002aa1}");
  } else if (entity === "LessSlantEqual") {
    return new Ok("\u{002a7d}");
  } else if (entity === "LessTilde") {
    return new Ok("\u{002272}");
  } else if (entity === "Lfr") {
    return new Ok("\u{01d50f}");
  } else if (entity === "Ll") {
    return new Ok("\u{0022d8}");
  } else if (entity === "Lleftarrow") {
    return new Ok("\u{0021da}");
  } else if (entity === "Lmidot") {
    return new Ok("\u{00013f}");
  } else if (entity === "LongLeftArrow") {
    return new Ok("\u{0027f5}");
  } else if (entity === "LongLeftRightArrow") {
    return new Ok("\u{0027f7}");
  } else if (entity === "LongRightArrow") {
    return new Ok("\u{0027f6}");
  } else if (entity === "Longleftarrow") {
    return new Ok("\u{0027f8}");
  } else if (entity === "Longleftrightarrow") {
    return new Ok("\u{0027fa}");
  } else if (entity === "Longrightarrow") {
    return new Ok("\u{0027f9}");
  } else if (entity === "Lopf") {
    return new Ok("\u{01d543}");
  } else if (entity === "LowerLeftArrow") {
    return new Ok("\u{002199}");
  } else if (entity === "LowerRightArrow") {
    return new Ok("\u{002198}");
  } else if (entity === "Lscr") {
    return new Ok("\u{002112}");
  } else if (entity === "Lsh") {
    return new Ok("\u{0021b0}");
  } else if (entity === "Lstrok") {
    return new Ok("\u{000141}");
  } else if (entity === "Lt") {
    return new Ok("\u{00226a}");
  } else if (entity === "Map") {
    return new Ok("\u{002905}");
  } else if (entity === "Mcy") {
    return new Ok("\u{00041c}");
  } else if (entity === "MediumSpace") {
    return new Ok("\u{00205f}");
  } else if (entity === "Mellintrf") {
    return new Ok("\u{002133}");
  } else if (entity === "Mfr") {
    return new Ok("\u{01d510}");
  } else if (entity === "MinusPlus") {
    return new Ok("\u{002213}");
  } else if (entity === "Mopf") {
    return new Ok("\u{01d544}");
  } else if (entity === "Mscr") {
    return new Ok("\u{002133}");
  } else if (entity === "Mu") {
    return new Ok("\u{00039c}");
  } else if (entity === "NJcy") {
    return new Ok("\u{00040a}");
  } else if (entity === "Nacute") {
    return new Ok("\u{000143}");
  } else if (entity === "Ncaron") {
    return new Ok("\u{000147}");
  } else if (entity === "Ncedil") {
    return new Ok("\u{000145}");
  } else if (entity === "Ncy") {
    return new Ok("\u{00041d}");
  } else if (entity === "NegativeMediumSpace") {
    return new Ok("\u{00200b}");
  } else if (entity === "NegativeThickSpace") {
    return new Ok("\u{00200b}");
  } else if (entity === "NegativeThinSpace") {
    return new Ok("\u{00200b}");
  } else if (entity === "NegativeVeryThinSpace") {
    return new Ok("\u{00200b}");
  } else if (entity === "NestedGreaterGreater") {
    return new Ok("\u{00226b}");
  } else if (entity === "NestedLessLess") {
    return new Ok("\u{00226a}");
  } else if (entity === "NewLine") {
    return new Ok("\u{00000a}");
  } else if (entity === "Nfr") {
    return new Ok("\u{01d511}");
  } else if (entity === "NoBreak") {
    return new Ok("\u{002060}");
  } else if (entity === "NonBreakingSpace") {
    return new Ok("\u{0000a0}");
  } else if (entity === "Nopf") {
    return new Ok("\u{002115}");
  } else if (entity === "Not") {
    return new Ok("\u{002aec}");
  } else if (entity === "NotCongruent") {
    return new Ok("\u{002262}");
  } else if (entity === "NotCupCap") {
    return new Ok("\u{00226d}");
  } else if (entity === "NotDoubleVerticalBar") {
    return new Ok("\u{002226}");
  } else if (entity === "NotElement") {
    return new Ok("\u{002209}");
  } else if (entity === "NotEqual") {
    return new Ok("\u{002260}");
  } else if (entity === "NotEqualTilde") {
    return new Ok("\u{002242}\u{000338}");
  } else if (entity === "NotExists") {
    return new Ok("\u{002204}");
  } else if (entity === "NotGreater") {
    return new Ok("\u{00226f}");
  } else if (entity === "NotGreaterEqual") {
    return new Ok("\u{002271}");
  } else if (entity === "NotGreaterFullEqual") {
    return new Ok("\u{002267}\u{000338}");
  } else if (entity === "NotGreaterGreater") {
    return new Ok("\u{00226b}\u{000338}");
  } else if (entity === "NotGreaterLess") {
    return new Ok("\u{002279}");
  } else if (entity === "NotGreaterSlantEqual") {
    return new Ok("\u{002a7e}\u{000338}");
  } else if (entity === "NotGreaterTilde") {
    return new Ok("\u{002275}");
  } else if (entity === "NotHumpDownHump") {
    return new Ok("\u{00224e}\u{000338}");
  } else if (entity === "NotHumpEqual") {
    return new Ok("\u{00224f}\u{000338}");
  } else if (entity === "NotLeftTriangle") {
    return new Ok("\u{0022ea}");
  } else if (entity === "NotLeftTriangleBar") {
    return new Ok("\u{0029cf}\u{000338}");
  } else if (entity === "NotLeftTriangleEqual") {
    return new Ok("\u{0022ec}");
  } else if (entity === "NotLess") {
    return new Ok("\u{00226e}");
  } else if (entity === "NotLessEqual") {
    return new Ok("\u{002270}");
  } else if (entity === "NotLessGreater") {
    return new Ok("\u{002278}");
  } else if (entity === "NotLessLess") {
    return new Ok("\u{00226a}\u{000338}");
  } else if (entity === "NotLessSlantEqual") {
    return new Ok("\u{002a7d}\u{000338}");
  } else if (entity === "NotLessTilde") {
    return new Ok("\u{002274}");
  } else if (entity === "NotNestedGreaterGreater") {
    return new Ok("\u{002aa2}\u{000338}");
  } else if (entity === "NotNestedLessLess") {
    return new Ok("\u{002aa1}\u{000338}");
  } else if (entity === "NotPrecedes") {
    return new Ok("\u{002280}");
  } else if (entity === "NotPrecedesEqual") {
    return new Ok("\u{002aaf}\u{000338}");
  } else if (entity === "NotPrecedesSlantEqual") {
    return new Ok("\u{0022e0}");
  } else if (entity === "NotReverseElement") {
    return new Ok("\u{00220c}");
  } else if (entity === "NotRightTriangle") {
    return new Ok("\u{0022eb}");
  } else if (entity === "NotRightTriangleBar") {
    return new Ok("\u{0029d0}\u{000338}");
  } else if (entity === "NotRightTriangleEqual") {
    return new Ok("\u{0022ed}");
  } else if (entity === "NotSquareSubset") {
    return new Ok("\u{00228f}\u{000338}");
  } else if (entity === "NotSquareSubsetEqual") {
    return new Ok("\u{0022e2}");
  } else if (entity === "NotSquareSuperset") {
    return new Ok("\u{002290}\u{000338}");
  } else if (entity === "NotSquareSupersetEqual") {
    return new Ok("\u{0022e3}");
  } else if (entity === "NotSubset") {
    return new Ok("\u{002282}\u{0020d2}");
  } else if (entity === "NotSubsetEqual") {
    return new Ok("\u{002288}");
  } else if (entity === "NotSucceeds") {
    return new Ok("\u{002281}");
  } else if (entity === "NotSucceedsEqual") {
    return new Ok("\u{002ab0}\u{000338}");
  } else if (entity === "NotSucceedsSlantEqual") {
    return new Ok("\u{0022e1}");
  } else if (entity === "NotSucceedsTilde") {
    return new Ok("\u{00227f}\u{000338}");
  } else if (entity === "NotSuperset") {
    return new Ok("\u{002283}\u{0020d2}");
  } else if (entity === "NotSupersetEqual") {
    return new Ok("\u{002289}");
  } else if (entity === "NotTilde") {
    return new Ok("\u{002241}");
  } else if (entity === "NotTildeEqual") {
    return new Ok("\u{002244}");
  } else if (entity === "NotTildeFullEqual") {
    return new Ok("\u{002247}");
  } else if (entity === "NotTildeTilde") {
    return new Ok("\u{002249}");
  } else if (entity === "NotVerticalBar") {
    return new Ok("\u{002224}");
  } else if (entity === "Nscr") {
    return new Ok("\u{01d4a9}");
  } else if (entity === "Ntilde") {
    return new Ok("\u{0000d1}");
  } else if (entity === "Nu") {
    return new Ok("\u{00039d}");
  } else if (entity === "OElig") {
    return new Ok("\u{000152}");
  } else if (entity === "Oacute") {
    return new Ok("\u{0000d3}");
  } else if (entity === "Ocirc") {
    return new Ok("\u{0000d4}");
  } else if (entity === "Ocy") {
    return new Ok("\u{00041e}");
  } else if (entity === "Odblac") {
    return new Ok("\u{000150}");
  } else if (entity === "Ofr") {
    return new Ok("\u{01d512}");
  } else if (entity === "Ograve") {
    return new Ok("\u{0000d2}");
  } else if (entity === "Omacr") {
    return new Ok("\u{00014c}");
  } else if (entity === "Omega") {
    return new Ok("\u{0003a9}");
  } else if (entity === "Omicron") {
    return new Ok("\u{00039f}");
  } else if (entity === "Oopf") {
    return new Ok("\u{01d546}");
  } else if (entity === "OpenCurlyDoubleQuote") {
    return new Ok("\u{00201c}");
  } else if (entity === "OpenCurlyQuote") {
    return new Ok("\u{002018}");
  } else if (entity === "Or") {
    return new Ok("\u{002a54}");
  } else if (entity === "Oscr") {
    return new Ok("\u{01d4aa}");
  } else if (entity === "Oslash") {
    return new Ok("\u{0000d8}");
  } else if (entity === "Otilde") {
    return new Ok("\u{0000d5}");
  } else if (entity === "Otimes") {
    return new Ok("\u{002a37}");
  } else if (entity === "Ouml") {
    return new Ok("\u{0000d6}");
  } else if (entity === "OverBar") {
    return new Ok("\u{00203e}");
  } else if (entity === "OverBrace") {
    return new Ok("\u{0023de}");
  } else if (entity === "OverBracket") {
    return new Ok("\u{0023b4}");
  } else if (entity === "OverParenthesis") {
    return new Ok("\u{0023dc}");
  } else if (entity === "PartialD") {
    return new Ok("\u{002202}");
  } else if (entity === "Pcy") {
    return new Ok("\u{00041f}");
  } else if (entity === "Pfr") {
    return new Ok("\u{01d513}");
  } else if (entity === "Phi") {
    return new Ok("\u{0003a6}");
  } else if (entity === "Pi") {
    return new Ok("\u{0003a0}");
  } else if (entity === "PlusMinus") {
    return new Ok("\u{0000b1}");
  } else if (entity === "Poincareplane") {
    return new Ok("\u{00210c}");
  } else if (entity === "Popf") {
    return new Ok("\u{002119}");
  } else if (entity === "Pr") {
    return new Ok("\u{002abb}");
  } else if (entity === "Precedes") {
    return new Ok("\u{00227a}");
  } else if (entity === "PrecedesEqual") {
    return new Ok("\u{002aaf}");
  } else if (entity === "PrecedesSlantEqual") {
    return new Ok("\u{00227c}");
  } else if (entity === "PrecedesTilde") {
    return new Ok("\u{00227e}");
  } else if (entity === "Prime") {
    return new Ok("\u{002033}");
  } else if (entity === "Product") {
    return new Ok("\u{00220f}");
  } else if (entity === "Proportion") {
    return new Ok("\u{002237}");
  } else if (entity === "Proportional") {
    return new Ok("\u{00221d}");
  } else if (entity === "Pscr") {
    return new Ok("\u{01d4ab}");
  } else if (entity === "Psi") {
    return new Ok("\u{0003a8}");
  } else if (entity === "QUOT") {
    return new Ok("\u{000022}");
  } else if (entity === "Qfr") {
    return new Ok("\u{01d514}");
  } else if (entity === "Qopf") {
    return new Ok("\u{00211a}");
  } else if (entity === "Qscr") {
    return new Ok("\u{01d4ac}");
  } else if (entity === "RBarr") {
    return new Ok("\u{002910}");
  } else if (entity === "REG") {
    return new Ok("\u{0000ae}");
  } else if (entity === "Racute") {
    return new Ok("\u{000154}");
  } else if (entity === "Rang") {
    return new Ok("\u{0027eb}");
  } else if (entity === "Rarr") {
    return new Ok("\u{0021a0}");
  } else if (entity === "Rarrtl") {
    return new Ok("\u{002916}");
  } else if (entity === "Rcaron") {
    return new Ok("\u{000158}");
  } else if (entity === "Rcedil") {
    return new Ok("\u{000156}");
  } else if (entity === "Rcy") {
    return new Ok("\u{000420}");
  } else if (entity === "Re") {
    return new Ok("\u{00211c}");
  } else if (entity === "ReverseElement") {
    return new Ok("\u{00220b}");
  } else if (entity === "ReverseEquilibrium") {
    return new Ok("\u{0021cb}");
  } else if (entity === "ReverseUpEquilibrium") {
    return new Ok("\u{00296f}");
  } else if (entity === "Rfr") {
    return new Ok("\u{00211c}");
  } else if (entity === "Rho") {
    return new Ok("\u{0003a1}");
  } else if (entity === "RightAngleBracket") {
    return new Ok("\u{0027e9}");
  } else if (entity === "RightArrow") {
    return new Ok("\u{002192}");
  } else if (entity === "RightArrowBar") {
    return new Ok("\u{0021e5}");
  } else if (entity === "RightArrowLeftArrow") {
    return new Ok("\u{0021c4}");
  } else if (entity === "RightCeiling") {
    return new Ok("\u{002309}");
  } else if (entity === "RightDoubleBracket") {
    return new Ok("\u{0027e7}");
  } else if (entity === "RightDownTeeVector") {
    return new Ok("\u{00295d}");
  } else if (entity === "RightDownVector") {
    return new Ok("\u{0021c2}");
  } else if (entity === "RightDownVectorBar") {
    return new Ok("\u{002955}");
  } else if (entity === "RightFloor") {
    return new Ok("\u{00230b}");
  } else if (entity === "RightTee") {
    return new Ok("\u{0022a2}");
  } else if (entity === "RightTeeArrow") {
    return new Ok("\u{0021a6}");
  } else if (entity === "RightTeeVector") {
    return new Ok("\u{00295b}");
  } else if (entity === "RightTriangle") {
    return new Ok("\u{0022b3}");
  } else if (entity === "RightTriangleBar") {
    return new Ok("\u{0029d0}");
  } else if (entity === "RightTriangleEqual") {
    return new Ok("\u{0022b5}");
  } else if (entity === "RightUpDownVector") {
    return new Ok("\u{00294f}");
  } else if (entity === "RightUpTeeVector") {
    return new Ok("\u{00295c}");
  } else if (entity === "RightUpVector") {
    return new Ok("\u{0021be}");
  } else if (entity === "RightUpVectorBar") {
    return new Ok("\u{002954}");
  } else if (entity === "RightVector") {
    return new Ok("\u{0021c0}");
  } else if (entity === "RightVectorBar") {
    return new Ok("\u{002953}");
  } else if (entity === "Rightarrow") {
    return new Ok("\u{0021d2}");
  } else if (entity === "Ropf") {
    return new Ok("\u{00211d}");
  } else if (entity === "RoundImplies") {
    return new Ok("\u{002970}");
  } else if (entity === "Rrightarrow") {
    return new Ok("\u{0021db}");
  } else if (entity === "Rscr") {
    return new Ok("\u{00211b}");
  } else if (entity === "Rsh") {
    return new Ok("\u{0021b1}");
  } else if (entity === "RuleDelayed") {
    return new Ok("\u{0029f4}");
  } else if (entity === "SHCHcy") {
    return new Ok("\u{000429}");
  } else if (entity === "SHcy") {
    return new Ok("\u{000428}");
  } else if (entity === "SOFTcy") {
    return new Ok("\u{00042c}");
  } else if (entity === "Sacute") {
    return new Ok("\u{00015a}");
  } else if (entity === "Sc") {
    return new Ok("\u{002abc}");
  } else if (entity === "Scaron") {
    return new Ok("\u{000160}");
  } else if (entity === "Scedil") {
    return new Ok("\u{00015e}");
  } else if (entity === "Scirc") {
    return new Ok("\u{00015c}");
  } else if (entity === "Scy") {
    return new Ok("\u{000421}");
  } else if (entity === "Sfr") {
    return new Ok("\u{01d516}");
  } else if (entity === "ShortDownArrow") {
    return new Ok("\u{002193}");
  } else if (entity === "ShortLeftArrow") {
    return new Ok("\u{002190}");
  } else if (entity === "ShortRightArrow") {
    return new Ok("\u{002192}");
  } else if (entity === "ShortUpArrow") {
    return new Ok("\u{002191}");
  } else if (entity === "Sigma") {
    return new Ok("\u{0003a3}");
  } else if (entity === "SmallCircle") {
    return new Ok("\u{002218}");
  } else if (entity === "Sopf") {
    return new Ok("\u{01d54a}");
  } else if (entity === "Sqrt") {
    return new Ok("\u{00221a}");
  } else if (entity === "Square") {
    return new Ok("\u{0025a1}");
  } else if (entity === "SquareIntersection") {
    return new Ok("\u{002293}");
  } else if (entity === "SquareSubset") {
    return new Ok("\u{00228f}");
  } else if (entity === "SquareSubsetEqual") {
    return new Ok("\u{002291}");
  } else if (entity === "SquareSuperset") {
    return new Ok("\u{002290}");
  } else if (entity === "SquareSupersetEqual") {
    return new Ok("\u{002292}");
  } else if (entity === "SquareUnion") {
    return new Ok("\u{002294}");
  } else if (entity === "Sscr") {
    return new Ok("\u{01d4ae}");
  } else if (entity === "Star") {
    return new Ok("\u{0022c6}");
  } else if (entity === "Sub") {
    return new Ok("\u{0022d0}");
  } else if (entity === "Subset") {
    return new Ok("\u{0022d0}");
  } else if (entity === "SubsetEqual") {
    return new Ok("\u{002286}");
  } else if (entity === "Succeeds") {
    return new Ok("\u{00227b}");
  } else if (entity === "SucceedsEqual") {
    return new Ok("\u{002ab0}");
  } else if (entity === "SucceedsSlantEqual") {
    return new Ok("\u{00227d}");
  } else if (entity === "SucceedsTilde") {
    return new Ok("\u{00227f}");
  } else if (entity === "SuchThat") {
    return new Ok("\u{00220b}");
  } else if (entity === "Sum") {
    return new Ok("\u{002211}");
  } else if (entity === "Sup") {
    return new Ok("\u{0022d1}");
  } else if (entity === "Superset") {
    return new Ok("\u{002283}");
  } else if (entity === "SupersetEqual") {
    return new Ok("\u{002287}");
  } else if (entity === "Supset") {
    return new Ok("\u{0022d1}");
  } else if (entity === "THORN") {
    return new Ok("\u{0000de}");
  } else if (entity === "TRADE") {
    return new Ok("\u{002122}");
  } else if (entity === "TSHcy") {
    return new Ok("\u{00040b}");
  } else if (entity === "TScy") {
    return new Ok("\u{000426}");
  } else if (entity === "Tab") {
    return new Ok("\u{000009}");
  } else if (entity === "Tau") {
    return new Ok("\u{0003a4}");
  } else if (entity === "Tcaron") {
    return new Ok("\u{000164}");
  } else if (entity === "Tcedil") {
    return new Ok("\u{000162}");
  } else if (entity === "Tcy") {
    return new Ok("\u{000422}");
  } else if (entity === "Tfr") {
    return new Ok("\u{01d517}");
  } else if (entity === "Therefore") {
    return new Ok("\u{002234}");
  } else if (entity === "Theta") {
    return new Ok("\u{000398}");
  } else if (entity === "ThickSpace") {
    return new Ok("\u{00205f}\u{00200a}");
  } else if (entity === "ThinSpace") {
    return new Ok("\u{002009}");
  } else if (entity === "Tilde") {
    return new Ok("\u{00223c}");
  } else if (entity === "TildeEqual") {
    return new Ok("\u{002243}");
  } else if (entity === "TildeFullEqual") {
    return new Ok("\u{002245}");
  } else if (entity === "TildeTilde") {
    return new Ok("\u{002248}");
  } else if (entity === "Topf") {
    return new Ok("\u{01d54b}");
  } else if (entity === "TripleDot") {
    return new Ok("\u{0020db}");
  } else if (entity === "Tscr") {
    return new Ok("\u{01d4af}");
  } else if (entity === "Tstrok") {
    return new Ok("\u{000166}");
  } else if (entity === "Uacute") {
    return new Ok("\u{0000da}");
  } else if (entity === "Uarr") {
    return new Ok("\u{00219f}");
  } else if (entity === "Uarrocir") {
    return new Ok("\u{002949}");
  } else if (entity === "Ubrcy") {
    return new Ok("\u{00040e}");
  } else if (entity === "Ubreve") {
    return new Ok("\u{00016c}");
  } else if (entity === "Ucirc") {
    return new Ok("\u{0000db}");
  } else if (entity === "Ucy") {
    return new Ok("\u{000423}");
  } else if (entity === "Udblac") {
    return new Ok("\u{000170}");
  } else if (entity === "Ufr") {
    return new Ok("\u{01d518}");
  } else if (entity === "Ugrave") {
    return new Ok("\u{0000d9}");
  } else if (entity === "Umacr") {
    return new Ok("\u{00016a}");
  } else if (entity === "UnderBar") {
    return new Ok("\u{00005f}");
  } else if (entity === "UnderBrace") {
    return new Ok("\u{0023df}");
  } else if (entity === "UnderBracket") {
    return new Ok("\u{0023b5}");
  } else if (entity === "UnderParenthesis") {
    return new Ok("\u{0023dd}");
  } else if (entity === "Union") {
    return new Ok("\u{0022c3}");
  } else if (entity === "UnionPlus") {
    return new Ok("\u{00228e}");
  } else if (entity === "Uogon") {
    return new Ok("\u{000172}");
  } else if (entity === "Uopf") {
    return new Ok("\u{01d54c}");
  } else if (entity === "UpArrow") {
    return new Ok("\u{002191}");
  } else if (entity === "UpArrowBar") {
    return new Ok("\u{002912}");
  } else if (entity === "UpArrowDownArrow") {
    return new Ok("\u{0021c5}");
  } else if (entity === "UpDownArrow") {
    return new Ok("\u{002195}");
  } else if (entity === "UpEquilibrium") {
    return new Ok("\u{00296e}");
  } else if (entity === "UpTee") {
    return new Ok("\u{0022a5}");
  } else if (entity === "UpTeeArrow") {
    return new Ok("\u{0021a5}");
  } else if (entity === "Uparrow") {
    return new Ok("\u{0021d1}");
  } else if (entity === "Updownarrow") {
    return new Ok("\u{0021d5}");
  } else if (entity === "UpperLeftArrow") {
    return new Ok("\u{002196}");
  } else if (entity === "UpperRightArrow") {
    return new Ok("\u{002197}");
  } else if (entity === "Upsi") {
    return new Ok("\u{0003d2}");
  } else if (entity === "Upsilon") {
    return new Ok("\u{0003a5}");
  } else if (entity === "Uring") {
    return new Ok("\u{00016e}");
  } else if (entity === "Uscr") {
    return new Ok("\u{01d4b0}");
  } else if (entity === "Utilde") {
    return new Ok("\u{000168}");
  } else if (entity === "Uuml") {
    return new Ok("\u{0000dc}");
  } else if (entity === "VDash") {
    return new Ok("\u{0022ab}");
  } else if (entity === "Vbar") {
    return new Ok("\u{002aeb}");
  } else if (entity === "Vcy") {
    return new Ok("\u{000412}");
  } else if (entity === "Vdash") {
    return new Ok("\u{0022a9}");
  } else if (entity === "Vdashl") {
    return new Ok("\u{002ae6}");
  } else if (entity === "Vee") {
    return new Ok("\u{0022c1}");
  } else if (entity === "Verbar") {
    return new Ok("\u{002016}");
  } else if (entity === "Vert") {
    return new Ok("\u{002016}");
  } else if (entity === "VerticalBar") {
    return new Ok("\u{002223}");
  } else if (entity === "VerticalLine") {
    return new Ok("\u{00007c}");
  } else if (entity === "VerticalSeparator") {
    return new Ok("\u{002758}");
  } else if (entity === "VerticalTilde") {
    return new Ok("\u{002240}");
  } else if (entity === "VeryThinSpace") {
    return new Ok("\u{00200a}");
  } else if (entity === "Vfr") {
    return new Ok("\u{01d519}");
  } else if (entity === "Vopf") {
    return new Ok("\u{01d54d}");
  } else if (entity === "Vscr") {
    return new Ok("\u{01d4b1}");
  } else if (entity === "Vvdash") {
    return new Ok("\u{0022aa}");
  } else if (entity === "Wcirc") {
    return new Ok("\u{000174}");
  } else if (entity === "Wedge") {
    return new Ok("\u{0022c0}");
  } else if (entity === "Wfr") {
    return new Ok("\u{01d51a}");
  } else if (entity === "Wopf") {
    return new Ok("\u{01d54e}");
  } else if (entity === "Wscr") {
    return new Ok("\u{01d4b2}");
  } else if (entity === "Xfr") {
    return new Ok("\u{01d51b}");
  } else if (entity === "Xi") {
    return new Ok("\u{00039e}");
  } else if (entity === "Xopf") {
    return new Ok("\u{01d54f}");
  } else if (entity === "Xscr") {
    return new Ok("\u{01d4b3}");
  } else if (entity === "YAcy") {
    return new Ok("\u{00042f}");
  } else if (entity === "YIcy") {
    return new Ok("\u{000407}");
  } else if (entity === "YUcy") {
    return new Ok("\u{00042e}");
  } else if (entity === "Yacute") {
    return new Ok("\u{0000dd}");
  } else if (entity === "Ycirc") {
    return new Ok("\u{000176}");
  } else if (entity === "Ycy") {
    return new Ok("\u{00042b}");
  } else if (entity === "Yfr") {
    return new Ok("\u{01d51c}");
  } else if (entity === "Yopf") {
    return new Ok("\u{01d550}");
  } else if (entity === "Yscr") {
    return new Ok("\u{01d4b4}");
  } else if (entity === "Yuml") {
    return new Ok("\u{000178}");
  } else if (entity === "ZHcy") {
    return new Ok("\u{000416}");
  } else if (entity === "Zacute") {
    return new Ok("\u{000179}");
  } else if (entity === "Zcaron") {
    return new Ok("\u{00017d}");
  } else if (entity === "Zcy") {
    return new Ok("\u{000417}");
  } else if (entity === "Zdot") {
    return new Ok("\u{00017b}");
  } else if (entity === "ZeroWidthSpace") {
    return new Ok("\u{00200b}");
  } else if (entity === "Zeta") {
    return new Ok("\u{000396}");
  } else if (entity === "Zfr") {
    return new Ok("\u{002128}");
  } else if (entity === "Zopf") {
    return new Ok("\u{002124}");
  } else if (entity === "Zscr") {
    return new Ok("\u{01d4b5}");
  } else if (entity === "aacute") {
    return new Ok("\u{0000e1}");
  } else if (entity === "abreve") {
    return new Ok("\u{000103}");
  } else if (entity === "ac") {
    return new Ok("\u{00223e}");
  } else if (entity === "acE") {
    return new Ok("\u{00223e}\u{000333}");
  } else if (entity === "acd") {
    return new Ok("\u{00223f}");
  } else if (entity === "acirc") {
    return new Ok("\u{0000e2}");
  } else if (entity === "acute") {
    return new Ok("\u{0000b4}");
  } else if (entity === "acy") {
    return new Ok("\u{000430}");
  } else if (entity === "aelig") {
    return new Ok("\u{0000e6}");
  } else if (entity === "af") {
    return new Ok("\u{002061}");
  } else if (entity === "afr") {
    return new Ok("\u{01d51e}");
  } else if (entity === "agrave") {
    return new Ok("\u{0000e0}");
  } else if (entity === "alefsym") {
    return new Ok("\u{002135}");
  } else if (entity === "aleph") {
    return new Ok("\u{002135}");
  } else if (entity === "alpha") {
    return new Ok("\u{0003b1}");
  } else if (entity === "amacr") {
    return new Ok("\u{000101}");
  } else if (entity === "amalg") {
    return new Ok("\u{002a3f}");
  } else if (entity === "amp") {
    return new Ok("\u{000026}");
  } else if (entity === "and") {
    return new Ok("\u{002227}");
  } else if (entity === "andand") {
    return new Ok("\u{002a55}");
  } else if (entity === "andd") {
    return new Ok("\u{002a5c}");
  } else if (entity === "andslope") {
    return new Ok("\u{002a58}");
  } else if (entity === "andv") {
    return new Ok("\u{002a5a}");
  } else if (entity === "ang") {
    return new Ok("\u{002220}");
  } else if (entity === "ange") {
    return new Ok("\u{0029a4}");
  } else if (entity === "angle") {
    return new Ok("\u{002220}");
  } else if (entity === "angmsd") {
    return new Ok("\u{002221}");
  } else if (entity === "angmsdaa") {
    return new Ok("\u{0029a8}");
  } else if (entity === "angmsdab") {
    return new Ok("\u{0029a9}");
  } else if (entity === "angmsdac") {
    return new Ok("\u{0029aa}");
  } else if (entity === "angmsdad") {
    return new Ok("\u{0029ab}");
  } else if (entity === "angmsdae") {
    return new Ok("\u{0029ac}");
  } else if (entity === "angmsdaf") {
    return new Ok("\u{0029ad}");
  } else if (entity === "angmsdag") {
    return new Ok("\u{0029ae}");
  } else if (entity === "angmsdah") {
    return new Ok("\u{0029af}");
  } else if (entity === "angrt") {
    return new Ok("\u{00221f}");
  } else if (entity === "angrtvb") {
    return new Ok("\u{0022be}");
  } else if (entity === "angrtvbd") {
    return new Ok("\u{00299d}");
  } else if (entity === "angsph") {
    return new Ok("\u{002222}");
  } else if (entity === "angst") {
    return new Ok("\u{0000c5}");
  } else if (entity === "angzarr") {
    return new Ok("\u{00237c}");
  } else if (entity === "aogon") {
    return new Ok("\u{000105}");
  } else if (entity === "aopf") {
    return new Ok("\u{01d552}");
  } else if (entity === "ap") {
    return new Ok("\u{002248}");
  } else if (entity === "apE") {
    return new Ok("\u{002a70}");
  } else if (entity === "apacir") {
    return new Ok("\u{002a6f}");
  } else if (entity === "ape") {
    return new Ok("\u{00224a}");
  } else if (entity === "apid") {
    return new Ok("\u{00224b}");
  } else if (entity === "apos") {
    return new Ok("\u{000027}");
  } else if (entity === "approx") {
    return new Ok("\u{002248}");
  } else if (entity === "approxeq") {
    return new Ok("\u{00224a}");
  } else if (entity === "aring") {
    return new Ok("\u{0000e5}");
  } else if (entity === "ascr") {
    return new Ok("\u{01d4b6}");
  } else if (entity === "ast") {
    return new Ok("\u{00002a}");
  } else if (entity === "asymp") {
    return new Ok("\u{002248}");
  } else if (entity === "asympeq") {
    return new Ok("\u{00224d}");
  } else if (entity === "atilde") {
    return new Ok("\u{0000e3}");
  } else if (entity === "auml") {
    return new Ok("\u{0000e4}");
  } else if (entity === "awconint") {
    return new Ok("\u{002233}");
  } else if (entity === "awint") {
    return new Ok("\u{002a11}");
  } else if (entity === "bNot") {
    return new Ok("\u{002aed}");
  } else if (entity === "backcong") {
    return new Ok("\u{00224c}");
  } else if (entity === "backepsilon") {
    return new Ok("\u{0003f6}");
  } else if (entity === "backprime") {
    return new Ok("\u{002035}");
  } else if (entity === "backsim") {
    return new Ok("\u{00223d}");
  } else if (entity === "backsimeq") {
    return new Ok("\u{0022cd}");
  } else if (entity === "barvee") {
    return new Ok("\u{0022bd}");
  } else if (entity === "barwed") {
    return new Ok("\u{002305}");
  } else if (entity === "barwedge") {
    return new Ok("\u{002305}");
  } else if (entity === "bbrk") {
    return new Ok("\u{0023b5}");
  } else if (entity === "bbrktbrk") {
    return new Ok("\u{0023b6}");
  } else if (entity === "bcong") {
    return new Ok("\u{00224c}");
  } else if (entity === "bcy") {
    return new Ok("\u{000431}");
  } else if (entity === "bdquo") {
    return new Ok("\u{00201e}");
  } else if (entity === "becaus") {
    return new Ok("\u{002235}");
  } else if (entity === "because") {
    return new Ok("\u{002235}");
  } else if (entity === "bemptyv") {
    return new Ok("\u{0029b0}");
  } else if (entity === "bepsi") {
    return new Ok("\u{0003f6}");
  } else if (entity === "bernou") {
    return new Ok("\u{00212c}");
  } else if (entity === "beta") {
    return new Ok("\u{0003b2}");
  } else if (entity === "beth") {
    return new Ok("\u{002136}");
  } else if (entity === "between") {
    return new Ok("\u{00226c}");
  } else if (entity === "bfr") {
    return new Ok("\u{01d51f}");
  } else if (entity === "bigcap") {
    return new Ok("\u{0022c2}");
  } else if (entity === "bigcirc") {
    return new Ok("\u{0025ef}");
  } else if (entity === "bigcup") {
    return new Ok("\u{0022c3}");
  } else if (entity === "bigodot") {
    return new Ok("\u{002a00}");
  } else if (entity === "bigoplus") {
    return new Ok("\u{002a01}");
  } else if (entity === "bigotimes") {
    return new Ok("\u{002a02}");
  } else if (entity === "bigsqcup") {
    return new Ok("\u{002a06}");
  } else if (entity === "bigstar") {
    return new Ok("\u{002605}");
  } else if (entity === "bigtriangledown") {
    return new Ok("\u{0025bd}");
  } else if (entity === "bigtriangleup") {
    return new Ok("\u{0025b3}");
  } else if (entity === "biguplus") {
    return new Ok("\u{002a04}");
  } else if (entity === "bigvee") {
    return new Ok("\u{0022c1}");
  } else if (entity === "bigwedge") {
    return new Ok("\u{0022c0}");
  } else if (entity === "bkarow") {
    return new Ok("\u{00290d}");
  } else if (entity === "blacklozenge") {
    return new Ok("\u{0029eb}");
  } else if (entity === "blacksquare") {
    return new Ok("\u{0025aa}");
  } else if (entity === "blacktriangle") {
    return new Ok("\u{0025b4}");
  } else if (entity === "blacktriangledown") {
    return new Ok("\u{0025be}");
  } else if (entity === "blacktriangleleft") {
    return new Ok("\u{0025c2}");
  } else if (entity === "blacktriangleright") {
    return new Ok("\u{0025b8}");
  } else if (entity === "blank") {
    return new Ok("\u{002423}");
  } else if (entity === "blk12") {
    return new Ok("\u{002592}");
  } else if (entity === "blk14") {
    return new Ok("\u{002591}");
  } else if (entity === "blk34") {
    return new Ok("\u{002593}");
  } else if (entity === "block") {
    return new Ok("\u{002588}");
  } else if (entity === "bne") {
    return new Ok("\u{00003d}\u{0020e5}");
  } else if (entity === "bnequiv") {
    return new Ok("\u{002261}\u{0020e5}");
  } else if (entity === "bnot") {
    return new Ok("\u{002310}");
  } else if (entity === "bopf") {
    return new Ok("\u{01d553}");
  } else if (entity === "bot") {
    return new Ok("\u{0022a5}");
  } else if (entity === "bottom") {
    return new Ok("\u{0022a5}");
  } else if (entity === "bowtie") {
    return new Ok("\u{0022c8}");
  } else if (entity === "boxDL") {
    return new Ok("\u{002557}");
  } else if (entity === "boxDR") {
    return new Ok("\u{002554}");
  } else if (entity === "boxDl") {
    return new Ok("\u{002556}");
  } else if (entity === "boxDr") {
    return new Ok("\u{002553}");
  } else if (entity === "boxH") {
    return new Ok("\u{002550}");
  } else if (entity === "boxHD") {
    return new Ok("\u{002566}");
  } else if (entity === "boxHU") {
    return new Ok("\u{002569}");
  } else if (entity === "boxHd") {
    return new Ok("\u{002564}");
  } else if (entity === "boxHu") {
    return new Ok("\u{002567}");
  } else if (entity === "boxUL") {
    return new Ok("\u{00255d}");
  } else if (entity === "boxUR") {
    return new Ok("\u{00255a}");
  } else if (entity === "boxUl") {
    return new Ok("\u{00255c}");
  } else if (entity === "boxUr") {
    return new Ok("\u{002559}");
  } else if (entity === "boxV") {
    return new Ok("\u{002551}");
  } else if (entity === "boxVH") {
    return new Ok("\u{00256c}");
  } else if (entity === "boxVL") {
    return new Ok("\u{002563}");
  } else if (entity === "boxVR") {
    return new Ok("\u{002560}");
  } else if (entity === "boxVh") {
    return new Ok("\u{00256b}");
  } else if (entity === "boxVl") {
    return new Ok("\u{002562}");
  } else if (entity === "boxVr") {
    return new Ok("\u{00255f}");
  } else if (entity === "boxbox") {
    return new Ok("\u{0029c9}");
  } else if (entity === "boxdL") {
    return new Ok("\u{002555}");
  } else if (entity === "boxdR") {
    return new Ok("\u{002552}");
  } else if (entity === "boxdl") {
    return new Ok("\u{002510}");
  } else if (entity === "boxdr") {
    return new Ok("\u{00250c}");
  } else if (entity === "boxh") {
    return new Ok("\u{002500}");
  } else if (entity === "boxhD") {
    return new Ok("\u{002565}");
  } else if (entity === "boxhU") {
    return new Ok("\u{002568}");
  } else if (entity === "boxhd") {
    return new Ok("\u{00252c}");
  } else if (entity === "boxhu") {
    return new Ok("\u{002534}");
  } else if (entity === "boxminus") {
    return new Ok("\u{00229f}");
  } else if (entity === "boxplus") {
    return new Ok("\u{00229e}");
  } else if (entity === "boxtimes") {
    return new Ok("\u{0022a0}");
  } else if (entity === "boxuL") {
    return new Ok("\u{00255b}");
  } else if (entity === "boxuR") {
    return new Ok("\u{002558}");
  } else if (entity === "boxul") {
    return new Ok("\u{002518}");
  } else if (entity === "boxur") {
    return new Ok("\u{002514}");
  } else if (entity === "boxv") {
    return new Ok("\u{002502}");
  } else if (entity === "boxvH") {
    return new Ok("\u{00256a}");
  } else if (entity === "boxvL") {
    return new Ok("\u{002561}");
  } else if (entity === "boxvR") {
    return new Ok("\u{00255e}");
  } else if (entity === "boxvh") {
    return new Ok("\u{00253c}");
  } else if (entity === "boxvl") {
    return new Ok("\u{002524}");
  } else if (entity === "boxvr") {
    return new Ok("\u{00251c}");
  } else if (entity === "bprime") {
    return new Ok("\u{002035}");
  } else if (entity === "breve") {
    return new Ok("\u{0002d8}");
  } else if (entity === "brvbar") {
    return new Ok("\u{0000a6}");
  } else if (entity === "bscr") {
    return new Ok("\u{01d4b7}");
  } else if (entity === "bsemi") {
    return new Ok("\u{00204f}");
  } else if (entity === "bsim") {
    return new Ok("\u{00223d}");
  } else if (entity === "bsime") {
    return new Ok("\u{0022cd}");
  } else if (entity === "bsol") {
    return new Ok("\u{00005c}");
  } else if (entity === "bsolb") {
    return new Ok("\u{0029c5}");
  } else if (entity === "bsolhsub") {
    return new Ok("\u{0027c8}");
  } else if (entity === "bull") {
    return new Ok("\u{002022}");
  } else if (entity === "bullet") {
    return new Ok("\u{002022}");
  } else if (entity === "bump") {
    return new Ok("\u{00224e}");
  } else if (entity === "bumpE") {
    return new Ok("\u{002aae}");
  } else if (entity === "bumpe") {
    return new Ok("\u{00224f}");
  } else if (entity === "bumpeq") {
    return new Ok("\u{00224f}");
  } else if (entity === "cacute") {
    return new Ok("\u{000107}");
  } else if (entity === "cap") {
    return new Ok("\u{002229}");
  } else if (entity === "capand") {
    return new Ok("\u{002a44}");
  } else if (entity === "capbrcup") {
    return new Ok("\u{002a49}");
  } else if (entity === "capcap") {
    return new Ok("\u{002a4b}");
  } else if (entity === "capcup") {
    return new Ok("\u{002a47}");
  } else if (entity === "capdot") {
    return new Ok("\u{002a40}");
  } else if (entity === "caps") {
    return new Ok("\u{002229}\u{00fe00}");
  } else if (entity === "caret") {
    return new Ok("\u{002041}");
  } else if (entity === "caron") {
    return new Ok("\u{0002c7}");
  } else if (entity === "ccaps") {
    return new Ok("\u{002a4d}");
  } else if (entity === "ccaron") {
    return new Ok("\u{00010d}");
  } else if (entity === "ccedil") {
    return new Ok("\u{0000e7}");
  } else if (entity === "ccirc") {
    return new Ok("\u{000109}");
  } else if (entity === "ccups") {
    return new Ok("\u{002a4c}");
  } else if (entity === "ccupssm") {
    return new Ok("\u{002a50}");
  } else if (entity === "cdot") {
    return new Ok("\u{00010b}");
  } else if (entity === "cedil") {
    return new Ok("\u{0000b8}");
  } else if (entity === "cemptyv") {
    return new Ok("\u{0029b2}");
  } else if (entity === "cent") {
    return new Ok("\u{0000a2}");
  } else if (entity === "centerdot") {
    return new Ok("\u{0000b7}");
  } else if (entity === "cfr") {
    return new Ok("\u{01d520}");
  } else if (entity === "chcy") {
    return new Ok("\u{000447}");
  } else if (entity === "check") {
    return new Ok("\u{002713}");
  } else if (entity === "checkmark") {
    return new Ok("\u{002713}");
  } else if (entity === "chi") {
    return new Ok("\u{0003c7}");
  } else if (entity === "cir") {
    return new Ok("\u{0025cb}");
  } else if (entity === "cirE") {
    return new Ok("\u{0029c3}");
  } else if (entity === "circ") {
    return new Ok("\u{0002c6}");
  } else if (entity === "circeq") {
    return new Ok("\u{002257}");
  } else if (entity === "circlearrowleft") {
    return new Ok("\u{0021ba}");
  } else if (entity === "circlearrowright") {
    return new Ok("\u{0021bb}");
  } else if (entity === "circledR") {
    return new Ok("\u{0000ae}");
  } else if (entity === "circledS") {
    return new Ok("\u{0024c8}");
  } else if (entity === "circledast") {
    return new Ok("\u{00229b}");
  } else if (entity === "circledcirc") {
    return new Ok("\u{00229a}");
  } else if (entity === "circleddash") {
    return new Ok("\u{00229d}");
  } else if (entity === "cire") {
    return new Ok("\u{002257}");
  } else if (entity === "cirfnint") {
    return new Ok("\u{002a10}");
  } else if (entity === "cirmid") {
    return new Ok("\u{002aef}");
  } else if (entity === "cirscir") {
    return new Ok("\u{0029c2}");
  } else if (entity === "clubs") {
    return new Ok("\u{002663}");
  } else if (entity === "clubsuit") {
    return new Ok("\u{002663}");
  } else if (entity === "colon") {
    return new Ok("\u{00003a}");
  } else if (entity === "colone") {
    return new Ok("\u{002254}");
  } else if (entity === "coloneq") {
    return new Ok("\u{002254}");
  } else if (entity === "comma") {
    return new Ok("\u{00002c}");
  } else if (entity === "commat") {
    return new Ok("\u{000040}");
  } else if (entity === "comp") {
    return new Ok("\u{002201}");
  } else if (entity === "compfn") {
    return new Ok("\u{002218}");
  } else if (entity === "complement") {
    return new Ok("\u{002201}");
  } else if (entity === "complexes") {
    return new Ok("\u{002102}");
  } else if (entity === "cong") {
    return new Ok("\u{002245}");
  } else if (entity === "congdot") {
    return new Ok("\u{002a6d}");
  } else if (entity === "conint") {
    return new Ok("\u{00222e}");
  } else if (entity === "copf") {
    return new Ok("\u{01d554}");
  } else if (entity === "coprod") {
    return new Ok("\u{002210}");
  } else if (entity === "copy") {
    return new Ok("\u{0000a9}");
  } else if (entity === "copysr") {
    return new Ok("\u{002117}");
  } else if (entity === "crarr") {
    return new Ok("\u{0021b5}");
  } else if (entity === "cross") {
    return new Ok("\u{002717}");
  } else if (entity === "cscr") {
    return new Ok("\u{01d4b8}");
  } else if (entity === "csub") {
    return new Ok("\u{002acf}");
  } else if (entity === "csube") {
    return new Ok("\u{002ad1}");
  } else if (entity === "csup") {
    return new Ok("\u{002ad0}");
  } else if (entity === "csupe") {
    return new Ok("\u{002ad2}");
  } else if (entity === "ctdot") {
    return new Ok("\u{0022ef}");
  } else if (entity === "cudarrl") {
    return new Ok("\u{002938}");
  } else if (entity === "cudarrr") {
    return new Ok("\u{002935}");
  } else if (entity === "cuepr") {
    return new Ok("\u{0022de}");
  } else if (entity === "cuesc") {
    return new Ok("\u{0022df}");
  } else if (entity === "cularr") {
    return new Ok("\u{0021b6}");
  } else if (entity === "cularrp") {
    return new Ok("\u{00293d}");
  } else if (entity === "cup") {
    return new Ok("\u{00222a}");
  } else if (entity === "cupbrcap") {
    return new Ok("\u{002a48}");
  } else if (entity === "cupcap") {
    return new Ok("\u{002a46}");
  } else if (entity === "cupcup") {
    return new Ok("\u{002a4a}");
  } else if (entity === "cupdot") {
    return new Ok("\u{00228d}");
  } else if (entity === "cupor") {
    return new Ok("\u{002a45}");
  } else if (entity === "cups") {
    return new Ok("\u{00222a}\u{00fe00}");
  } else if (entity === "curarr") {
    return new Ok("\u{0021b7}");
  } else if (entity === "curarrm") {
    return new Ok("\u{00293c}");
  } else if (entity === "curlyeqprec") {
    return new Ok("\u{0022de}");
  } else if (entity === "curlyeqsucc") {
    return new Ok("\u{0022df}");
  } else if (entity === "curlyvee") {
    return new Ok("\u{0022ce}");
  } else if (entity === "curlywedge") {
    return new Ok("\u{0022cf}");
  } else if (entity === "curren") {
    return new Ok("\u{0000a4}");
  } else if (entity === "curvearrowleft") {
    return new Ok("\u{0021b6}");
  } else if (entity === "curvearrowright") {
    return new Ok("\u{0021b7}");
  } else if (entity === "cuvee") {
    return new Ok("\u{0022ce}");
  } else if (entity === "cuwed") {
    return new Ok("\u{0022cf}");
  } else if (entity === "cwconint") {
    return new Ok("\u{002232}");
  } else if (entity === "cwint") {
    return new Ok("\u{002231}");
  } else if (entity === "cylcty") {
    return new Ok("\u{00232d}");
  } else if (entity === "dArr") {
    return new Ok("\u{0021d3}");
  } else if (entity === "dHar") {
    return new Ok("\u{002965}");
  } else if (entity === "dagger") {
    return new Ok("\u{002020}");
  } else if (entity === "daleth") {
    return new Ok("\u{002138}");
  } else if (entity === "darr") {
    return new Ok("\u{002193}");
  } else if (entity === "dash") {
    return new Ok("\u{002010}");
  } else if (entity === "dashv") {
    return new Ok("\u{0022a3}");
  } else if (entity === "dbkarow") {
    return new Ok("\u{00290f}");
  } else if (entity === "dblac") {
    return new Ok("\u{0002dd}");
  } else if (entity === "dcaron") {
    return new Ok("\u{00010f}");
  } else if (entity === "dcy") {
    return new Ok("\u{000434}");
  } else if (entity === "dd") {
    return new Ok("\u{002146}");
  } else if (entity === "ddagger") {
    return new Ok("\u{002021}");
  } else if (entity === "ddarr") {
    return new Ok("\u{0021ca}");
  } else if (entity === "ddotseq") {
    return new Ok("\u{002a77}");
  } else if (entity === "deg") {
    return new Ok("\u{0000b0}");
  } else if (entity === "delta") {
    return new Ok("\u{0003b4}");
  } else if (entity === "demptyv") {
    return new Ok("\u{0029b1}");
  } else if (entity === "dfisht") {
    return new Ok("\u{00297f}");
  } else if (entity === "dfr") {
    return new Ok("\u{01d521}");
  } else if (entity === "dharl") {
    return new Ok("\u{0021c3}");
  } else if (entity === "dharr") {
    return new Ok("\u{0021c2}");
  } else if (entity === "diam") {
    return new Ok("\u{0022c4}");
  } else if (entity === "diamond") {
    return new Ok("\u{0022c4}");
  } else if (entity === "diamondsuit") {
    return new Ok("\u{002666}");
  } else if (entity === "diams") {
    return new Ok("\u{002666}");
  } else if (entity === "die") {
    return new Ok("\u{0000a8}");
  } else if (entity === "digamma") {
    return new Ok("\u{0003dd}");
  } else if (entity === "disin") {
    return new Ok("\u{0022f2}");
  } else if (entity === "div") {
    return new Ok("\u{0000f7}");
  } else if (entity === "divide") {
    return new Ok("\u{0000f7}");
  } else if (entity === "divideontimes") {
    return new Ok("\u{0022c7}");
  } else if (entity === "divonx") {
    return new Ok("\u{0022c7}");
  } else if (entity === "djcy") {
    return new Ok("\u{000452}");
  } else if (entity === "dlcorn") {
    return new Ok("\u{00231e}");
  } else if (entity === "dlcrop") {
    return new Ok("\u{00230d}");
  } else if (entity === "dollar") {
    return new Ok("\u{000024}");
  } else if (entity === "dopf") {
    return new Ok("\u{01d555}");
  } else if (entity === "dot") {
    return new Ok("\u{0002d9}");
  } else if (entity === "doteq") {
    return new Ok("\u{002250}");
  } else if (entity === "doteqdot") {
    return new Ok("\u{002251}");
  } else if (entity === "dotminus") {
    return new Ok("\u{002238}");
  } else if (entity === "dotplus") {
    return new Ok("\u{002214}");
  } else if (entity === "dotsquare") {
    return new Ok("\u{0022a1}");
  } else if (entity === "doublebarwedge") {
    return new Ok("\u{002306}");
  } else if (entity === "downarrow") {
    return new Ok("\u{002193}");
  } else if (entity === "downdownarrows") {
    return new Ok("\u{0021ca}");
  } else if (entity === "downharpoonleft") {
    return new Ok("\u{0021c3}");
  } else if (entity === "downharpoonright") {
    return new Ok("\u{0021c2}");
  } else if (entity === "drbkarow") {
    return new Ok("\u{002910}");
  } else if (entity === "drcorn") {
    return new Ok("\u{00231f}");
  } else if (entity === "drcrop") {
    return new Ok("\u{00230c}");
  } else if (entity === "dscr") {
    return new Ok("\u{01d4b9}");
  } else if (entity === "dscy") {
    return new Ok("\u{000455}");
  } else if (entity === "dsol") {
    return new Ok("\u{0029f6}");
  } else if (entity === "dstrok") {
    return new Ok("\u{000111}");
  } else if (entity === "dtdot") {
    return new Ok("\u{0022f1}");
  } else if (entity === "dtri") {
    return new Ok("\u{0025bf}");
  } else if (entity === "dtrif") {
    return new Ok("\u{0025be}");
  } else if (entity === "duarr") {
    return new Ok("\u{0021f5}");
  } else if (entity === "duhar") {
    return new Ok("\u{00296f}");
  } else if (entity === "dwangle") {
    return new Ok("\u{0029a6}");
  } else if (entity === "dzcy") {
    return new Ok("\u{00045f}");
  } else if (entity === "dzigrarr") {
    return new Ok("\u{0027ff}");
  } else if (entity === "eDDot") {
    return new Ok("\u{002a77}");
  } else if (entity === "eDot") {
    return new Ok("\u{002251}");
  } else if (entity === "eacute") {
    return new Ok("\u{0000e9}");
  } else if (entity === "easter") {
    return new Ok("\u{002a6e}");
  } else if (entity === "ecaron") {
    return new Ok("\u{00011b}");
  } else if (entity === "ecir") {
    return new Ok("\u{002256}");
  } else if (entity === "ecirc") {
    return new Ok("\u{0000ea}");
  } else if (entity === "ecolon") {
    return new Ok("\u{002255}");
  } else if (entity === "ecy") {
    return new Ok("\u{00044d}");
  } else if (entity === "edot") {
    return new Ok("\u{000117}");
  } else if (entity === "ee") {
    return new Ok("\u{002147}");
  } else if (entity === "efDot") {
    return new Ok("\u{002252}");
  } else if (entity === "efr") {
    return new Ok("\u{01d522}");
  } else if (entity === "eg") {
    return new Ok("\u{002a9a}");
  } else if (entity === "egrave") {
    return new Ok("\u{0000e8}");
  } else if (entity === "egs") {
    return new Ok("\u{002a96}");
  } else if (entity === "egsdot") {
    return new Ok("\u{002a98}");
  } else if (entity === "el") {
    return new Ok("\u{002a99}");
  } else if (entity === "elinters") {
    return new Ok("\u{0023e7}");
  } else if (entity === "ell") {
    return new Ok("\u{002113}");
  } else if (entity === "els") {
    return new Ok("\u{002a95}");
  } else if (entity === "elsdot") {
    return new Ok("\u{002a97}");
  } else if (entity === "emacr") {
    return new Ok("\u{000113}");
  } else if (entity === "empty") {
    return new Ok("\u{002205}");
  } else if (entity === "emptyset") {
    return new Ok("\u{002205}");
  } else if (entity === "emptyv") {
    return new Ok("\u{002205}");
  } else if (entity === "emsp13") {
    return new Ok("\u{002004}");
  } else if (entity === "emsp14") {
    return new Ok("\u{002005}");
  } else if (entity === "emsp") {
    return new Ok("\u{002003}");
  } else if (entity === "eng") {
    return new Ok("\u{00014b}");
  } else if (entity === "ensp") {
    return new Ok("\u{002002}");
  } else if (entity === "eogon") {
    return new Ok("\u{000119}");
  } else if (entity === "eopf") {
    return new Ok("\u{01d556}");
  } else if (entity === "epar") {
    return new Ok("\u{0022d5}");
  } else if (entity === "eparsl") {
    return new Ok("\u{0029e3}");
  } else if (entity === "eplus") {
    return new Ok("\u{002a71}");
  } else if (entity === "epsi") {
    return new Ok("\u{0003b5}");
  } else if (entity === "epsilon") {
    return new Ok("\u{0003b5}");
  } else if (entity === "epsiv") {
    return new Ok("\u{0003f5}");
  } else if (entity === "eqcirc") {
    return new Ok("\u{002256}");
  } else if (entity === "eqcolon") {
    return new Ok("\u{002255}");
  } else if (entity === "eqsim") {
    return new Ok("\u{002242}");
  } else if (entity === "eqslantgtr") {
    return new Ok("\u{002a96}");
  } else if (entity === "eqslantless") {
    return new Ok("\u{002a95}");
  } else if (entity === "equals") {
    return new Ok("\u{00003d}");
  } else if (entity === "equest") {
    return new Ok("\u{00225f}");
  } else if (entity === "equiv") {
    return new Ok("\u{002261}");
  } else if (entity === "equivDD") {
    return new Ok("\u{002a78}");
  } else if (entity === "eqvparsl") {
    return new Ok("\u{0029e5}");
  } else if (entity === "erDot") {
    return new Ok("\u{002253}");
  } else if (entity === "erarr") {
    return new Ok("\u{002971}");
  } else if (entity === "escr") {
    return new Ok("\u{00212f}");
  } else if (entity === "esdot") {
    return new Ok("\u{002250}");
  } else if (entity === "esim") {
    return new Ok("\u{002242}");
  } else if (entity === "eta") {
    return new Ok("\u{0003b7}");
  } else if (entity === "eth") {
    return new Ok("\u{0000f0}");
  } else if (entity === "euml") {
    return new Ok("\u{0000eb}");
  } else if (entity === "euro") {
    return new Ok("\u{0020ac}");
  } else if (entity === "excl") {
    return new Ok("\u{000021}");
  } else if (entity === "exist") {
    return new Ok("\u{002203}");
  } else if (entity === "expectation") {
    return new Ok("\u{002130}");
  } else if (entity === "exponentiale") {
    return new Ok("\u{002147}");
  } else if (entity === "fallingdotseq") {
    return new Ok("\u{002252}");
  } else if (entity === "fcy") {
    return new Ok("\u{000444}");
  } else if (entity === "female") {
    return new Ok("\u{002640}");
  } else if (entity === "ffilig") {
    return new Ok("\u{00fb03}");
  } else if (entity === "fflig") {
    return new Ok("\u{00fb00}");
  } else if (entity === "ffllig") {
    return new Ok("\u{00fb04}");
  } else if (entity === "ffr") {
    return new Ok("\u{01d523}");
  } else if (entity === "filig") {
    return new Ok("\u{00fb01}");
  } else if (entity === "fjlig") {
    return new Ok("\u{000066}\u{00006a}");
  } else if (entity === "flat") {
    return new Ok("\u{00266d}");
  } else if (entity === "fllig") {
    return new Ok("\u{00fb02}");
  } else if (entity === "fltns") {
    return new Ok("\u{0025b1}");
  } else if (entity === "fnof") {
    return new Ok("\u{000192}");
  } else if (entity === "fopf") {
    return new Ok("\u{01d557}");
  } else if (entity === "forall") {
    return new Ok("\u{002200}");
  } else if (entity === "fork") {
    return new Ok("\u{0022d4}");
  } else if (entity === "forkv") {
    return new Ok("\u{002ad9}");
  } else if (entity === "fpartint") {
    return new Ok("\u{002a0d}");
  } else if (entity === "frac12") {
    return new Ok("\u{0000bd}");
  } else if (entity === "frac13") {
    return new Ok("\u{002153}");
  } else if (entity === "frac14") {
    return new Ok("\u{0000bc}");
  } else if (entity === "frac15") {
    return new Ok("\u{002155}");
  } else if (entity === "frac16") {
    return new Ok("\u{002159}");
  } else if (entity === "frac18") {
    return new Ok("\u{00215b}");
  } else if (entity === "frac23") {
    return new Ok("\u{002154}");
  } else if (entity === "frac25") {
    return new Ok("\u{002156}");
  } else if (entity === "frac34") {
    return new Ok("\u{0000be}");
  } else if (entity === "frac35") {
    return new Ok("\u{002157}");
  } else if (entity === "frac38") {
    return new Ok("\u{00215c}");
  } else if (entity === "frac45") {
    return new Ok("\u{002158}");
  } else if (entity === "frac56") {
    return new Ok("\u{00215a}");
  } else if (entity === "frac58") {
    return new Ok("\u{00215d}");
  } else if (entity === "frac78") {
    return new Ok("\u{00215e}");
  } else if (entity === "frasl") {
    return new Ok("\u{002044}");
  } else if (entity === "frown") {
    return new Ok("\u{002322}");
  } else if (entity === "fscr") {
    return new Ok("\u{01d4bb}");
  } else if (entity === "gE") {
    return new Ok("\u{002267}");
  } else if (entity === "gEl") {
    return new Ok("\u{002a8c}");
  } else if (entity === "gacute") {
    return new Ok("\u{0001f5}");
  } else if (entity === "gamma") {
    return new Ok("\u{0003b3}");
  } else if (entity === "gammad") {
    return new Ok("\u{0003dd}");
  } else if (entity === "gap") {
    return new Ok("\u{002a86}");
  } else if (entity === "gbreve") {
    return new Ok("\u{00011f}");
  } else if (entity === "gcirc") {
    return new Ok("\u{00011d}");
  } else if (entity === "gcy") {
    return new Ok("\u{000433}");
  } else if (entity === "gdot") {
    return new Ok("\u{000121}");
  } else if (entity === "ge") {
    return new Ok("\u{002265}");
  } else if (entity === "gel") {
    return new Ok("\u{0022db}");
  } else if (entity === "geq") {
    return new Ok("\u{002265}");
  } else if (entity === "geqq") {
    return new Ok("\u{002267}");
  } else if (entity === "geqslant") {
    return new Ok("\u{002a7e}");
  } else if (entity === "ges") {
    return new Ok("\u{002a7e}");
  } else if (entity === "gescc") {
    return new Ok("\u{002aa9}");
  } else if (entity === "gesdot") {
    return new Ok("\u{002a80}");
  } else if (entity === "gesdoto") {
    return new Ok("\u{002a82}");
  } else if (entity === "gesdotol") {
    return new Ok("\u{002a84}");
  } else if (entity === "gesl") {
    return new Ok("\u{0022db}\u{00fe00}");
  } else if (entity === "gesles") {
    return new Ok("\u{002a94}");
  } else if (entity === "gfr") {
    return new Ok("\u{01d524}");
  } else if (entity === "gg") {
    return new Ok("\u{00226b}");
  } else if (entity === "ggg") {
    return new Ok("\u{0022d9}");
  } else if (entity === "gimel") {
    return new Ok("\u{002137}");
  } else if (entity === "gjcy") {
    return new Ok("\u{000453}");
  } else if (entity === "gl") {
    return new Ok("\u{002277}");
  } else if (entity === "glE") {
    return new Ok("\u{002a92}");
  } else if (entity === "gla") {
    return new Ok("\u{002aa5}");
  } else if (entity === "glj") {
    return new Ok("\u{002aa4}");
  } else if (entity === "gnE") {
    return new Ok("\u{002269}");
  } else if (entity === "gnap") {
    return new Ok("\u{002a8a}");
  } else if (entity === "gnapprox") {
    return new Ok("\u{002a8a}");
  } else if (entity === "gne") {
    return new Ok("\u{002a88}");
  } else if (entity === "gneq") {
    return new Ok("\u{002a88}");
  } else if (entity === "gneqq") {
    return new Ok("\u{002269}");
  } else if (entity === "gnsim") {
    return new Ok("\u{0022e7}");
  } else if (entity === "gopf") {
    return new Ok("\u{01d558}");
  } else if (entity === "grave") {
    return new Ok("\u{000060}");
  } else if (entity === "gscr") {
    return new Ok("\u{00210a}");
  } else if (entity === "gsim") {
    return new Ok("\u{002273}");
  } else if (entity === "gsime") {
    return new Ok("\u{002a8e}");
  } else if (entity === "gsiml") {
    return new Ok("\u{002a90}");
  } else if (entity === "gt") {
    return new Ok("\u{00003e}");
  } else if (entity === "gtcc") {
    return new Ok("\u{002aa7}");
  } else if (entity === "gtcir") {
    return new Ok("\u{002a7a}");
  } else if (entity === "gtdot") {
    return new Ok("\u{0022d7}");
  } else if (entity === "gtlPar") {
    return new Ok("\u{002995}");
  } else if (entity === "gtquest") {
    return new Ok("\u{002a7c}");
  } else if (entity === "gtrapprox") {
    return new Ok("\u{002a86}");
  } else if (entity === "gtrarr") {
    return new Ok("\u{002978}");
  } else if (entity === "gtrdot") {
    return new Ok("\u{0022d7}");
  } else if (entity === "gtreqless") {
    return new Ok("\u{0022db}");
  } else if (entity === "gtreqqless") {
    return new Ok("\u{002a8c}");
  } else if (entity === "gtrless") {
    return new Ok("\u{002277}");
  } else if (entity === "gtrsim") {
    return new Ok("\u{002273}");
  } else if (entity === "gvertneqq") {
    return new Ok("\u{002269}\u{00fe00}");
  } else if (entity === "gvnE") {
    return new Ok("\u{002269}\u{00fe00}");
  } else if (entity === "hArr") {
    return new Ok("\u{0021d4}");
  } else if (entity === "hairsp") {
    return new Ok("\u{00200a}");
  } else if (entity === "half") {
    return new Ok("\u{0000bd}");
  } else if (entity === "hamilt") {
    return new Ok("\u{00210b}");
  } else if (entity === "hardcy") {
    return new Ok("\u{00044a}");
  } else if (entity === "harr") {
    return new Ok("\u{002194}");
  } else if (entity === "harrcir") {
    return new Ok("\u{002948}");
  } else if (entity === "harrw") {
    return new Ok("\u{0021ad}");
  } else if (entity === "hbar") {
    return new Ok("\u{00210f}");
  } else if (entity === "hcirc") {
    return new Ok("\u{000125}");
  } else if (entity === "hearts") {
    return new Ok("\u{002665}");
  } else if (entity === "heartsuit") {
    return new Ok("\u{002665}");
  } else if (entity === "hellip") {
    return new Ok("\u{002026}");
  } else if (entity === "hercon") {
    return new Ok("\u{0022b9}");
  } else if (entity === "hfr") {
    return new Ok("\u{01d525}");
  } else if (entity === "hksearow") {
    return new Ok("\u{002925}");
  } else if (entity === "hkswarow") {
    return new Ok("\u{002926}");
  } else if (entity === "hoarr") {
    return new Ok("\u{0021ff}");
  } else if (entity === "homtht") {
    return new Ok("\u{00223b}");
  } else if (entity === "hookleftarrow") {
    return new Ok("\u{0021a9}");
  } else if (entity === "hookrightarrow") {
    return new Ok("\u{0021aa}");
  } else if (entity === "hopf") {
    return new Ok("\u{01d559}");
  } else if (entity === "horbar") {
    return new Ok("\u{002015}");
  } else if (entity === "hscr") {
    return new Ok("\u{01d4bd}");
  } else if (entity === "hslash") {
    return new Ok("\u{00210f}");
  } else if (entity === "hstrok") {
    return new Ok("\u{000127}");
  } else if (entity === "hybull") {
    return new Ok("\u{002043}");
  } else if (entity === "hyphen") {
    return new Ok("\u{002010}");
  } else if (entity === "iacute") {
    return new Ok("\u{0000ed}");
  } else if (entity === "ic") {
    return new Ok("\u{002063}");
  } else if (entity === "icirc") {
    return new Ok("\u{0000ee}");
  } else if (entity === "icy") {
    return new Ok("\u{000438}");
  } else if (entity === "iecy") {
    return new Ok("\u{000435}");
  } else if (entity === "iexcl") {
    return new Ok("\u{0000a1}");
  } else if (entity === "iff") {
    return new Ok("\u{0021d4}");
  } else if (entity === "ifr") {
    return new Ok("\u{01d526}");
  } else if (entity === "igrave") {
    return new Ok("\u{0000ec}");
  } else if (entity === "ii") {
    return new Ok("\u{002148}");
  } else if (entity === "iiiint") {
    return new Ok("\u{002a0c}");
  } else if (entity === "iiint") {
    return new Ok("\u{00222d}");
  } else if (entity === "iinfin") {
    return new Ok("\u{0029dc}");
  } else if (entity === "iiota") {
    return new Ok("\u{002129}");
  } else if (entity === "ijlig") {
    return new Ok("\u{000133}");
  } else if (entity === "imacr") {
    return new Ok("\u{00012b}");
  } else if (entity === "image") {
    return new Ok("\u{002111}");
  } else if (entity === "imagline") {
    return new Ok("\u{002110}");
  } else if (entity === "imagpart") {
    return new Ok("\u{002111}");
  } else if (entity === "imath") {
    return new Ok("\u{000131}");
  } else if (entity === "imof") {
    return new Ok("\u{0022b7}");
  } else if (entity === "imped") {
    return new Ok("\u{0001b5}");
  } else if (entity === "in") {
    return new Ok("\u{002208}");
  } else if (entity === "incare") {
    return new Ok("\u{002105}");
  } else if (entity === "infin") {
    return new Ok("\u{00221e}");
  } else if (entity === "infintie") {
    return new Ok("\u{0029dd}");
  } else if (entity === "inodot") {
    return new Ok("\u{000131}");
  } else if (entity === "int") {
    return new Ok("\u{00222b}");
  } else if (entity === "intcal") {
    return new Ok("\u{0022ba}");
  } else if (entity === "integers") {
    return new Ok("\u{002124}");
  } else if (entity === "intercal") {
    return new Ok("\u{0022ba}");
  } else if (entity === "intlarhk") {
    return new Ok("\u{002a17}");
  } else if (entity === "intprod") {
    return new Ok("\u{002a3c}");
  } else if (entity === "iocy") {
    return new Ok("\u{000451}");
  } else if (entity === "iogon") {
    return new Ok("\u{00012f}");
  } else if (entity === "iopf") {
    return new Ok("\u{01d55a}");
  } else if (entity === "iota") {
    return new Ok("\u{0003b9}");
  } else if (entity === "iprod") {
    return new Ok("\u{002a3c}");
  } else if (entity === "iquest") {
    return new Ok("\u{0000bf}");
  } else if (entity === "iscr") {
    return new Ok("\u{01d4be}");
  } else if (entity === "isin") {
    return new Ok("\u{002208}");
  } else if (entity === "isinE") {
    return new Ok("\u{0022f9}");
  } else if (entity === "isindot") {
    return new Ok("\u{0022f5}");
  } else if (entity === "isins") {
    return new Ok("\u{0022f4}");
  } else if (entity === "isinsv") {
    return new Ok("\u{0022f3}");
  } else if (entity === "isinv") {
    return new Ok("\u{002208}");
  } else if (entity === "it") {
    return new Ok("\u{002062}");
  } else if (entity === "itilde") {
    return new Ok("\u{000129}");
  } else if (entity === "iukcy") {
    return new Ok("\u{000456}");
  } else if (entity === "iuml") {
    return new Ok("\u{0000ef}");
  } else if (entity === "jcirc") {
    return new Ok("\u{000135}");
  } else if (entity === "jcy") {
    return new Ok("\u{000439}");
  } else if (entity === "jfr") {
    return new Ok("\u{01d527}");
  } else if (entity === "jmath") {
    return new Ok("\u{000237}");
  } else if (entity === "jopf") {
    return new Ok("\u{01d55b}");
  } else if (entity === "jscr") {
    return new Ok("\u{01d4bf}");
  } else if (entity === "jsercy") {
    return new Ok("\u{000458}");
  } else if (entity === "jukcy") {
    return new Ok("\u{000454}");
  } else if (entity === "kappa") {
    return new Ok("\u{0003ba}");
  } else if (entity === "kappav") {
    return new Ok("\u{0003f0}");
  } else if (entity === "kcedil") {
    return new Ok("\u{000137}");
  } else if (entity === "kcy") {
    return new Ok("\u{00043a}");
  } else if (entity === "kfr") {
    return new Ok("\u{01d528}");
  } else if (entity === "kgreen") {
    return new Ok("\u{000138}");
  } else if (entity === "khcy") {
    return new Ok("\u{000445}");
  } else if (entity === "kjcy") {
    return new Ok("\u{00045c}");
  } else if (entity === "kopf") {
    return new Ok("\u{01d55c}");
  } else if (entity === "kscr") {
    return new Ok("\u{01d4c0}");
  } else if (entity === "lAarr") {
    return new Ok("\u{0021da}");
  } else if (entity === "lArr") {
    return new Ok("\u{0021d0}");
  } else if (entity === "lAtail") {
    return new Ok("\u{00291b}");
  } else if (entity === "lBarr") {
    return new Ok("\u{00290e}");
  } else if (entity === "lE") {
    return new Ok("\u{002266}");
  } else if (entity === "lEg") {
    return new Ok("\u{002a8b}");
  } else if (entity === "lHar") {
    return new Ok("\u{002962}");
  } else if (entity === "lacute") {
    return new Ok("\u{00013a}");
  } else if (entity === "laemptyv") {
    return new Ok("\u{0029b4}");
  } else if (entity === "lagran") {
    return new Ok("\u{002112}");
  } else if (entity === "lambda") {
    return new Ok("\u{0003bb}");
  } else if (entity === "lang") {
    return new Ok("\u{0027e8}");
  } else if (entity === "langd") {
    return new Ok("\u{002991}");
  } else if (entity === "langle") {
    return new Ok("\u{0027e8}");
  } else if (entity === "lap") {
    return new Ok("\u{002a85}");
  } else if (entity === "laquo") {
    return new Ok("\u{0000ab}");
  } else if (entity === "larr") {
    return new Ok("\u{002190}");
  } else if (entity === "larrb") {
    return new Ok("\u{0021e4}");
  } else if (entity === "larrbfs") {
    return new Ok("\u{00291f}");
  } else if (entity === "larrfs") {
    return new Ok("\u{00291d}");
  } else if (entity === "larrhk") {
    return new Ok("\u{0021a9}");
  } else if (entity === "larrlp") {
    return new Ok("\u{0021ab}");
  } else if (entity === "larrpl") {
    return new Ok("\u{002939}");
  } else if (entity === "larrsim") {
    return new Ok("\u{002973}");
  } else if (entity === "larrtl") {
    return new Ok("\u{0021a2}");
  } else if (entity === "lat") {
    return new Ok("\u{002aab}");
  } else if (entity === "latail") {
    return new Ok("\u{002919}");
  } else if (entity === "late") {
    return new Ok("\u{002aad}");
  } else if (entity === "lates") {
    return new Ok("\u{002aad}\u{00fe00}");
  } else if (entity === "lbarr") {
    return new Ok("\u{00290c}");
  } else if (entity === "lbbrk") {
    return new Ok("\u{002772}");
  } else if (entity === "lbrace") {
    return new Ok("\u{00007b}");
  } else if (entity === "lbrack") {
    return new Ok("\u{00005b}");
  } else if (entity === "lbrke") {
    return new Ok("\u{00298b}");
  } else if (entity === "lbrksld") {
    return new Ok("\u{00298f}");
  } else if (entity === "lbrkslu") {
    return new Ok("\u{00298d}");
  } else if (entity === "lcaron") {
    return new Ok("\u{00013e}");
  } else if (entity === "lcedil") {
    return new Ok("\u{00013c}");
  } else if (entity === "lceil") {
    return new Ok("\u{002308}");
  } else if (entity === "lcub") {
    return new Ok("\u{00007b}");
  } else if (entity === "lcy") {
    return new Ok("\u{00043b}");
  } else if (entity === "ldca") {
    return new Ok("\u{002936}");
  } else if (entity === "ldquo") {
    return new Ok("\u{00201c}");
  } else if (entity === "ldquor") {
    return new Ok("\u{00201e}");
  } else if (entity === "ldrdhar") {
    return new Ok("\u{002967}");
  } else if (entity === "ldrushar") {
    return new Ok("\u{00294b}");
  } else if (entity === "ldsh") {
    return new Ok("\u{0021b2}");
  } else if (entity === "le") {
    return new Ok("\u{002264}");
  } else if (entity === "leftarrow") {
    return new Ok("\u{002190}");
  } else if (entity === "leftarrowtail") {
    return new Ok("\u{0021a2}");
  } else if (entity === "leftharpoondown") {
    return new Ok("\u{0021bd}");
  } else if (entity === "leftharpoonup") {
    return new Ok("\u{0021bc}");
  } else if (entity === "leftleftarrows") {
    return new Ok("\u{0021c7}");
  } else if (entity === "leftrightarrow") {
    return new Ok("\u{002194}");
  } else if (entity === "leftrightarrows") {
    return new Ok("\u{0021c6}");
  } else if (entity === "leftrightharpoons") {
    return new Ok("\u{0021cb}");
  } else if (entity === "leftrightsquigarrow") {
    return new Ok("\u{0021ad}");
  } else if (entity === "leftthreetimes") {
    return new Ok("\u{0022cb}");
  } else if (entity === "leg") {
    return new Ok("\u{0022da}");
  } else if (entity === "leq") {
    return new Ok("\u{002264}");
  } else if (entity === "leqq") {
    return new Ok("\u{002266}");
  } else if (entity === "leqslant") {
    return new Ok("\u{002a7d}");
  } else if (entity === "les") {
    return new Ok("\u{002a7d}");
  } else if (entity === "lescc") {
    return new Ok("\u{002aa8}");
  } else if (entity === "lesdot") {
    return new Ok("\u{002a7f}");
  } else if (entity === "lesdoto") {
    return new Ok("\u{002a81}");
  } else if (entity === "lesdotor") {
    return new Ok("\u{002a83}");
  } else if (entity === "lesg") {
    return new Ok("\u{0022da}\u{00fe00}");
  } else if (entity === "lesges") {
    return new Ok("\u{002a93}");
  } else if (entity === "lessapprox") {
    return new Ok("\u{002a85}");
  } else if (entity === "lessdot") {
    return new Ok("\u{0022d6}");
  } else if (entity === "lesseqgtr") {
    return new Ok("\u{0022da}");
  } else if (entity === "lesseqqgtr") {
    return new Ok("\u{002a8b}");
  } else if (entity === "lessgtr") {
    return new Ok("\u{002276}");
  } else if (entity === "lesssim") {
    return new Ok("\u{002272}");
  } else if (entity === "lfisht") {
    return new Ok("\u{00297c}");
  } else if (entity === "lfloor") {
    return new Ok("\u{00230a}");
  } else if (entity === "lfr") {
    return new Ok("\u{01d529}");
  } else if (entity === "lg") {
    return new Ok("\u{002276}");
  } else if (entity === "lgE") {
    return new Ok("\u{002a91}");
  } else if (entity === "lhard") {
    return new Ok("\u{0021bd}");
  } else if (entity === "lharu") {
    return new Ok("\u{0021bc}");
  } else if (entity === "lharul") {
    return new Ok("\u{00296a}");
  } else if (entity === "lhblk") {
    return new Ok("\u{002584}");
  } else if (entity === "ljcy") {
    return new Ok("\u{000459}");
  } else if (entity === "ll") {
    return new Ok("\u{00226a}");
  } else if (entity === "llarr") {
    return new Ok("\u{0021c7}");
  } else if (entity === "llcorner") {
    return new Ok("\u{00231e}");
  } else if (entity === "llhard") {
    return new Ok("\u{00296b}");
  } else if (entity === "lltri") {
    return new Ok("\u{0025fa}");
  } else if (entity === "lmidot") {
    return new Ok("\u{000140}");
  } else if (entity === "lmoust") {
    return new Ok("\u{0023b0}");
  } else if (entity === "lmoustache") {
    return new Ok("\u{0023b0}");
  } else if (entity === "lnE") {
    return new Ok("\u{002268}");
  } else if (entity === "lnap") {
    return new Ok("\u{002a89}");
  } else if (entity === "lnapprox") {
    return new Ok("\u{002a89}");
  } else if (entity === "lne") {
    return new Ok("\u{002a87}");
  } else if (entity === "lneq") {
    return new Ok("\u{002a87}");
  } else if (entity === "lneqq") {
    return new Ok("\u{002268}");
  } else if (entity === "lnsim") {
    return new Ok("\u{0022e6}");
  } else if (entity === "loang") {
    return new Ok("\u{0027ec}");
  } else if (entity === "loarr") {
    return new Ok("\u{0021fd}");
  } else if (entity === "lobrk") {
    return new Ok("\u{0027e6}");
  } else if (entity === "longleftarrow") {
    return new Ok("\u{0027f5}");
  } else if (entity === "longleftrightarrow") {
    return new Ok("\u{0027f7}");
  } else if (entity === "longmapsto") {
    return new Ok("\u{0027fc}");
  } else if (entity === "longrightarrow") {
    return new Ok("\u{0027f6}");
  } else if (entity === "looparrowleft") {
    return new Ok("\u{0021ab}");
  } else if (entity === "looparrowright") {
    return new Ok("\u{0021ac}");
  } else if (entity === "lopar") {
    return new Ok("\u{002985}");
  } else if (entity === "lopf") {
    return new Ok("\u{01d55d}");
  } else if (entity === "loplus") {
    return new Ok("\u{002a2d}");
  } else if (entity === "lotimes") {
    return new Ok("\u{002a34}");
  } else if (entity === "lowast") {
    return new Ok("\u{002217}");
  } else if (entity === "lowbar") {
    return new Ok("\u{00005f}");
  } else if (entity === "loz") {
    return new Ok("\u{0025ca}");
  } else if (entity === "lozenge") {
    return new Ok("\u{0025ca}");
  } else if (entity === "lozf") {
    return new Ok("\u{0029eb}");
  } else if (entity === "lpar") {
    return new Ok("\u{000028}");
  } else if (entity === "lparlt") {
    return new Ok("\u{002993}");
  } else if (entity === "lrarr") {
    return new Ok("\u{0021c6}");
  } else if (entity === "lrcorner") {
    return new Ok("\u{00231f}");
  } else if (entity === "lrhar") {
    return new Ok("\u{0021cb}");
  } else if (entity === "lrhard") {
    return new Ok("\u{00296d}");
  } else if (entity === "lrm") {
    return new Ok("\u{00200e}");
  } else if (entity === "lrtri") {
    return new Ok("\u{0022bf}");
  } else if (entity === "lsaquo") {
    return new Ok("\u{002039}");
  } else if (entity === "lscr") {
    return new Ok("\u{01d4c1}");
  } else if (entity === "lsh") {
    return new Ok("\u{0021b0}");
  } else if (entity === "lsim") {
    return new Ok("\u{002272}");
  } else if (entity === "lsime") {
    return new Ok("\u{002a8d}");
  } else if (entity === "lsimg") {
    return new Ok("\u{002a8f}");
  } else if (entity === "lsqb") {
    return new Ok("\u{00005b}");
  } else if (entity === "lsquo") {
    return new Ok("\u{002018}");
  } else if (entity === "lsquor") {
    return new Ok("\u{00201a}");
  } else if (entity === "lstrok") {
    return new Ok("\u{000142}");
  } else if (entity === "lt") {
    return new Ok("\u{00003c}");
  } else if (entity === "ltcc") {
    return new Ok("\u{002aa6}");
  } else if (entity === "ltcir") {
    return new Ok("\u{002a79}");
  } else if (entity === "ltdot") {
    return new Ok("\u{0022d6}");
  } else if (entity === "lthree") {
    return new Ok("\u{0022cb}");
  } else if (entity === "ltimes") {
    return new Ok("\u{0022c9}");
  } else if (entity === "ltlarr") {
    return new Ok("\u{002976}");
  } else if (entity === "ltquest") {
    return new Ok("\u{002a7b}");
  } else if (entity === "ltrPar") {
    return new Ok("\u{002996}");
  } else if (entity === "ltri") {
    return new Ok("\u{0025c3}");
  } else if (entity === "ltrie") {
    return new Ok("\u{0022b4}");
  } else if (entity === "ltrif") {
    return new Ok("\u{0025c2}");
  } else if (entity === "lurdshar") {
    return new Ok("\u{00294a}");
  } else if (entity === "luruhar") {
    return new Ok("\u{002966}");
  } else if (entity === "lvertneqq") {
    return new Ok("\u{002268}\u{00fe00}");
  } else if (entity === "lvnE") {
    return new Ok("\u{002268}\u{00fe00}");
  } else if (entity === "mDDot") {
    return new Ok("\u{00223a}");
  } else if (entity === "macr") {
    return new Ok("\u{0000af}");
  } else if (entity === "male") {
    return new Ok("\u{002642}");
  } else if (entity === "malt") {
    return new Ok("\u{002720}");
  } else if (entity === "maltese") {
    return new Ok("\u{002720}");
  } else if (entity === "map") {
    return new Ok("\u{0021a6}");
  } else if (entity === "mapsto") {
    return new Ok("\u{0021a6}");
  } else if (entity === "mapstodown") {
    return new Ok("\u{0021a7}");
  } else if (entity === "mapstoleft") {
    return new Ok("\u{0021a4}");
  } else if (entity === "mapstoup") {
    return new Ok("\u{0021a5}");
  } else if (entity === "marker") {
    return new Ok("\u{0025ae}");
  } else if (entity === "mcomma") {
    return new Ok("\u{002a29}");
  } else if (entity === "mcy") {
    return new Ok("\u{00043c}");
  } else if (entity === "mdash") {
    return new Ok("\u{002014}");
  } else if (entity === "measuredangle") {
    return new Ok("\u{002221}");
  } else if (entity === "mfr") {
    return new Ok("\u{01d52a}");
  } else if (entity === "mho") {
    return new Ok("\u{002127}");
  } else if (entity === "micro") {
    return new Ok("\u{0000b5}");
  } else if (entity === "mid") {
    return new Ok("\u{002223}");
  } else if (entity === "midast") {
    return new Ok("\u{00002a}");
  } else if (entity === "midcir") {
    return new Ok("\u{002af0}");
  } else if (entity === "middot") {
    return new Ok("\u{0000b7}");
  } else if (entity === "minus") {
    return new Ok("\u{002212}");
  } else if (entity === "minusb") {
    return new Ok("\u{00229f}");
  } else if (entity === "minusd") {
    return new Ok("\u{002238}");
  } else if (entity === "minusdu") {
    return new Ok("\u{002a2a}");
  } else if (entity === "mlcp") {
    return new Ok("\u{002adb}");
  } else if (entity === "mldr") {
    return new Ok("\u{002026}");
  } else if (entity === "mnplus") {
    return new Ok("\u{002213}");
  } else if (entity === "models") {
    return new Ok("\u{0022a7}");
  } else if (entity === "mopf") {
    return new Ok("\u{01d55e}");
  } else if (entity === "mp") {
    return new Ok("\u{002213}");
  } else if (entity === "mscr") {
    return new Ok("\u{01d4c2}");
  } else if (entity === "mstpos") {
    return new Ok("\u{00223e}");
  } else if (entity === "mu") {
    return new Ok("\u{0003bc}");
  } else if (entity === "multimap") {
    return new Ok("\u{0022b8}");
  } else if (entity === "mumap") {
    return new Ok("\u{0022b8}");
  } else if (entity === "nGg") {
    return new Ok("\u{0022d9}\u{000338}");
  } else if (entity === "nGt") {
    return new Ok("\u{00226b}\u{0020d2}");
  } else if (entity === "nGtv") {
    return new Ok("\u{00226b}\u{000338}");
  } else if (entity === "nLeftarrow") {
    return new Ok("\u{0021cd}");
  } else if (entity === "nLeftrightarrow") {
    return new Ok("\u{0021ce}");
  } else if (entity === "nLl") {
    return new Ok("\u{0022d8}\u{000338}");
  } else if (entity === "nLt") {
    return new Ok("\u{00226a}\u{0020d2}");
  } else if (entity === "nLtv") {
    return new Ok("\u{00226a}\u{000338}");
  } else if (entity === "nRightarrow") {
    return new Ok("\u{0021cf}");
  } else if (entity === "nVDash") {
    return new Ok("\u{0022af}");
  } else if (entity === "nVdash") {
    return new Ok("\u{0022ae}");
  } else if (entity === "nabla") {
    return new Ok("\u{002207}");
  } else if (entity === "nacute") {
    return new Ok("\u{000144}");
  } else if (entity === "nang") {
    return new Ok("\u{002220}\u{0020d2}");
  } else if (entity === "nap") {
    return new Ok("\u{002249}");
  } else if (entity === "napE") {
    return new Ok("\u{002a70}\u{000338}");
  } else if (entity === "napid") {
    return new Ok("\u{00224b}\u{000338}");
  } else if (entity === "napos") {
    return new Ok("\u{000149}");
  } else if (entity === "napprox") {
    return new Ok("\u{002249}");
  } else if (entity === "natur") {
    return new Ok("\u{00266e}");
  } else if (entity === "natural") {
    return new Ok("\u{00266e}");
  } else if (entity === "naturals") {
    return new Ok("\u{002115}");
  } else if (entity === "nbsp") {
    return new Ok("\u{0000a0}");
  } else if (entity === "nbump") {
    return new Ok("\u{00224e}\u{000338}");
  } else if (entity === "nbumpe") {
    return new Ok("\u{00224f}\u{000338}");
  } else if (entity === "ncap") {
    return new Ok("\u{002a43}");
  } else if (entity === "ncaron") {
    return new Ok("\u{000148}");
  } else if (entity === "ncedil") {
    return new Ok("\u{000146}");
  } else if (entity === "ncong") {
    return new Ok("\u{002247}");
  } else if (entity === "ncongdot") {
    return new Ok("\u{002a6d}\u{000338}");
  } else if (entity === "ncup") {
    return new Ok("\u{002a42}");
  } else if (entity === "ncy") {
    return new Ok("\u{00043d}");
  } else if (entity === "ndash") {
    return new Ok("\u{002013}");
  } else if (entity === "ne") {
    return new Ok("\u{002260}");
  } else if (entity === "neArr") {
    return new Ok("\u{0021d7}");
  } else if (entity === "nearhk") {
    return new Ok("\u{002924}");
  } else if (entity === "nearr") {
    return new Ok("\u{002197}");
  } else if (entity === "nearrow") {
    return new Ok("\u{002197}");
  } else if (entity === "nedot") {
    return new Ok("\u{002250}\u{000338}");
  } else if (entity === "nequiv") {
    return new Ok("\u{002262}");
  } else if (entity === "nesear") {
    return new Ok("\u{002928}");
  } else if (entity === "nesim") {
    return new Ok("\u{002242}\u{000338}");
  } else if (entity === "nexist") {
    return new Ok("\u{002204}");
  } else if (entity === "nexists") {
    return new Ok("\u{002204}");
  } else if (entity === "nfr") {
    return new Ok("\u{01d52b}");
  } else if (entity === "ngE") {
    return new Ok("\u{002267}\u{000338}");
  } else if (entity === "nge") {
    return new Ok("\u{002271}");
  } else if (entity === "ngeq") {
    return new Ok("\u{002271}");
  } else if (entity === "ngeqq") {
    return new Ok("\u{002267}\u{000338}");
  } else if (entity === "ngeqslant") {
    return new Ok("\u{002a7e}\u{000338}");
  } else if (entity === "nges") {
    return new Ok("\u{002a7e}\u{000338}");
  } else if (entity === "ngsim") {
    return new Ok("\u{002275}");
  } else if (entity === "ngt") {
    return new Ok("\u{00226f}");
  } else if (entity === "ngtr") {
    return new Ok("\u{00226f}");
  } else if (entity === "nhArr") {
    return new Ok("\u{0021ce}");
  } else if (entity === "nharr") {
    return new Ok("\u{0021ae}");
  } else if (entity === "nhpar") {
    return new Ok("\u{002af2}");
  } else if (entity === "ni") {
    return new Ok("\u{00220b}");
  } else if (entity === "nis") {
    return new Ok("\u{0022fc}");
  } else if (entity === "nisd") {
    return new Ok("\u{0022fa}");
  } else if (entity === "niv") {
    return new Ok("\u{00220b}");
  } else if (entity === "njcy") {
    return new Ok("\u{00045a}");
  } else if (entity === "nlArr") {
    return new Ok("\u{0021cd}");
  } else if (entity === "nlE") {
    return new Ok("\u{002266}\u{000338}");
  } else if (entity === "nlarr") {
    return new Ok("\u{00219a}");
  } else if (entity === "nldr") {
    return new Ok("\u{002025}");
  } else if (entity === "nle") {
    return new Ok("\u{002270}");
  } else if (entity === "nleftarrow") {
    return new Ok("\u{00219a}");
  } else if (entity === "nleftrightarrow") {
    return new Ok("\u{0021ae}");
  } else if (entity === "nleq") {
    return new Ok("\u{002270}");
  } else if (entity === "nleqq") {
    return new Ok("\u{002266}\u{000338}");
  } else if (entity === "nleqslant") {
    return new Ok("\u{002a7d}\u{000338}");
  } else if (entity === "nles") {
    return new Ok("\u{002a7d}\u{000338}");
  } else if (entity === "nless") {
    return new Ok("\u{00226e}");
  } else if (entity === "nlsim") {
    return new Ok("\u{002274}");
  } else if (entity === "nlt") {
    return new Ok("\u{00226e}");
  } else if (entity === "nltri") {
    return new Ok("\u{0022ea}");
  } else if (entity === "nltrie") {
    return new Ok("\u{0022ec}");
  } else if (entity === "nmid") {
    return new Ok("\u{002224}");
  } else if (entity === "nopf") {
    return new Ok("\u{01d55f}");
  } else if (entity === "not") {
    return new Ok("\u{0000ac}");
  } else if (entity === "notin") {
    return new Ok("\u{002209}");
  } else if (entity === "notinE") {
    return new Ok("\u{0022f9}\u{000338}");
  } else if (entity === "notindot") {
    return new Ok("\u{0022f5}\u{000338}");
  } else if (entity === "notinva") {
    return new Ok("\u{002209}");
  } else if (entity === "notinvb") {
    return new Ok("\u{0022f7}");
  } else if (entity === "notinvc") {
    return new Ok("\u{0022f6}");
  } else if (entity === "notni") {
    return new Ok("\u{00220c}");
  } else if (entity === "notniva") {
    return new Ok("\u{00220c}");
  } else if (entity === "notnivb") {
    return new Ok("\u{0022fe}");
  } else if (entity === "notnivc") {
    return new Ok("\u{0022fd}");
  } else if (entity === "npar") {
    return new Ok("\u{002226}");
  } else if (entity === "nparallel") {
    return new Ok("\u{002226}");
  } else if (entity === "nparsl") {
    return new Ok("\u{002afd}\u{0020e5}");
  } else if (entity === "npart") {
    return new Ok("\u{002202}\u{000338}");
  } else if (entity === "npolint") {
    return new Ok("\u{002a14}");
  } else if (entity === "npr") {
    return new Ok("\u{002280}");
  } else if (entity === "nprcue") {
    return new Ok("\u{0022e0}");
  } else if (entity === "npre") {
    return new Ok("\u{002aaf}\u{000338}");
  } else if (entity === "nprec") {
    return new Ok("\u{002280}");
  } else if (entity === "npreceq") {
    return new Ok("\u{002aaf}\u{000338}");
  } else if (entity === "nrArr") {
    return new Ok("\u{0021cf}");
  } else if (entity === "nrarr") {
    return new Ok("\u{00219b}");
  } else if (entity === "nrarrc") {
    return new Ok("\u{002933}\u{000338}");
  } else if (entity === "nrarrw") {
    return new Ok("\u{00219d}\u{000338}");
  } else if (entity === "nrightarrow") {
    return new Ok("\u{00219b}");
  } else if (entity === "nrtri") {
    return new Ok("\u{0022eb}");
  } else if (entity === "nrtrie") {
    return new Ok("\u{0022ed}");
  } else if (entity === "nsc") {
    return new Ok("\u{002281}");
  } else if (entity === "nsccue") {
    return new Ok("\u{0022e1}");
  } else if (entity === "nsce") {
    return new Ok("\u{002ab0}\u{000338}");
  } else if (entity === "nscr") {
    return new Ok("\u{01d4c3}");
  } else if (entity === "nshortmid") {
    return new Ok("\u{002224}");
  } else if (entity === "nshortparallel") {
    return new Ok("\u{002226}");
  } else if (entity === "nsim") {
    return new Ok("\u{002241}");
  } else if (entity === "nsime") {
    return new Ok("\u{002244}");
  } else if (entity === "nsimeq") {
    return new Ok("\u{002244}");
  } else if (entity === "nsmid") {
    return new Ok("\u{002224}");
  } else if (entity === "nspar") {
    return new Ok("\u{002226}");
  } else if (entity === "nsqsube") {
    return new Ok("\u{0022e2}");
  } else if (entity === "nsqsupe") {
    return new Ok("\u{0022e3}");
  } else if (entity === "nsub") {
    return new Ok("\u{002284}");
  } else if (entity === "nsubE") {
    return new Ok("\u{002ac5}\u{000338}");
  } else if (entity === "nsube") {
    return new Ok("\u{002288}");
  } else if (entity === "nsubset") {
    return new Ok("\u{002282}\u{0020d2}");
  } else if (entity === "nsubseteq") {
    return new Ok("\u{002288}");
  } else if (entity === "nsubseteqq") {
    return new Ok("\u{002ac5}\u{000338}");
  } else if (entity === "nsucc") {
    return new Ok("\u{002281}");
  } else if (entity === "nsucceq") {
    return new Ok("\u{002ab0}\u{000338}");
  } else if (entity === "nsup") {
    return new Ok("\u{002285}");
  } else if (entity === "nsupE") {
    return new Ok("\u{002ac6}\u{000338}");
  } else if (entity === "nsupe") {
    return new Ok("\u{002289}");
  } else if (entity === "nsupset") {
    return new Ok("\u{002283}\u{0020d2}");
  } else if (entity === "nsupseteq") {
    return new Ok("\u{002289}");
  } else if (entity === "nsupseteqq") {
    return new Ok("\u{002ac6}\u{000338}");
  } else if (entity === "ntgl") {
    return new Ok("\u{002279}");
  } else if (entity === "ntilde") {
    return new Ok("\u{0000f1}");
  } else if (entity === "ntlg") {
    return new Ok("\u{002278}");
  } else if (entity === "ntriangleleft") {
    return new Ok("\u{0022ea}");
  } else if (entity === "ntrianglelefteq") {
    return new Ok("\u{0022ec}");
  } else if (entity === "ntriangleright") {
    return new Ok("\u{0022eb}");
  } else if (entity === "ntrianglerighteq") {
    return new Ok("\u{0022ed}");
  } else if (entity === "nu") {
    return new Ok("\u{0003bd}");
  } else if (entity === "num") {
    return new Ok("\u{000023}");
  } else if (entity === "numero") {
    return new Ok("\u{002116}");
  } else if (entity === "numsp") {
    return new Ok("\u{002007}");
  } else if (entity === "nvDash") {
    return new Ok("\u{0022ad}");
  } else if (entity === "nvHarr") {
    return new Ok("\u{002904}");
  } else if (entity === "nvap") {
    return new Ok("\u{00224d}\u{0020d2}");
  } else if (entity === "nvdash") {
    return new Ok("\u{0022ac}");
  } else if (entity === "nvge") {
    return new Ok("\u{002265}\u{0020d2}");
  } else if (entity === "nvgt") {
    return new Ok("\u{00003e}\u{0020d2}");
  } else if (entity === "nvinfin") {
    return new Ok("\u{0029de}");
  } else if (entity === "nvlArr") {
    return new Ok("\u{002902}");
  } else if (entity === "nvle") {
    return new Ok("\u{002264}\u{0020d2}");
  } else if (entity === "nvlt") {
    return new Ok("\u{00003c}\u{0020d2}");
  } else if (entity === "nvltrie") {
    return new Ok("\u{0022b4}\u{0020d2}");
  } else if (entity === "nvrArr") {
    return new Ok("\u{002903}");
  } else if (entity === "nvrtrie") {
    return new Ok("\u{0022b5}\u{0020d2}");
  } else if (entity === "nvsim") {
    return new Ok("\u{00223c}\u{0020d2}");
  } else if (entity === "nwArr") {
    return new Ok("\u{0021d6}");
  } else if (entity === "nwarhk") {
    return new Ok("\u{002923}");
  } else if (entity === "nwarr") {
    return new Ok("\u{002196}");
  } else if (entity === "nwarrow") {
    return new Ok("\u{002196}");
  } else if (entity === "nwnear") {
    return new Ok("\u{002927}");
  } else if (entity === "oS") {
    return new Ok("\u{0024c8}");
  } else if (entity === "oacute") {
    return new Ok("\u{0000f3}");
  } else if (entity === "oast") {
    return new Ok("\u{00229b}");
  } else if (entity === "ocir") {
    return new Ok("\u{00229a}");
  } else if (entity === "ocirc") {
    return new Ok("\u{0000f4}");
  } else if (entity === "ocy") {
    return new Ok("\u{00043e}");
  } else if (entity === "odash") {
    return new Ok("\u{00229d}");
  } else if (entity === "odblac") {
    return new Ok("\u{000151}");
  } else if (entity === "odiv") {
    return new Ok("\u{002a38}");
  } else if (entity === "odot") {
    return new Ok("\u{002299}");
  } else if (entity === "odsold") {
    return new Ok("\u{0029bc}");
  } else if (entity === "oelig") {
    return new Ok("\u{000153}");
  } else if (entity === "ofcir") {
    return new Ok("\u{0029bf}");
  } else if (entity === "ofr") {
    return new Ok("\u{01d52c}");
  } else if (entity === "ogon") {
    return new Ok("\u{0002db}");
  } else if (entity === "ograve") {
    return new Ok("\u{0000f2}");
  } else if (entity === "ogt") {
    return new Ok("\u{0029c1}");
  } else if (entity === "ohbar") {
    return new Ok("\u{0029b5}");
  } else if (entity === "ohm") {
    return new Ok("\u{0003a9}");
  } else if (entity === "oint") {
    return new Ok("\u{00222e}");
  } else if (entity === "olarr") {
    return new Ok("\u{0021ba}");
  } else if (entity === "olcir") {
    return new Ok("\u{0029be}");
  } else if (entity === "olcross") {
    return new Ok("\u{0029bb}");
  } else if (entity === "oline") {
    return new Ok("\u{00203e}");
  } else if (entity === "olt") {
    return new Ok("\u{0029c0}");
  } else if (entity === "omacr") {
    return new Ok("\u{00014d}");
  } else if (entity === "omega") {
    return new Ok("\u{0003c9}");
  } else if (entity === "omicron") {
    return new Ok("\u{0003bf}");
  } else if (entity === "omid") {
    return new Ok("\u{0029b6}");
  } else if (entity === "ominus") {
    return new Ok("\u{002296}");
  } else if (entity === "oopf") {
    return new Ok("\u{01d560}");
  } else if (entity === "opar") {
    return new Ok("\u{0029b7}");
  } else if (entity === "operp") {
    return new Ok("\u{0029b9}");
  } else if (entity === "oplus") {
    return new Ok("\u{002295}");
  } else if (entity === "or") {
    return new Ok("\u{002228}");
  } else if (entity === "orarr") {
    return new Ok("\u{0021bb}");
  } else if (entity === "ord") {
    return new Ok("\u{002a5d}");
  } else if (entity === "order") {
    return new Ok("\u{002134}");
  } else if (entity === "orderof") {
    return new Ok("\u{002134}");
  } else if (entity === "ordf") {
    return new Ok("\u{0000aa}");
  } else if (entity === "ordm") {
    return new Ok("\u{0000ba}");
  } else if (entity === "origof") {
    return new Ok("\u{0022b6}");
  } else if (entity === "oror") {
    return new Ok("\u{002a56}");
  } else if (entity === "orslope") {
    return new Ok("\u{002a57}");
  } else if (entity === "orv") {
    return new Ok("\u{002a5b}");
  } else if (entity === "oscr") {
    return new Ok("\u{002134}");
  } else if (entity === "oslash") {
    return new Ok("\u{0000f8}");
  } else if (entity === "osol") {
    return new Ok("\u{002298}");
  } else if (entity === "otilde") {
    return new Ok("\u{0000f5}");
  } else if (entity === "otimes") {
    return new Ok("\u{002297}");
  } else if (entity === "otimesas") {
    return new Ok("\u{002a36}");
  } else if (entity === "ouml") {
    return new Ok("\u{0000f6}");
  } else if (entity === "ovbar") {
    return new Ok("\u{00233d}");
  } else if (entity === "par") {
    return new Ok("\u{002225}");
  } else if (entity === "para") {
    return new Ok("\u{0000b6}");
  } else if (entity === "parallel") {
    return new Ok("\u{002225}");
  } else if (entity === "parsim") {
    return new Ok("\u{002af3}");
  } else if (entity === "parsl") {
    return new Ok("\u{002afd}");
  } else if (entity === "part") {
    return new Ok("\u{002202}");
  } else if (entity === "pcy") {
    return new Ok("\u{00043f}");
  } else if (entity === "percnt") {
    return new Ok("\u{000025}");
  } else if (entity === "period") {
    return new Ok("\u{00002e}");
  } else if (entity === "permil") {
    return new Ok("\u{002030}");
  } else if (entity === "perp") {
    return new Ok("\u{0022a5}");
  } else if (entity === "pertenk") {
    return new Ok("\u{002031}");
  } else if (entity === "pfr") {
    return new Ok("\u{01d52d}");
  } else if (entity === "phi") {
    return new Ok("\u{0003c6}");
  } else if (entity === "phiv") {
    return new Ok("\u{0003d5}");
  } else if (entity === "phmmat") {
    return new Ok("\u{002133}");
  } else if (entity === "phone") {
    return new Ok("\u{00260e}");
  } else if (entity === "pi") {
    return new Ok("\u{0003c0}");
  } else if (entity === "pitchfork") {
    return new Ok("\u{0022d4}");
  } else if (entity === "piv") {
    return new Ok("\u{0003d6}");
  } else if (entity === "planck") {
    return new Ok("\u{00210f}");
  } else if (entity === "planckh") {
    return new Ok("\u{00210e}");
  } else if (entity === "plankv") {
    return new Ok("\u{00210f}");
  } else if (entity === "plus") {
    return new Ok("\u{00002b}");
  } else if (entity === "plusacir") {
    return new Ok("\u{002a23}");
  } else if (entity === "plusb") {
    return new Ok("\u{00229e}");
  } else if (entity === "pluscir") {
    return new Ok("\u{002a22}");
  } else if (entity === "plusdo") {
    return new Ok("\u{002214}");
  } else if (entity === "plusdu") {
    return new Ok("\u{002a25}");
  } else if (entity === "pluse") {
    return new Ok("\u{002a72}");
  } else if (entity === "plusmn") {
    return new Ok("\u{0000b1}");
  } else if (entity === "plussim") {
    return new Ok("\u{002a26}");
  } else if (entity === "plustwo") {
    return new Ok("\u{002a27}");
  } else if (entity === "pm") {
    return new Ok("\u{0000b1}");
  } else if (entity === "pointint") {
    return new Ok("\u{002a15}");
  } else if (entity === "popf") {
    return new Ok("\u{01d561}");
  } else if (entity === "pound") {
    return new Ok("\u{0000a3}");
  } else if (entity === "pr") {
    return new Ok("\u{00227a}");
  } else if (entity === "prE") {
    return new Ok("\u{002ab3}");
  } else if (entity === "prap") {
    return new Ok("\u{002ab7}");
  } else if (entity === "prcue") {
    return new Ok("\u{00227c}");
  } else if (entity === "pre") {
    return new Ok("\u{002aaf}");
  } else if (entity === "prec") {
    return new Ok("\u{00227a}");
  } else if (entity === "precapprox") {
    return new Ok("\u{002ab7}");
  } else if (entity === "preccurlyeq") {
    return new Ok("\u{00227c}");
  } else if (entity === "preceq") {
    return new Ok("\u{002aaf}");
  } else if (entity === "precnapprox") {
    return new Ok("\u{002ab9}");
  } else if (entity === "precneqq") {
    return new Ok("\u{002ab5}");
  } else if (entity === "precnsim") {
    return new Ok("\u{0022e8}");
  } else if (entity === "precsim") {
    return new Ok("\u{00227e}");
  } else if (entity === "prime") {
    return new Ok("\u{002032}");
  } else if (entity === "primes") {
    return new Ok("\u{002119}");
  } else if (entity === "prnE") {
    return new Ok("\u{002ab5}");
  } else if (entity === "prnap") {
    return new Ok("\u{002ab9}");
  } else if (entity === "prnsim") {
    return new Ok("\u{0022e8}");
  } else if (entity === "prod") {
    return new Ok("\u{00220f}");
  } else if (entity === "profalar") {
    return new Ok("\u{00232e}");
  } else if (entity === "profline") {
    return new Ok("\u{002312}");
  } else if (entity === "profsurf") {
    return new Ok("\u{002313}");
  } else if (entity === "prop") {
    return new Ok("\u{00221d}");
  } else if (entity === "propto") {
    return new Ok("\u{00221d}");
  } else if (entity === "prsim") {
    return new Ok("\u{00227e}");
  } else if (entity === "prurel") {
    return new Ok("\u{0022b0}");
  } else if (entity === "pscr") {
    return new Ok("\u{01d4c5}");
  } else if (entity === "psi") {
    return new Ok("\u{0003c8}");
  } else if (entity === "puncsp") {
    return new Ok("\u{002008}");
  } else if (entity === "qfr") {
    return new Ok("\u{01d52e}");
  } else if (entity === "qint") {
    return new Ok("\u{002a0c}");
  } else if (entity === "qopf") {
    return new Ok("\u{01d562}");
  } else if (entity === "qprime") {
    return new Ok("\u{002057}");
  } else if (entity === "qscr") {
    return new Ok("\u{01d4c6}");
  } else if (entity === "quaternions") {
    return new Ok("\u{00210d}");
  } else if (entity === "quatint") {
    return new Ok("\u{002a16}");
  } else if (entity === "quest") {
    return new Ok("\u{00003f}");
  } else if (entity === "questeq") {
    return new Ok("\u{00225f}");
  } else if (entity === "quot") {
    return new Ok("\u{000022}");
  } else if (entity === "rAarr") {
    return new Ok("\u{0021db}");
  } else if (entity === "rArr") {
    return new Ok("\u{0021d2}");
  } else if (entity === "rAtail") {
    return new Ok("\u{00291c}");
  } else if (entity === "rBarr") {
    return new Ok("\u{00290f}");
  } else if (entity === "rHar") {
    return new Ok("\u{002964}");
  } else if (entity === "race") {
    return new Ok("\u{00223d}\u{000331}");
  } else if (entity === "racute") {
    return new Ok("\u{000155}");
  } else if (entity === "radic") {
    return new Ok("\u{00221a}");
  } else if (entity === "raemptyv") {
    return new Ok("\u{0029b3}");
  } else if (entity === "rang") {
    return new Ok("\u{0027e9}");
  } else if (entity === "rangd") {
    return new Ok("\u{002992}");
  } else if (entity === "range") {
    return new Ok("\u{0029a5}");
  } else if (entity === "rangle") {
    return new Ok("\u{0027e9}");
  } else if (entity === "raquo") {
    return new Ok("\u{0000bb}");
  } else if (entity === "rarr") {
    return new Ok("\u{002192}");
  } else if (entity === "rarrap") {
    return new Ok("\u{002975}");
  } else if (entity === "rarrb") {
    return new Ok("\u{0021e5}");
  } else if (entity === "rarrbfs") {
    return new Ok("\u{002920}");
  } else if (entity === "rarrc") {
    return new Ok("\u{002933}");
  } else if (entity === "rarrfs") {
    return new Ok("\u{00291e}");
  } else if (entity === "rarrhk") {
    return new Ok("\u{0021aa}");
  } else if (entity === "rarrlp") {
    return new Ok("\u{0021ac}");
  } else if (entity === "rarrpl") {
    return new Ok("\u{002945}");
  } else if (entity === "rarrsim") {
    return new Ok("\u{002974}");
  } else if (entity === "rarrtl") {
    return new Ok("\u{0021a3}");
  } else if (entity === "rarrw") {
    return new Ok("\u{00219d}");
  } else if (entity === "ratail") {
    return new Ok("\u{00291a}");
  } else if (entity === "ratio") {
    return new Ok("\u{002236}");
  } else if (entity === "rationals") {
    return new Ok("\u{00211a}");
  } else if (entity === "rbarr") {
    return new Ok("\u{00290d}");
  } else if (entity === "rbbrk") {
    return new Ok("\u{002773}");
  } else if (entity === "rbrace") {
    return new Ok("\u{00007d}");
  } else if (entity === "rbrack") {
    return new Ok("\u{00005d}");
  } else if (entity === "rbrke") {
    return new Ok("\u{00298c}");
  } else if (entity === "rbrksld") {
    return new Ok("\u{00298e}");
  } else if (entity === "rbrkslu") {
    return new Ok("\u{002990}");
  } else if (entity === "rcaron") {
    return new Ok("\u{000159}");
  } else if (entity === "rcedil") {
    return new Ok("\u{000157}");
  } else if (entity === "rceil") {
    return new Ok("\u{002309}");
  } else if (entity === "rcub") {
    return new Ok("\u{00007d}");
  } else if (entity === "rcy") {
    return new Ok("\u{000440}");
  } else if (entity === "rdca") {
    return new Ok("\u{002937}");
  } else if (entity === "rdldhar") {
    return new Ok("\u{002969}");
  } else if (entity === "rdquo") {
    return new Ok("\u{00201d}");
  } else if (entity === "rdquor") {
    return new Ok("\u{00201d}");
  } else if (entity === "rdsh") {
    return new Ok("\u{0021b3}");
  } else if (entity === "real") {
    return new Ok("\u{00211c}");
  } else if (entity === "realine") {
    return new Ok("\u{00211b}");
  } else if (entity === "realpart") {
    return new Ok("\u{00211c}");
  } else if (entity === "reals") {
    return new Ok("\u{00211d}");
  } else if (entity === "rect") {
    return new Ok("\u{0025ad}");
  } else if (entity === "reg") {
    return new Ok("\u{0000ae}");
  } else if (entity === "rfisht") {
    return new Ok("\u{00297d}");
  } else if (entity === "rfloor") {
    return new Ok("\u{00230b}");
  } else if (entity === "rfr") {
    return new Ok("\u{01d52f}");
  } else if (entity === "rhard") {
    return new Ok("\u{0021c1}");
  } else if (entity === "rharu") {
    return new Ok("\u{0021c0}");
  } else if (entity === "rharul") {
    return new Ok("\u{00296c}");
  } else if (entity === "rho") {
    return new Ok("\u{0003c1}");
  } else if (entity === "rhov") {
    return new Ok("\u{0003f1}");
  } else if (entity === "rightarrow") {
    return new Ok("\u{002192}");
  } else if (entity === "rightarrowtail") {
    return new Ok("\u{0021a3}");
  } else if (entity === "rightharpoondown") {
    return new Ok("\u{0021c1}");
  } else if (entity === "rightharpoonup") {
    return new Ok("\u{0021c0}");
  } else if (entity === "rightleftarrows") {
    return new Ok("\u{0021c4}");
  } else if (entity === "rightleftharpoons") {
    return new Ok("\u{0021cc}");
  } else if (entity === "rightrightarrows") {
    return new Ok("\u{0021c9}");
  } else if (entity === "rightsquigarrow") {
    return new Ok("\u{00219d}");
  } else if (entity === "rightthreetimes") {
    return new Ok("\u{0022cc}");
  } else if (entity === "ring") {
    return new Ok("\u{0002da}");
  } else if (entity === "risingdotseq") {
    return new Ok("\u{002253}");
  } else if (entity === "rlarr") {
    return new Ok("\u{0021c4}");
  } else if (entity === "rlhar") {
    return new Ok("\u{0021cc}");
  } else if (entity === "rlm") {
    return new Ok("\u{00200f}");
  } else if (entity === "rmoust") {
    return new Ok("\u{0023b1}");
  } else if (entity === "rmoustache") {
    return new Ok("\u{0023b1}");
  } else if (entity === "rnmid") {
    return new Ok("\u{002aee}");
  } else if (entity === "roang") {
    return new Ok("\u{0027ed}");
  } else if (entity === "roarr") {
    return new Ok("\u{0021fe}");
  } else if (entity === "robrk") {
    return new Ok("\u{0027e7}");
  } else if (entity === "ropar") {
    return new Ok("\u{002986}");
  } else if (entity === "ropf") {
    return new Ok("\u{01d563}");
  } else if (entity === "roplus") {
    return new Ok("\u{002a2e}");
  } else if (entity === "rotimes") {
    return new Ok("\u{002a35}");
  } else if (entity === "rpar") {
    return new Ok("\u{000029}");
  } else if (entity === "rpargt") {
    return new Ok("\u{002994}");
  } else if (entity === "rppolint") {
    return new Ok("\u{002a12}");
  } else if (entity === "rrarr") {
    return new Ok("\u{0021c9}");
  } else if (entity === "rsaquo") {
    return new Ok("\u{00203a}");
  } else if (entity === "rscr") {
    return new Ok("\u{01d4c7}");
  } else if (entity === "rsh") {
    return new Ok("\u{0021b1}");
  } else if (entity === "rsqb") {
    return new Ok("\u{00005d}");
  } else if (entity === "rsquo") {
    return new Ok("\u{002019}");
  } else if (entity === "rsquor") {
    return new Ok("\u{002019}");
  } else if (entity === "rthree") {
    return new Ok("\u{0022cc}");
  } else if (entity === "rtimes") {
    return new Ok("\u{0022ca}");
  } else if (entity === "rtri") {
    return new Ok("\u{0025b9}");
  } else if (entity === "rtrie") {
    return new Ok("\u{0022b5}");
  } else if (entity === "rtrif") {
    return new Ok("\u{0025b8}");
  } else if (entity === "rtriltri") {
    return new Ok("\u{0029ce}");
  } else if (entity === "ruluhar") {
    return new Ok("\u{002968}");
  } else if (entity === "rx") {
    return new Ok("\u{00211e}");
  } else if (entity === "sacute") {
    return new Ok("\u{00015b}");
  } else if (entity === "sbquo") {
    return new Ok("\u{00201a}");
  } else if (entity === "sc") {
    return new Ok("\u{00227b}");
  } else if (entity === "scE") {
    return new Ok("\u{002ab4}");
  } else if (entity === "scap") {
    return new Ok("\u{002ab8}");
  } else if (entity === "scaron") {
    return new Ok("\u{000161}");
  } else if (entity === "sccue") {
    return new Ok("\u{00227d}");
  } else if (entity === "sce") {
    return new Ok("\u{002ab0}");
  } else if (entity === "scedil") {
    return new Ok("\u{00015f}");
  } else if (entity === "scirc") {
    return new Ok("\u{00015d}");
  } else if (entity === "scnE") {
    return new Ok("\u{002ab6}");
  } else if (entity === "scnap") {
    return new Ok("\u{002aba}");
  } else if (entity === "scnsim") {
    return new Ok("\u{0022e9}");
  } else if (entity === "scpolint") {
    return new Ok("\u{002a13}");
  } else if (entity === "scsim") {
    return new Ok("\u{00227f}");
  } else if (entity === "scy") {
    return new Ok("\u{000441}");
  } else if (entity === "sdot") {
    return new Ok("\u{0022c5}");
  } else if (entity === "sdotb") {
    return new Ok("\u{0022a1}");
  } else if (entity === "sdote") {
    return new Ok("\u{002a66}");
  } else if (entity === "seArr") {
    return new Ok("\u{0021d8}");
  } else if (entity === "searhk") {
    return new Ok("\u{002925}");
  } else if (entity === "searr") {
    return new Ok("\u{002198}");
  } else if (entity === "searrow") {
    return new Ok("\u{002198}");
  } else if (entity === "sect") {
    return new Ok("\u{0000a7}");
  } else if (entity === "semi") {
    return new Ok("\u{00003b}");
  } else if (entity === "seswar") {
    return new Ok("\u{002929}");
  } else if (entity === "setminus") {
    return new Ok("\u{002216}");
  } else if (entity === "setmn") {
    return new Ok("\u{002216}");
  } else if (entity === "sext") {
    return new Ok("\u{002736}");
  } else if (entity === "sfr") {
    return new Ok("\u{01d530}");
  } else if (entity === "sfrown") {
    return new Ok("\u{002322}");
  } else if (entity === "sharp") {
    return new Ok("\u{00266f}");
  } else if (entity === "shchcy") {
    return new Ok("\u{000449}");
  } else if (entity === "shcy") {
    return new Ok("\u{000448}");
  } else if (entity === "shortmid") {
    return new Ok("\u{002223}");
  } else if (entity === "shortparallel") {
    return new Ok("\u{002225}");
  } else if (entity === "shy") {
    return new Ok("\u{0000ad}");
  } else if (entity === "sigma") {
    return new Ok("\u{0003c3}");
  } else if (entity === "sigmaf") {
    return new Ok("\u{0003c2}");
  } else if (entity === "sigmav") {
    return new Ok("\u{0003c2}");
  } else if (entity === "sim") {
    return new Ok("\u{00223c}");
  } else if (entity === "simdot") {
    return new Ok("\u{002a6a}");
  } else if (entity === "sime") {
    return new Ok("\u{002243}");
  } else if (entity === "simeq") {
    return new Ok("\u{002243}");
  } else if (entity === "simg") {
    return new Ok("\u{002a9e}");
  } else if (entity === "simgE") {
    return new Ok("\u{002aa0}");
  } else if (entity === "siml") {
    return new Ok("\u{002a9d}");
  } else if (entity === "simlE") {
    return new Ok("\u{002a9f}");
  } else if (entity === "simne") {
    return new Ok("\u{002246}");
  } else if (entity === "simplus") {
    return new Ok("\u{002a24}");
  } else if (entity === "simrarr") {
    return new Ok("\u{002972}");
  } else if (entity === "slarr") {
    return new Ok("\u{002190}");
  } else if (entity === "smallsetminus") {
    return new Ok("\u{002216}");
  } else if (entity === "smashp") {
    return new Ok("\u{002a33}");
  } else if (entity === "smeparsl") {
    return new Ok("\u{0029e4}");
  } else if (entity === "smid") {
    return new Ok("\u{002223}");
  } else if (entity === "smile") {
    return new Ok("\u{002323}");
  } else if (entity === "smt") {
    return new Ok("\u{002aaa}");
  } else if (entity === "smte") {
    return new Ok("\u{002aac}");
  } else if (entity === "smtes") {
    return new Ok("\u{002aac}\u{00fe00}");
  } else if (entity === "softcy") {
    return new Ok("\u{00044c}");
  } else if (entity === "sol") {
    return new Ok("\u{00002f}");
  } else if (entity === "solb") {
    return new Ok("\u{0029c4}");
  } else if (entity === "solbar") {
    return new Ok("\u{00233f}");
  } else if (entity === "sopf") {
    return new Ok("\u{01d564}");
  } else if (entity === "spades") {
    return new Ok("\u{002660}");
  } else if (entity === "spadesuit") {
    return new Ok("\u{002660}");
  } else if (entity === "spar") {
    return new Ok("\u{002225}");
  } else if (entity === "sqcap") {
    return new Ok("\u{002293}");
  } else if (entity === "sqcaps") {
    return new Ok("\u{002293}\u{00fe00}");
  } else if (entity === "sqcup") {
    return new Ok("\u{002294}");
  } else if (entity === "sqcups") {
    return new Ok("\u{002294}\u{00fe00}");
  } else if (entity === "sqsub") {
    return new Ok("\u{00228f}");
  } else if (entity === "sqsube") {
    return new Ok("\u{002291}");
  } else if (entity === "sqsubset") {
    return new Ok("\u{00228f}");
  } else if (entity === "sqsubseteq") {
    return new Ok("\u{002291}");
  } else if (entity === "sqsup") {
    return new Ok("\u{002290}");
  } else if (entity === "sqsupe") {
    return new Ok("\u{002292}");
  } else if (entity === "sqsupset") {
    return new Ok("\u{002290}");
  } else if (entity === "sqsupseteq") {
    return new Ok("\u{002292}");
  } else if (entity === "squ") {
    return new Ok("\u{0025a1}");
  } else if (entity === "square") {
    return new Ok("\u{0025a1}");
  } else if (entity === "squarf") {
    return new Ok("\u{0025aa}");
  } else if (entity === "squf") {
    return new Ok("\u{0025aa}");
  } else if (entity === "srarr") {
    return new Ok("\u{002192}");
  } else if (entity === "sscr") {
    return new Ok("\u{01d4c8}");
  } else if (entity === "ssetmn") {
    return new Ok("\u{002216}");
  } else if (entity === "ssmile") {
    return new Ok("\u{002323}");
  } else if (entity === "sstarf") {
    return new Ok("\u{0022c6}");
  } else if (entity === "star") {
    return new Ok("\u{002606}");
  } else if (entity === "starf") {
    return new Ok("\u{002605}");
  } else if (entity === "straightepsilon") {
    return new Ok("\u{0003f5}");
  } else if (entity === "straightphi") {
    return new Ok("\u{0003d5}");
  } else if (entity === "strns") {
    return new Ok("\u{0000af}");
  } else if (entity === "sub") {
    return new Ok("\u{002282}");
  } else if (entity === "subE") {
    return new Ok("\u{002ac5}");
  } else if (entity === "subdot") {
    return new Ok("\u{002abd}");
  } else if (entity === "sube") {
    return new Ok("\u{002286}");
  } else if (entity === "subedot") {
    return new Ok("\u{002ac3}");
  } else if (entity === "submult") {
    return new Ok("\u{002ac1}");
  } else if (entity === "subnE") {
    return new Ok("\u{002acb}");
  } else if (entity === "subne") {
    return new Ok("\u{00228a}");
  } else if (entity === "subplus") {
    return new Ok("\u{002abf}");
  } else if (entity === "subrarr") {
    return new Ok("\u{002979}");
  } else if (entity === "subset") {
    return new Ok("\u{002282}");
  } else if (entity === "subseteq") {
    return new Ok("\u{002286}");
  } else if (entity === "subseteqq") {
    return new Ok("\u{002ac5}");
  } else if (entity === "subsetneq") {
    return new Ok("\u{00228a}");
  } else if (entity === "subsetneqq") {
    return new Ok("\u{002acb}");
  } else if (entity === "subsim") {
    return new Ok("\u{002ac7}");
  } else if (entity === "subsub") {
    return new Ok("\u{002ad5}");
  } else if (entity === "subsup") {
    return new Ok("\u{002ad3}");
  } else if (entity === "succ") {
    return new Ok("\u{00227b}");
  } else if (entity === "succapprox") {
    return new Ok("\u{002ab8}");
  } else if (entity === "succcurlyeq") {
    return new Ok("\u{00227d}");
  } else if (entity === "succeq") {
    return new Ok("\u{002ab0}");
  } else if (entity === "succnapprox") {
    return new Ok("\u{002aba}");
  } else if (entity === "succneqq") {
    return new Ok("\u{002ab6}");
  } else if (entity === "succnsim") {
    return new Ok("\u{0022e9}");
  } else if (entity === "succsim") {
    return new Ok("\u{00227f}");
  } else if (entity === "sum") {
    return new Ok("\u{002211}");
  } else if (entity === "sung") {
    return new Ok("\u{00266a}");
  } else if (entity === "sup1") {
    return new Ok("\u{0000b9}");
  } else if (entity === "sup2") {
    return new Ok("\u{0000b2}");
  } else if (entity === "sup3") {
    return new Ok("\u{0000b3}");
  } else if (entity === "sup") {
    return new Ok("\u{002283}");
  } else if (entity === "supE") {
    return new Ok("\u{002ac6}");
  } else if (entity === "supdot") {
    return new Ok("\u{002abe}");
  } else if (entity === "supdsub") {
    return new Ok("\u{002ad8}");
  } else if (entity === "supe") {
    return new Ok("\u{002287}");
  } else if (entity === "supedot") {
    return new Ok("\u{002ac4}");
  } else if (entity === "suphsol") {
    return new Ok("\u{0027c9}");
  } else if (entity === "suphsub") {
    return new Ok("\u{002ad7}");
  } else if (entity === "suplarr") {
    return new Ok("\u{00297b}");
  } else if (entity === "supmult") {
    return new Ok("\u{002ac2}");
  } else if (entity === "supnE") {
    return new Ok("\u{002acc}");
  } else if (entity === "supne") {
    return new Ok("\u{00228b}");
  } else if (entity === "supplus") {
    return new Ok("\u{002ac0}");
  } else if (entity === "supset") {
    return new Ok("\u{002283}");
  } else if (entity === "supseteq") {
    return new Ok("\u{002287}");
  } else if (entity === "supseteqq") {
    return new Ok("\u{002ac6}");
  } else if (entity === "supsetneq") {
    return new Ok("\u{00228b}");
  } else if (entity === "supsetneqq") {
    return new Ok("\u{002acc}");
  } else if (entity === "supsim") {
    return new Ok("\u{002ac8}");
  } else if (entity === "supsub") {
    return new Ok("\u{002ad4}");
  } else if (entity === "supsup") {
    return new Ok("\u{002ad6}");
  } else if (entity === "swArr") {
    return new Ok("\u{0021d9}");
  } else if (entity === "swarhk") {
    return new Ok("\u{002926}");
  } else if (entity === "swarr") {
    return new Ok("\u{002199}");
  } else if (entity === "swarrow") {
    return new Ok("\u{002199}");
  } else if (entity === "swnwar") {
    return new Ok("\u{00292a}");
  } else if (entity === "szlig") {
    return new Ok("\u{0000df}");
  } else if (entity === "target") {
    return new Ok("\u{002316}");
  } else if (entity === "tau") {
    return new Ok("\u{0003c4}");
  } else if (entity === "tbrk") {
    return new Ok("\u{0023b4}");
  } else if (entity === "tcaron") {
    return new Ok("\u{000165}");
  } else if (entity === "tcedil") {
    return new Ok("\u{000163}");
  } else if (entity === "tcy") {
    return new Ok("\u{000442}");
  } else if (entity === "tdot") {
    return new Ok("\u{0020db}");
  } else if (entity === "telrec") {
    return new Ok("\u{002315}");
  } else if (entity === "tfr") {
    return new Ok("\u{01d531}");
  } else if (entity === "there4") {
    return new Ok("\u{002234}");
  } else if (entity === "therefore") {
    return new Ok("\u{002234}");
  } else if (entity === "theta") {
    return new Ok("\u{0003b8}");
  } else if (entity === "thetasym") {
    return new Ok("\u{0003d1}");
  } else if (entity === "thetav") {
    return new Ok("\u{0003d1}");
  } else if (entity === "thickapprox") {
    return new Ok("\u{002248}");
  } else if (entity === "thicksim") {
    return new Ok("\u{00223c}");
  } else if (entity === "thinsp") {
    return new Ok("\u{002009}");
  } else if (entity === "thkap") {
    return new Ok("\u{002248}");
  } else if (entity === "thksim") {
    return new Ok("\u{00223c}");
  } else if (entity === "thorn") {
    return new Ok("\u{0000fe}");
  } else if (entity === "tilde") {
    return new Ok("\u{0002dc}");
  } else if (entity === "times") {
    return new Ok("\u{0000d7}");
  } else if (entity === "timesb") {
    return new Ok("\u{0022a0}");
  } else if (entity === "timesbar") {
    return new Ok("\u{002a31}");
  } else if (entity === "timesd") {
    return new Ok("\u{002a30}");
  } else if (entity === "tint") {
    return new Ok("\u{00222d}");
  } else if (entity === "toea") {
    return new Ok("\u{002928}");
  } else if (entity === "top") {
    return new Ok("\u{0022a4}");
  } else if (entity === "topbot") {
    return new Ok("\u{002336}");
  } else if (entity === "topcir") {
    return new Ok("\u{002af1}");
  } else if (entity === "topf") {
    return new Ok("\u{01d565}");
  } else if (entity === "topfork") {
    return new Ok("\u{002ada}");
  } else if (entity === "tosa") {
    return new Ok("\u{002929}");
  } else if (entity === "tprime") {
    return new Ok("\u{002034}");
  } else if (entity === "trade") {
    return new Ok("\u{002122}");
  } else if (entity === "triangle") {
    return new Ok("\u{0025b5}");
  } else if (entity === "triangledown") {
    return new Ok("\u{0025bf}");
  } else if (entity === "triangleleft") {
    return new Ok("\u{0025c3}");
  } else if (entity === "trianglelefteq") {
    return new Ok("\u{0022b4}");
  } else if (entity === "triangleq") {
    return new Ok("\u{00225c}");
  } else if (entity === "triangleright") {
    return new Ok("\u{0025b9}");
  } else if (entity === "trianglerighteq") {
    return new Ok("\u{0022b5}");
  } else if (entity === "tridot") {
    return new Ok("\u{0025ec}");
  } else if (entity === "trie") {
    return new Ok("\u{00225c}");
  } else if (entity === "triminus") {
    return new Ok("\u{002a3a}");
  } else if (entity === "triplus") {
    return new Ok("\u{002a39}");
  } else if (entity === "trisb") {
    return new Ok("\u{0029cd}");
  } else if (entity === "tritime") {
    return new Ok("\u{002a3b}");
  } else if (entity === "trpezium") {
    return new Ok("\u{0023e2}");
  } else if (entity === "tscr") {
    return new Ok("\u{01d4c9}");
  } else if (entity === "tscy") {
    return new Ok("\u{000446}");
  } else if (entity === "tshcy") {
    return new Ok("\u{00045b}");
  } else if (entity === "tstrok") {
    return new Ok("\u{000167}");
  } else if (entity === "twixt") {
    return new Ok("\u{00226c}");
  } else if (entity === "twoheadleftarrow") {
    return new Ok("\u{00219e}");
  } else if (entity === "twoheadrightarrow") {
    return new Ok("\u{0021a0}");
  } else if (entity === "uArr") {
    return new Ok("\u{0021d1}");
  } else if (entity === "uHar") {
    return new Ok("\u{002963}");
  } else if (entity === "uacute") {
    return new Ok("\u{0000fa}");
  } else if (entity === "uarr") {
    return new Ok("\u{002191}");
  } else if (entity === "ubrcy") {
    return new Ok("\u{00045e}");
  } else if (entity === "ubreve") {
    return new Ok("\u{00016d}");
  } else if (entity === "ucirc") {
    return new Ok("\u{0000fb}");
  } else if (entity === "ucy") {
    return new Ok("\u{000443}");
  } else if (entity === "udarr") {
    return new Ok("\u{0021c5}");
  } else if (entity === "udblac") {
    return new Ok("\u{000171}");
  } else if (entity === "udhar") {
    return new Ok("\u{00296e}");
  } else if (entity === "ufisht") {
    return new Ok("\u{00297e}");
  } else if (entity === "ufr") {
    return new Ok("\u{01d532}");
  } else if (entity === "ugrave") {
    return new Ok("\u{0000f9}");
  } else if (entity === "uharl") {
    return new Ok("\u{0021bf}");
  } else if (entity === "uharr") {
    return new Ok("\u{0021be}");
  } else if (entity === "uhblk") {
    return new Ok("\u{002580}");
  } else if (entity === "ulcorn") {
    return new Ok("\u{00231c}");
  } else if (entity === "ulcorner") {
    return new Ok("\u{00231c}");
  } else if (entity === "ulcrop") {
    return new Ok("\u{00230f}");
  } else if (entity === "ultri") {
    return new Ok("\u{0025f8}");
  } else if (entity === "umacr") {
    return new Ok("\u{00016b}");
  } else if (entity === "uml") {
    return new Ok("\u{0000a8}");
  } else if (entity === "uogon") {
    return new Ok("\u{000173}");
  } else if (entity === "uopf") {
    return new Ok("\u{01d566}");
  } else if (entity === "uparrow") {
    return new Ok("\u{002191}");
  } else if (entity === "updownarrow") {
    return new Ok("\u{002195}");
  } else if (entity === "upharpoonleft") {
    return new Ok("\u{0021bf}");
  } else if (entity === "upharpoonright") {
    return new Ok("\u{0021be}");
  } else if (entity === "uplus") {
    return new Ok("\u{00228e}");
  } else if (entity === "upsi") {
    return new Ok("\u{0003c5}");
  } else if (entity === "upsih") {
    return new Ok("\u{0003d2}");
  } else if (entity === "upsilon") {
    return new Ok("\u{0003c5}");
  } else if (entity === "upuparrows") {
    return new Ok("\u{0021c8}");
  } else if (entity === "urcorn") {
    return new Ok("\u{00231d}");
  } else if (entity === "urcorner") {
    return new Ok("\u{00231d}");
  } else if (entity === "urcrop") {
    return new Ok("\u{00230e}");
  } else if (entity === "uring") {
    return new Ok("\u{00016f}");
  } else if (entity === "urtri") {
    return new Ok("\u{0025f9}");
  } else if (entity === "uscr") {
    return new Ok("\u{01d4ca}");
  } else if (entity === "utdot") {
    return new Ok("\u{0022f0}");
  } else if (entity === "utilde") {
    return new Ok("\u{000169}");
  } else if (entity === "utri") {
    return new Ok("\u{0025b5}");
  } else if (entity === "utrif") {
    return new Ok("\u{0025b4}");
  } else if (entity === "uuarr") {
    return new Ok("\u{0021c8}");
  } else if (entity === "uuml") {
    return new Ok("\u{0000fc}");
  } else if (entity === "uwangle") {
    return new Ok("\u{0029a7}");
  } else if (entity === "vArr") {
    return new Ok("\u{0021d5}");
  } else if (entity === "vBar") {
    return new Ok("\u{002ae8}");
  } else if (entity === "vBarv") {
    return new Ok("\u{002ae9}");
  } else if (entity === "vDash") {
    return new Ok("\u{0022a8}");
  } else if (entity === "vangrt") {
    return new Ok("\u{00299c}");
  } else if (entity === "varepsilon") {
    return new Ok("\u{0003f5}");
  } else if (entity === "varkappa") {
    return new Ok("\u{0003f0}");
  } else if (entity === "varnothing") {
    return new Ok("\u{002205}");
  } else if (entity === "varphi") {
    return new Ok("\u{0003d5}");
  } else if (entity === "varpi") {
    return new Ok("\u{0003d6}");
  } else if (entity === "varpropto") {
    return new Ok("\u{00221d}");
  } else if (entity === "varr") {
    return new Ok("\u{002195}");
  } else if (entity === "varrho") {
    return new Ok("\u{0003f1}");
  } else if (entity === "varsigma") {
    return new Ok("\u{0003c2}");
  } else if (entity === "varsubsetneq") {
    return new Ok("\u{00228a}\u{00fe00}");
  } else if (entity === "varsubsetneqq") {
    return new Ok("\u{002acb}\u{00fe00}");
  } else if (entity === "varsupsetneq") {
    return new Ok("\u{00228b}\u{00fe00}");
  } else if (entity === "varsupsetneqq") {
    return new Ok("\u{002acc}\u{00fe00}");
  } else if (entity === "vartheta") {
    return new Ok("\u{0003d1}");
  } else if (entity === "vartriangleleft") {
    return new Ok("\u{0022b2}");
  } else if (entity === "vartriangleright") {
    return new Ok("\u{0022b3}");
  } else if (entity === "vcy") {
    return new Ok("\u{000432}");
  } else if (entity === "vdash") {
    return new Ok("\u{0022a2}");
  } else if (entity === "vee") {
    return new Ok("\u{002228}");
  } else if (entity === "veebar") {
    return new Ok("\u{0022bb}");
  } else if (entity === "veeeq") {
    return new Ok("\u{00225a}");
  } else if (entity === "vellip") {
    return new Ok("\u{0022ee}");
  } else if (entity === "verbar") {
    return new Ok("\u{00007c}");
  } else if (entity === "vert") {
    return new Ok("\u{00007c}");
  } else if (entity === "vfr") {
    return new Ok("\u{01d533}");
  } else if (entity === "vltri") {
    return new Ok("\u{0022b2}");
  } else if (entity === "vnsub") {
    return new Ok("\u{002282}\u{0020d2}");
  } else if (entity === "vnsup") {
    return new Ok("\u{002283}\u{0020d2}");
  } else if (entity === "vopf") {
    return new Ok("\u{01d567}");
  } else if (entity === "vprop") {
    return new Ok("\u{00221d}");
  } else if (entity === "vrtri") {
    return new Ok("\u{0022b3}");
  } else if (entity === "vscr") {
    return new Ok("\u{01d4cb}");
  } else if (entity === "vsubnE") {
    return new Ok("\u{002acb}\u{00fe00}");
  } else if (entity === "vsubne") {
    return new Ok("\u{00228a}\u{00fe00}");
  } else if (entity === "vsupnE") {
    return new Ok("\u{002acc}\u{00fe00}");
  } else if (entity === "vsupne") {
    return new Ok("\u{00228b}\u{00fe00}");
  } else if (entity === "vzigzag") {
    return new Ok("\u{00299a}");
  } else if (entity === "wcirc") {
    return new Ok("\u{000175}");
  } else if (entity === "wedbar") {
    return new Ok("\u{002a5f}");
  } else if (entity === "wedge") {
    return new Ok("\u{002227}");
  } else if (entity === "wedgeq") {
    return new Ok("\u{002259}");
  } else if (entity === "weierp") {
    return new Ok("\u{002118}");
  } else if (entity === "wfr") {
    return new Ok("\u{01d534}");
  } else if (entity === "wopf") {
    return new Ok("\u{01d568}");
  } else if (entity === "wp") {
    return new Ok("\u{002118}");
  } else if (entity === "wr") {
    return new Ok("\u{002240}");
  } else if (entity === "wreath") {
    return new Ok("\u{002240}");
  } else if (entity === "wscr") {
    return new Ok("\u{01d4cc}");
  } else if (entity === "xcap") {
    return new Ok("\u{0022c2}");
  } else if (entity === "xcirc") {
    return new Ok("\u{0025ef}");
  } else if (entity === "xcup") {
    return new Ok("\u{0022c3}");
  } else if (entity === "xdtri") {
    return new Ok("\u{0025bd}");
  } else if (entity === "xfr") {
    return new Ok("\u{01d535}");
  } else if (entity === "xhArr") {
    return new Ok("\u{0027fa}");
  } else if (entity === "xharr") {
    return new Ok("\u{0027f7}");
  } else if (entity === "xi") {
    return new Ok("\u{0003be}");
  } else if (entity === "xlArr") {
    return new Ok("\u{0027f8}");
  } else if (entity === "xlarr") {
    return new Ok("\u{0027f5}");
  } else if (entity === "xmap") {
    return new Ok("\u{0027fc}");
  } else if (entity === "xnis") {
    return new Ok("\u{0022fb}");
  } else if (entity === "xodot") {
    return new Ok("\u{002a00}");
  } else if (entity === "xopf") {
    return new Ok("\u{01d569}");
  } else if (entity === "xoplus") {
    return new Ok("\u{002a01}");
  } else if (entity === "xotime") {
    return new Ok("\u{002a02}");
  } else if (entity === "xrArr") {
    return new Ok("\u{0027f9}");
  } else if (entity === "xrarr") {
    return new Ok("\u{0027f6}");
  } else if (entity === "xscr") {
    return new Ok("\u{01d4cd}");
  } else if (entity === "xsqcup") {
    return new Ok("\u{002a06}");
  } else if (entity === "xuplus") {
    return new Ok("\u{002a04}");
  } else if (entity === "xutri") {
    return new Ok("\u{0025b3}");
  } else if (entity === "xvee") {
    return new Ok("\u{0022c1}");
  } else if (entity === "xwedge") {
    return new Ok("\u{0022c0}");
  } else if (entity === "yacute") {
    return new Ok("\u{0000fd}");
  } else if (entity === "yacy") {
    return new Ok("\u{00044f}");
  } else if (entity === "ycirc") {
    return new Ok("\u{000177}");
  } else if (entity === "ycy") {
    return new Ok("\u{00044b}");
  } else if (entity === "yen") {
    return new Ok("\u{0000a5}");
  } else if (entity === "yfr") {
    return new Ok("\u{01d536}");
  } else if (entity === "yicy") {
    return new Ok("\u{000457}");
  } else if (entity === "yopf") {
    return new Ok("\u{01d56a}");
  } else if (entity === "yscr") {
    return new Ok("\u{01d4ce}");
  } else if (entity === "yucy") {
    return new Ok("\u{00044e}");
  } else if (entity === "yuml") {
    return new Ok("\u{0000ff}");
  } else if (entity === "zacute") {
    return new Ok("\u{00017a}");
  } else if (entity === "zcaron") {
    return new Ok("\u{00017e}");
  } else if (entity === "zcy") {
    return new Ok("\u{000437}");
  } else if (entity === "zdot") {
    return new Ok("\u{00017c}");
  } else if (entity === "zeetrf") {
    return new Ok("\u{002128}");
  } else if (entity === "zeta") {
    return new Ok("\u{0003b6}");
  } else if (entity === "zfr") {
    return new Ok("\u{01d537}");
  } else if (entity === "zhcy") {
    return new Ok("\u{000436}");
  } else if (entity === "zigrarr") {
    return new Ok("\u{0021dd}");
  } else if (entity === "zopf") {
    return new Ok("\u{01d56b}");
  } else if (entity === "zscr") {
    return new Ok("\u{01d4cf}");
  } else if (entity === "zwj") {
    return new Ok("\u{00200d}");
  } else if (entity === "zwnj") {
    return new Ok("\u{00200c}");
  } else {
    return new Error(undefined);
  }
}
