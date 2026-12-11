type NavItem = {
  label: string;
  href: string;
};
/**
 * astro-theme-config.ts
 *
 * Central configuration for the Tone theme.
 * Most site-level customization should happen in this file.
 */
const config = {
  site: {
    /** Production origin, used for canonical links, sitemap, and Open Graph metadata. */
    url: 'https://aswinrajeev.me',
    /** Subpath such as '/repo-name'. Keep empty when deploying at a domain root. */
    base: '',
    lang: 'en',
    locale: 'en_US',
    dateLocale: 'en-US',
    title: 'Aswin Rajeev',
    logoLabel: 'ASWIN RAJEEV',
    description: `Hi there! I\'m Aswin (Ash-win) and I\'m a software engineer turned technical writer. I\'m currently a full-time Programmer Writer at a leading digital experience platform (DXP) company, documenting their SDKs, APIs, and more. I also spend my free time on personal projects and learning new technologies. If you have a project that requires technical documentation or would like to reach out for a new opportunity, check out the appropriate links below!`,
    author: 'Aswin Rajeev',
    /** Optional absolute or root-relative image URL for homepage/search/about social previews. */
    defaultOgImage: '/og.png',
  },

  nav: [
    { label: 'Posts', href: '/posts/' },
    { label: 'My Work', href: '/portfolio/' },
    { label: 'Resume', href: '/about/' },
  ] as NavItem[],

  // Footer links stay visible by default so readers have a stable way to move around.
  footerNav: [{ label: 'Search', href: '/search' }] as NavItem[],

  content: {
    categoryOrder: [
      'Design',
      'Getting Started',
      'Markdown',
      'Open Source',
      'Systems',
      'Notes',
      'Research',
      'Performance',
      'MDX',
    ],
  },

  behavior: {
    smoothScroll: true,
  },

  comments: {
    // One-line switch after you fill the giscus values:
    // mode: 'off'           -> no comments
    // mode: 'giscus'        -> original giscus theme
    // mode: 'giscus-custom' -> Tone custom giscus theme
    // Local preview can also use PUBLIC_GISCUS_MODE and PUBLIC_GISCUS_* in .env.local.
    mode: 'off',
    provider: 'giscus',
    giscus: {
      repo: '',
      repoId: '',
      category: '',
      categoryId: '',
      mapping: 'pathname',
      strict: '0',
      reactionsEnabled: '0',
      emitMetadata: '0',
      inputPosition: 'bottom',
      theme: 'preferred_color_scheme',
      customLightTheme: '/giscus-light.css',
      customDarkTheme: '/giscus-dark.css',
      lang: 'en',
      loading: 'eager',
    },
  },

  social: {
    email: 'aswinworkofficial@gmail.com', // e.g. 'hello@your-site.com'
    linkedin: 'https://linkedin.com/in/rajeevaswin', // e.g. 'https://www.linkedin.com/in/yourhandle'
    github: 'https://github.com/aswinrajeevofficial', // e.g. 'https://github.com/yourhandle'
  },

  about: {
    /** Profile image URL. Leave empty to use the text-only About layout. */
    profileImage: '',
    name: 'Aswin Rajeev',
    role: 'Software Engineer and Technical Writer',
    location: 'Dublin, Ireland',
    // focus: 'Writing, small tools, and notes worth returning to.',
    lead: 'Technology enthusiast experienced in crafting developer-focused documentation for products like SitecoreAI (previously XM Cloud) and Liferay DXP, with a knack for turning complex technical details into practical guides and tutorials. Love to get hands on with code and work closely with engineers and product teams to deliver API references, SDK docs, and walkthroughs. Proficient in modern documentation tools. Currently holding a Stamp 4 visa and eligible to work in Ireland without sponsorship.',
    headline: ['Developer', 'Writer.'],
    careerLabel: 'Work',
    career: [
      {
        period: 'Mar 2025 - Present',
        title: 'Sitecore',
        role: 'Programmer Writer',
        description: `
* Working closely with developers, architects, and product managers to analyze, understand, and document features for the Content SDK, the main SDK for Sitecore\'s flagship product, SitecoreAI, previously XM Cloud. 

* Also in charge of documenting the older JavaScript Services SDK (JSS) and two other Sitecore products - Search and Connect. 

* Handling user documentation, developer guides, walkthroughs, and API documentation.
`,
      },
      {
        period: 'Aug 2021 - Mar 2025',
        title: 'Liferay',
        role: 'Technical Writer',
        description: `
* Owned documentation for Liferay Commerce and Liferay DXP\'s application security features. 

* Documented and published user guides, developer guides, and API tutorials for SaaS, PaaS, and self-hosted environments. 

* Worked with developers and other stakeholders like product managers, QA leads and architects to gather information about a feature and turn it into an easy-to-read document.
`,
      },
      {
        period: 'Jul 2018 - Jun 2020',
        title: 'Verizon',
        role: 'Software Engineer',
        description: `
* Delivered an alerting system for dispatch agents when trying to assign jobs to technicians who do not possess the right skills, that increased the overall flow through by ~2%. With this feature, the number of job assignments and reassignments were greatly reduced saving truck roll cost and improving customer satisfaction. 

* Delivered a notification system for high priority jobs that needed immediate action from the dispatch agents. This helped in closing out jobs faster and improving overall technician efficiency and customer satisfaction. 

* Delivered an SMS communication system for technicians to communicate with their supervisors that replaced the earlier system of them calling the dispatch center to manually update their job status. Helped in improving overall technician efficiency and customer satisfaction.
`,
      },
    ],
    educationLabel: 'Education',
    education: [
      {
        period: 'Sep 2020 - Oct 2021',
        role: 'Master of Science (MSc) in Computer Science',
        college: 'Trinity College Dublin',
        grade: '1.1 Honors',
        description: `
Dissertation: A serverless computing framework based on Kubernetes for applications in the IoT domain" - [View](https://publications.scss.tcd.ie/theses/diss/2021/TCD-SCSS-DISSERTATION-2021-038.pdf)
`,
      },
      {
        period: 'Aug 2014 - May 2018',
        role: 'Bachelor of Technology in Information Technology',
        college: 'Rajagiri School of Engineering and Technology',
        grade: '7.96/10',
        description: ``,
      },
    ],
    skills: [
      'Programming Languages: JavaScript, HTML, CSS, Java',
      'Writing: Markdown, Docs-as-code, Microsoft Word, Google Docs',
      'Frameworks/Libraries: React, NodeJS, Spring Boot',
      'Database: Oracle SQL, MySQL',
      'Version Control: Git, GitHub',
      'IDE: VS Code, IntelliJ IDEA, Eclipse, Spring Tools Suite',
      'Build Tools: Maven, Gradle',
      'Languages: English, Malayalam, Hindi, Tamil',
    ],
    skillsLabel: 'Skills',
    testimonials: [
      {
        quote:
          "I've worked with Aswin over the past few months, and his technical writing has been outstanding. He can take complex technical concepts and turn them into clear, concise, and easy-to-understand documentation and tutorials. His attention to detail shows in the consistency and clarity of every document he produces or reviews. Aswin approaches every task with care. He ensures everything meets high standards, whether it's product documentation or user guides. His skill in breaking down complicated workflows into simple, easy-to-follow steps has made our documentation more user-friendly and effective.",
        name: 'Peter Ekhator',
        role: 'Founder',
        company: 'ComputeSphere',
      },
      {
        quote:
          "Aswin is a superstar and a genuinely incredible writer. Always on time, with vivacious and well-explained articles that hit the mark every time. He's a pleasure to work with, we'd highly recommend.",
        name: 'Daisy Kent',
        role: 'Head of Marketing',
        company: 'hackajob',
      },
      {
        quote:
          "Aswin is a gem on Upwork. A great writer and a great engineer who can write clearly and back up his writing with technical arguments.",
        name: 'Herve Vu Roussel',
        role: 'Founder',
        company: 'QuoadAI',
      },
      {
        quote:
          "Aswin worked hard to ensure the contract was completed successfully and on time. He accepted ongoing feedback and made updates as required throughout. Nice job!",
        name: 'John Brady',
        role: 'Founder',
        company: 'Powwow Technologies',
      },
      {
        quote:
          "Aswin has a great combination of technical and writing skills ideal for writing technical articles. Highly recommended.",
        name: 'Chris Closset',
        role: 'Co Founder',
        company: 'Hexact, Inc',
      },
      {
        quote:
          "Excellent tutorial and example code, nice work on a tricky topic!",
        name: 'Filip Balun',
        role: 'Growth Marketer',
        company: 'TalkJS',
      },
    ],
  },
};

export default config;
