export const formatDate = (input: string | Date | number) => {
  const inputDate = new Date(input)
  return `${inputDate.getDay()}. ${inputDate.getMonth()}. ${inputDate.getFullYear()}`
}
