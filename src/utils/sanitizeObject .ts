/*

  ******************************************************************

    This function will clean the objects which has empties entries, 
    verifying their keys and values to find an entry not valid. 

  ******************************************************************


*/
export const sanitizerObject = (object = {}) => {
    const sanitizedObject = { ...object };
    for (const key in sanitizedObject) {
      if (Object.hasOwnProperty.call(object, key)) {
        //@ts-ignore
        if (object[key] === "" || object[key] == null)
          Reflect.deleteProperty(sanitizedObject, key);
      }
    }
    return sanitizedObject;

};
