// src/assets/site_data.js
// Personal and global data in one place. Profiles with an empty `url` are
// not rendered, so unfilled placeholders never show up on the live site.
export const site = {
  name: "Alfred Shyam",
  email: "shyamalfred@gmail.com",
};

export const socials = [
  { id: "linkedin", label: "LinkedIn", url: "" }, // {{TODO: LinkedIn profile URL}}
  { id: "github", label: "GitHub", url: "https://github.com/Alsycode" },
  { id: "upwork", label: "Upwork", url: "" }, // {{TODO: Upwork profile URL}}
  { id: "contra", label: "Contra", url: "" }, // {{TODO: Contra profile URL}}
];

export const activeSocials = socials.filter((s) => s.url);
