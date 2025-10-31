export abstract class URLUtils {
  static queryParser(query?: { [key: string]: any }) {
    if (!query) return "";
    const queryArray = [];
    for (const key in query) {
      if (Object.prototype.hasOwnProperty.call(query, key)) {
        if(Array.isArray(query[key])){
          query[key].forEach((item: string) => {
            queryArray.push(`${key}=${item}`)
          });
        } else {
          queryArray.push(`${key}=${query[key]}`);
        }
      }
    }
    return "?" + queryArray.join("&");
  }
}
