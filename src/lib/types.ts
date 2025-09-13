export type Career = {
  slug: string;
  title: string;
  industry: string;
  summary: string;
  details: string;
  education: {
    degree: string;
    description: string;
  }[];
  skills: {
    skill: string;
    description: string;
  }[];
  courses: {
    title: string;
    platform: string;
    url: string;
  }[];
};
