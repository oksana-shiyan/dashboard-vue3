export const useHelper = (): Helper => {
    const checkIsEmpty = (obj: Object, key?:string): boolean =>  {
        if (key && key.length && Object.keys(obj).length) {
            return !Object.prototype.hasOwnProperty.call(obj, key)
        }

        return Object.keys(obj).length === 0 && obj.constructor === Object
    }

    return { checkIsEmpty }
}

export interface Helper {
    checkIsEmpty: (obj: Object, key?:string) => boolean
}