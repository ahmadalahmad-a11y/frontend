export default function TransformDate(date) {
  const selectedDAte = new Date(date);
  const getFullYear = selectedDAte.getFullYear();
  const getMounth = selectedDAte.getMonth() + 1; // Months are zero-based, so we add 1 to get the correct month number
  const getDay = selectedDAte.getDate();
  return `${getFullYear}-${getMounth}-${getDay}`;
}
