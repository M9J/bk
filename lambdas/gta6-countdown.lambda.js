export const prompt = "Days passed after GTA VI release";

export async function action(ctx) {
  const today = new Date();
  const releaseDate = new Date(2026, 10, 19, 12, 0);
  const epochDiff = today.getTime() - releaseDate.getTime();
  const daysDifference = Math.ceil(epochDiff / (1000 * 3600 * 24));
  const daysPassed = daysDifference + " days";
  ctx.updateValue(`${daysPassed}`);
}

function formatWithCommas(number) {
  return number.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
}
