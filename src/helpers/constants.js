export const AVATARS = [...Array(50).keys()].map((i) => ({ id: ++i, filename: i < 10 ? `0${i}.svg` : `${i}.svg` }))
