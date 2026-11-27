// YouTube videos embedded on the original /video page (12 clips), plus the
// self-hosted promo videos used as backgrounds / featured clips.
export const youtubeIds: string[] = [
  "lDUvA6zxXeE",
  "guGSvakFZZQ",
  "QNh5LAYzt80",
  "C4QcMQLaFpU",
  "DkprGWh3elA",
  "21jCN-s0jCs",
  "2t79hYRnyhg",
  "UCsu4Kd4Sus",
  "Unpw0hh4GlQ",
  "W-4pewuwijo",
  "-1i2LsbRBeQ",
  "-xevBd8BtiA",
];

// Notes shown under a specific video on the /video page, keyed by YouTube id.
export const videoNotes: Record<string, { label: string; text: string }> = {
  // Welcome Home
  C4QcMQLaFpU: {
    label: "Giving back:",
    text: "Half of all profits from sales of the song Welcome Home go to veterans charities.",
  },
};

export const youtubeChannel = "https://www.youtube.com/@paulcodymusic";
