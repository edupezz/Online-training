export const slugFormatter = (value: string): string => {
    let slugValue = value.split(' ').join('-')
    return slugValue
};
  