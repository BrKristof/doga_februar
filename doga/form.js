/**
 * @import {FormFieldType,HeaderType,ColspanType,RowspanType} from "./functions.js"
 */

import { Manager } from "./manager.js";
import { createInputField,createForm } from "./functions.js";

class FormController{
    /**
     * @type {}
     */
    #formFieldElemList
    /**
     * @type {Manager}
     */
    #manager

    constructor(formfieldList,manager){
        this.#manager = manager
        this.#formFieldElemList = []
        const form = createForm(
            (form) => {
                for(let f of formfieldList){
                    const fieldElem = new FormField(f.id,f.name,f.label,f.required,form)
                    this.#formFieldElemList.push(fieldElem)
                }
                
            },
            (e) => {
                e.preventDefault()

                const elem = this.#createElem()
                if(elem){
                    this.#manager.addElement(elem)
                }
            }
        )
    }

    #createElem(){
        let result = []
        let valid = true
        for(let e of this.#formFieldElemList){
            if(e.validate()){
                result[e.name] = e.input
            }
            else{
                valid = false
            }
        }
        if(valid){
            return result
        }
        else{
            return null
        }
    }
}


class FormField{
    /**
     * @type {HTMLInputElement}
     */
    #input

    /**
     * @type {string}
     */
    #name
    /**
     * @type {HTMLDivElement}
     */
    #error
    /**
     * @type {boolean}
     */
    #required

    constructor(id,name,label,required,parent){

        const {input, errorElement} = createInputField({id,name,labelContent: label,parent})

        this.#error = errorElement
        this.#input = input
        this.#name = name
        this.#required = required
    }

    get value(){
        return this.#input.value ? this.#input.value : undefined
    }

    get name(){
        return this.#name
    }

    validate(){
        let valid = true
        if(this.#required && !this.value ){
            this.#error.innerText = "Kötelező megadni"
            valid = false
        }
        else{
            this.#error.innerText = ""
        }
        return valid
    }
}