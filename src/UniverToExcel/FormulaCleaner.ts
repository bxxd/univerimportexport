import { debug } from '../utils/debug';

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
export class FormulaCleaner {

    static cleanFormula(formula: string): string {
        if (!formula || typeof formula !== 'string') {
            return '';
        }

        let cleaned = formula;
        if (cleaned.startsWith('=')) {
            cleaned = cleaned.substring(1);
            debug.log('[FormulaCleaner] Removed leading =');
        }
        if (cleaned.startsWith('+')) {
            cleaned = cleaned.substring(1);
            debug.log('[FormulaCleaner] Removed leading +');
        }
        return cleaned;
    }

    static isValidFormula(formula: string): boolean {
        if (!formula || typeof formula !== 'string') return false;
        return this.cleanFormula(formula).length > 0;
    }

    static cleanArrayFormula(formula: string, _range?: string): string {
        return this.cleanFormula(formula);
    }
}
