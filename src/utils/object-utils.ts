export class ObjectUtils {
  static getType(element: any) {
    const objectStringPrototype = String(
      Object.prototype.toString.call(element)
    );
    return objectStringPrototype
      .toLowerCase()
      .replace("object", "")
      .replace(/\W/g, "");
  }

  static CloneObject<T>(object: T) {
    return JSON.parse(JSON.stringify(object)) as T;
  }

  static updateByKey<T>(
    keys: [keyof T],
    values: any,
    object: T,
    options = { validate: false }
  ) {
    if (options.validate) {
      if (ObjectUtils.validateObjectProps(object, keys))
        throw Error("Object keys are invalid");
    }
    let newObject: T = JSON.parse(JSON.stringify(object));
    keys.forEach((key, index) => {
      newObject = ObjectUtils.updateObject(
        key as string,
        values[index],
        newObject
      );
    });
    return newObject;
  }
  static updateObject<T>(key: string, value: any, object: T) {
    const newObject = JSON.parse(JSON.stringify(object));
    const deepKey = ObjectUtils.extractKeys(key);
    const mainKey = deepKey.shift();
    if (deepKey.length >= 1) {
      Reflect.set(
        newObject,
        mainKey as keyof T,
        ObjectUtils.updateObject(
          deepKey.join("."),
          value,
          newObject[mainKey as keyof T]
        )
      );

      return newObject;
    }

    Reflect.set(newObject, mainKey as keyof T, value);
    return newObject;
  }
  static extractKeys(key: string) {
    const deepKeys = key.split(".");
    return deepKeys;
  }
  static validateObjectProps<T>(object: T, keys: [keyof T]) {
    if (!object) throw Error("Object Can`t be null");
    if (!keys) throw Error("Object keys Can`t be null");

    const haveInvalidKey = keys.some((key) => {
      const deepKeysList = ObjectUtils.extractKeys(key as string);
      if (deepKeysList.length === 0) {
        return true;
      }
      if (deepKeysList.length === 1) {
        return !Reflect.has(object, deepKeysList[0]);
      }
      const mainKey = deepKeysList.shift() as keyof T;

      return ObjectUtils.validateObjectProps<typeof object[typeof mainKey]>(
        object[mainKey],
        [deepKeysList.join(".") as keyof typeof object[typeof mainKey]]
      );
    });

    return haveInvalidKey;
  }

  static overwriteArrayByRight<A extends any[]>(array1: A, array2: A) {
    const newArray: any[] = [];
    array1.forEach((element, index) => {
      if (array2[index]) {
        if (typeof array1[index] !== typeof array2[index])
          throw Error("Can`t join array of diferent content types ");
        const type = ObjectUtils.getType(element);
        if (["array", "object"].includes(type)) {
          if (type === "array")
            newArray.push(
              ObjectUtils.overwriteArrayByRight(array1[index], array2[index])
            );
          if (type === "object") {
            newArray.push(ObjectUtils.rightJoin(array1[index], array2[index]));
          }
        } else newArray.push(array1[index]);
      } else newArray.push(array1[index]);
    });
    const rest = array2.slice(array1.length);

    return [...newArray, ...rest];
  }
  static rightJoin<T extends Object>(object1: T, object2: T) {
    const newObject = ObjectUtils.CloneObject(object1);
    for (const key in object2) {
      if (!Reflect.has(newObject, key)) {
        Reflect.set(newObject, key, object2[key]);
        continue;
      }
      const type = ObjectUtils.getType(newObject[key]);
      if (type === "array")
        if (Array.isArray(newObject[key]) && !Array.isArray(object2[key]))
          continue;
        else {
          Reflect.set(
            newObject,
            key,
            ObjectUtils.overwriteArrayByRight(
              newObject[key] as any[],
              object2[key] as any[]
            )
          );
          continue;
        }
      if (type === "object") {
        Reflect.set(
          newObject,
          key,
          ObjectUtils.rightJoin(newObject[key] as any, object2[key] as any)
        );
        continue;
      }
    }
    return newObject as T;
  }
}
