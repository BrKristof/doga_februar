/**
 * @import {FormFieldType,HeaderType,ColspanType,RowspanType} from "./functions.js"
 */

import { Manager } from "./manager.js";
import { createTable,createTableCell } from "./functions.js";

class Table{

    /**
     * @type {Manager}
     */
    #manager
    /**
     * @type {HTMLTableSectionElement}
     */
    #tbody

    /**
     * 
     * @param {HeaderType} headArray 
     * @param {Manager} manager 
     */
    constructor(headArray,manager){
        this.#manager = manager
        const tbody = createTable(document.body,
            (tr) => {
                for(let e of headArray){
                    const th = createTableCell('th',e.name,tr)
                    if(e.colSpan){
                        th.colSpan = e.colSpan
                    }
                }

            }
        )
        this.#tbody = tbody
    }

    /**
     * 
     * @callback
     * @param {HTMLTableSectionElement}
     * @param {ColspanType[] | RowspanType[]}
     * @returns {void}
     */
    setAppendRow(tablecall){
        this.#manager.addManagerCall = (elem) => {
            tablecall(this.#tbody, elem)
        }
    }
}

export {Table}