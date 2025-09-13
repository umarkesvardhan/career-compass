import type { Career, Resource, ProgressItem } from './types';

export const careers: Career[] = [
  {
    slug: 'software-engineer',
    title: 'Software Engineer',
    industry: 'Technology',
    summary: 'Design, develop, and maintain software systems and applications.',
    details: 'Software engineers are creative problem-solvers who use programming languages like Python, Java, and JavaScript to build everything from mobile apps to large-scale enterprise systems. They work in teams to analyze user needs, write and test code, and ensure software quality.',
    education: [
      {
        degree: 'Bachelor\'s in Computer Science',
        description: 'A foundational degree covering algorithms, data structures, and software engineering principles is typically required.'
      },
      {
        degree: 'Coding Bootcamps',
        description: 'Intensive programs that teach practical, job-ready coding skills in a short amount of time.'
      },
      {
        degree: 'Certifications',
        description: 'Certifications like AWS Certified Developer or Microsoft Certified: Azure Developer Associate can validate cloud computing skills.'
      }
    ],
    skills: [
      {
        skill: 'Programming Languages',
        description: 'Proficiency in languages such as Python, JavaScript/TypeScript, Java, C++, or Go.'
      },
      {
        skill: 'Data Structures & Algorithms',
        description: 'Essential for writing efficient and scalable code.'
      },
      {
        skill: 'Version Control (Git)',
        description: 'Crucial for collaborating with other developers on codebases.'
      },
      {
        skill: 'Cloud Computing',
        description: 'Familiarity with platforms like AWS, Google Cloud, or Azure.'
      }
    ],
    courses: [
      {
        title: 'Complete Python Developer in 2023: Zero to Mastery',
        platform: 'Udemy',
        url: 'https://www.udemy.com/course/complete-python-developer-zero-to-mastery/'
      },
      {
        title: 'The Odin Project',
        platform: 'Free Resource',
        url: 'https://www.theodinproject.com/'
      }
    ]
  },
  {
    slug: 'ux-designer',
    title: 'UX Designer',
    industry: 'Technology & Design',
    summary: 'Create user-friendly and intuitive digital products.',
    details: 'User Experience (UX) designers focus on the overall experience a user has with a product. They conduct user research, create wireframes and prototypes, and perform usability testing to ensure the product is easy and enjoyable to use. Their goal is to bridge the gap between user needs and business goals.',
    education: [
      {
        degree: 'Bachelor\'s in HCI or Design',
        description: 'Degrees in Human-Computer Interaction, Graphic Design, or a related field are common.'
      },
      {
        degree: 'UX/UI Design Bootcamps',
        description: 'Specialized bootcamps offer an accelerated path to learning UX principles and tools.'
      },
    ],
    skills: [
      {
        skill: 'User Research',
        description: 'Conducting interviews, surveys, and usability tests to understand user behaviors.'
      },
      {
        skill: 'Wireframing & Prototyping',
        description: 'Using tools like Figma, Sketch, or Adobe XD to create interactive mockups.'
      },
      {
        skill: 'Information Architecture',
        description: 'Organizing and structuring content in an effective and understandable way.'
      },
      {
        skill: 'Visual Communication',
        description: 'Understanding of typography, color theory, and layout principles.'
      }
    ],
    courses: [
      {
        title: 'Google UX Design Professional Certificate',
        platform: 'Coursera',
        url: 'https://www.coursera.org/professional-certificates/google-ux-design'
      },
      {
        title: 'User Experience (UX): The Ultimate Guide to Usability and UX',
        platform: 'Udemy',
        url: 'https://www.udemy.com/course/user-experience-design-fundamentals/'
      }
    ]
  },
  {
    slug: 'data-scientist',
    title: 'Data Scientist',
    industry: 'Technology & Analytics',
    summary: 'Analyze complex data to extract meaningful insights and drive business decisions.',
    details: 'Data scientists use their skills in statistics, machine learning, and programming to analyze large datasets. They identify trends, build predictive models, and communicate their findings to stakeholders to help organizations make data-driven decisions.',
    education: [
        {
            degree: 'Master\'s or Ph.D.',
            description: 'Advanced degrees in Statistics, Computer Science, or a quantitative field are often preferred.'
        },
        {
            degree: 'Bachelor\'s Degree',
            description: 'A bachelor\'s in a related field is the minimum requirement, often supplemented with online courses or certifications.'
        },
    ],
    skills: [
        {
            skill: 'Python & R',
            description: 'Proficiency in programming languages used for data analysis and machine learning.'
        },
        {
            skill: 'Machine Learning',
            description: 'Knowledge of algorithms for classification, regression, and clustering.'
        },
        {
            skill: 'Data Visualization',
            description: 'Ability to create compelling visualizations using tools like Tableau or Matplotlib.'
        },
        {
            skill: 'Statistical Analysis',
            description: 'Strong foundation in statistics and probability.'
        }
    ],
    courses: [
        {
            title: 'IBM Data Science Professional Certificate',
            platform: 'Coursera',
            url: 'https://www.coursera.org/professional-certificates/ibm-data-science'
        },
        {
            title: 'Python for Data Science and Machine Learning Bootcamp',
            platform: 'Udemy',
            url: 'https://www.udemy.com/course/python-for-data-science-and-machine-learning-bootcamp/'
        }
    ]
  }
];

export const resources: Resource[] = [
    {
        title: 'Coursera',
        description: 'Online learning platform with courses from top universities and companies.',
        url: 'https://www.coursera.org',
        category: 'Upskilling Platform'
    },
    {
        title: 'Udemy',
        description: 'A global marketplace for learning and teaching online with a massive course library.',
        url: 'https://www.udemy.com',
        category: 'Upskilling Platform'
    },
    {
        title: 'The Balance Careers',
        description: 'Provides expert advice on job searching, resume writing, and career planning.',
        url: 'https://www.thebalancemoney.com/careers-4073550',
        category: 'Article'
    },
    {
        title: 'LinkedIn Learning',
        description: 'Develop skills with expert-led online video tutorials.',
        url: 'https://www.linkedin.com/learning',
        category: 'Upskilling Platform'
    },
    {
        title: 'Glassdoor',
        description: 'Find jobs, company reviews, and salary information.',
        url: 'https://www.glassdoor.com',
        category: 'Career Counseling'
    },
    {
        title: 'Codecademy',
        description: 'Learn to code interactively, for free.',
        url: 'https://www.codecademy.com',
        category: 'Tutorial'
    }
];


export const progressItems: ProgressItem[] = [
    {
        id: '1',
        title: 'Complete Google UX Design Certificate',
        completed: true,
        category: 'Education'
    },
    {
        id: '2',
        title: 'Build a portfolio website',
        completed: false,
        category: 'Projects'
    },
    {
        id: '3',
        title: 'Learn advanced Figma prototyping',
        completed: true,
        category: 'Skills'
    },
    {
        id: '4',
        title: 'Network with 5 UX professionals',
        completed: false,
        category: 'Networking'
    },
    {
        id: '5',
        title: 'Apply to 10 junior UX designer roles',
        completed: false,
        category: 'Job Application'
    }
];
