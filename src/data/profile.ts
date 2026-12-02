type Profile = {
  name?: string;
  headline?: string;
  summary?: string;
  career?: { label: string; detail: string }[];
  links?: { label: string; href: string }[];
  updated?: { date: string; label: string };
};

export const profile: Profile = {};
