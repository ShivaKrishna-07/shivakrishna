type FooterCol = {
  title: string;
  links: {
    name: string;
    link: string;
    logo?: string;
    leavesWebsite: boolean;
  }[];
};

type Footer = {
  columns: FooterCol[];
};

export const footer: Footer = {
  columns: [
    {
      title: "On this page",
      links: [
        {
          name: "Home",
          link: "#home",
          leavesWebsite: false,
        },
        {
          name: "Experience",
          link: "#experience",
          leavesWebsite: false,
        },
        {
          name: "Work",
          link: "#work",
          leavesWebsite: false,
        },
        {
          name: "Skills",
          link: "#skills",
          leavesWebsite: false,
        },
        {
          name: "Contact",
          link: "#contact",
          leavesWebsite: false,
        },
      ],
    },
    {
      title: "Social",
      links: [
        {
          name: "GitHub",
          link: "https://github.com/ShivaKrishna-07",
          logo: "/logos/github.svg",
          leavesWebsite: true,
        },
        {
          name: "LinkedIn",
          link: "https://www.linkedin.com/in/shivaaa07/",
          logo: "/logos/linkedin.svg",
          leavesWebsite: true,
        },
        {
          name: "LeetCode",
          link: "https://leetcode.com/u/shiva__7/",
          logo: "/logos/leetcode-official.svg",
          leavesWebsite: true,
        },
        {
          name: "GeeksforGeeks",
          link: "https://www.geeksforgeeks.org/user/shiva__07/",
          logo: "/logos/geeksforgeeks.svg",
          leavesWebsite: true,
        },
        {
          name: "X",
          link: "https://x.com/shiva_123_",
          logo: "/logos/x.svg",
          leavesWebsite: true,
        },
      ],
    },
    {
      title: "Contact Info ",
      links: [
        {
          name: "shivakrishna6032@gmail.com",
          link: "mailto:shivakrishna6032@gmail.com",
          leavesWebsite: true,
        },
        {
          name: "Hyderabad, India-500043",
          link: "#contact",
          leavesWebsite: false,
        },
      ],
    },
  ],
};
