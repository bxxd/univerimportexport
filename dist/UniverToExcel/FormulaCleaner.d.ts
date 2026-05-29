/**
 * FormulaCleaner — minimal pass-through for Excel export.
 *
 * Previous versions ran four "fix" passes that mangled valid formulas:
 *   - removeIncorrectAtSymbols stripped @ from dynamic-array intersections
 *   - fixFunctionNames stripped _xlfn. namespace prefixes
 *   - validateSyntax silently dropped formulas containing #REF!/#NAME?
 *   - handleSpecialCharacters re-quoted sheet refs via a fragile regex
 * Each "fix" was written for a specific bug (e.g. ExcelJS adds @ symbols)
 * but applied universally and corrupted other formulas. Approach now:
 * strip the leading = (ExcelJS adds its own) and trust the source.
 * Combined with workbook.calcProperties.fullCalcOnLoad = true and the
 * cached cell.v passed as `result`, Excel resolves formulas on open.
 */
export declare class FormulaCleaner {
    static cleanFormula(formula: string): string;
    static isValidFormula(formula: string): boolean;
    static cleanArrayFormula(formula: string, _range?: string): string;
}
