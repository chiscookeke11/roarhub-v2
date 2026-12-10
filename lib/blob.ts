export type Blob = { url: string; ratio: string };

const make = (path: string, viewBox: string, ratio: string): Blob => {
    const svg = `<svg xmlns='http://www.w3.org/2000/svg' viewBox='${viewBox}'><path d='${path}' transform='translate(100 100)'/></svg>`;
    return { url: `url("data:image/svg+xml,${encodeURIComponent(svg)}")`, ratio };
};

export const blobs = {
    one: make(
        "M38.1,-56.5C52.6,-50,69.9,-44.9,76.5,-33.9C83.1,-22.9,79,-6.1,74.6,9.3C70.2,24.7,65.5,38.7,55.4,45.2C45.3,51.7,30,50.7,16.7,52.9C3.3,55,-7.9,60.2,-22,62C-36.2,63.8,-53.1,62.3,-60.5,52.9C-67.9,43.5,-65.7,26.3,-67.6,10C-69.5,-6.3,-75.4,-21.7,-70.1,-31.5C-64.8,-41.2,-48.2,-45.2,-34.7,-52.2C-21.1,-59.2,-10.5,-69.2,0.6,-70.2C11.8,-71.2,23.6,-63.1,38.1,-56.5Z",
        "22 26 164 140",
        "164 / 140"
    ),
    // add more: paste a new path, tighten its viewBox, set the matching ratio
};