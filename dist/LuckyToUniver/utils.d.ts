import { IluckySheetborderInfoCellForImp, IluckySheetCelldata } from '../ToLuckySheet/ILuck';
/**
 * 删除对象中含undefined的值
 * @param object
 * @returns
 */
export declare function removeEmptyAttr(object: any): any;
export declare const handleStyle: (row: IluckySheetCelldata, borderInfo?: IluckySheetborderInfoCellForImp, domContent?: boolean) => any;
