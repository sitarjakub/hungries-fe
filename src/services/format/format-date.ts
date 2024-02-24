export const formatDate = (input: string | Date | number) => {
  const inputDate = new Date(input)
  return `${inputDate.getDate()}. ${
    inputDate.getMonth() + 1
  }. ${inputDate.getFullYear()}`
}
