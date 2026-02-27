/**
 * @import {FormFieldType,HeaderType,ColspanType,RowspanType} from "./functions.js"
 */

import data from "./data.json" with {type:"json"}
import { Manager } from "./manager.js";
import { Table } from "./table.js";
import { FormController } from "./form.js";
import { tbodyRenderColspan,tbodyRenderRowspan } from "./functions.js";

const manager = new Manager()
const table = new Table(data.colspanHeaderArray,manager)

table.setAppendRow((tbody,elem) =>{
    tbodyRenderColspan(tbody,elem)
})

for(let e of data.colspanDataArr){
    manager.addElement(e)
}

const form = new FormController(data.colspanFormFieldList,manager)


const manager2 = new Manager()
const table2 = new Table(data.rowspanHeaderArray,manager2)

table2.setAppendRow((tbody,elem) =>{
    tbodyRenderRowspan(tbody,elem)
})

for(let e of data.rowspanTableArray){
    manager.addElement(e)
}

const form2 = new FormController(data.rowspanFormFieldList,manager)