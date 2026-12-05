import { Box, Heading, Stack, useColorModeValue } from "@chakra-ui/react";
import { ExperienceList, ExperienceTable } from "./ExperienceList";

const education = [
  ["University of Houston", "Master of Education", "08/2013 – 12/2015"],
  ["University of Houston", "Bachelor of Architecture", "08/2002 – 12/2007"],
].map((cells, index) => ({
  key: index, cells,
  title: cells[1], byline: cells[0], meta: cells[2],
}));

const certifications = [
  [(<a
      target="_blank"
      rel="noopener noreferrer"
      href="https://www.credly.com/badges/ec6dcaa2-249c-4926-a1da-10464e20e84d/public_url"
      >
      <u>AWS Educate — Getting Started with Serverless</u>
      </a>), "Lambda fundamentals; API Gateway, SQS/SNS usage for scalable serverless patterns.", "10/06/23"],
  [(<a
      target="_blank"
      rel="noopener noreferrer"
      href="https://www.credly.com/badges/192e218b-8baa-4fb5-808d-0197530eaa46/public_url"
      >
      <u>AWS Educate — Getting Started with Security</u>
      </a>), "IAM, core security services, least-privilege and identity best practices.", "10/05/23"],
  [(<a
      target="_blank"
      rel="noopener noreferrer"
      href="https://www.credly.com/badges/5f4da139-2cb2-400c-89f0-cb0c3692bc7d/public_url"
      >
      <u>AWS Educate — Getting Started with Cloud Ops</u>
      </a>), "Well-Architected Framework; ops tooling and environment management.", "10/03/23"],
  [(<a
      target="_blank"
      rel="noopener noreferrer"
      href="https://www.credly.com/badges/715e5b98-b28c-48d3-b0db-6a2d9579fa7d/public_url"
      >
      <u>AWS Educate — Getting Started with Databases</u>
      </a>), "RDS setup; SQL read/write; relational modeling overview.", "10/03/23"],
  [(<a
      target="_blank"
      rel="noopener noreferrer"
      href="https://www.credly.com/badges/ab89689d-871c-45fa-94dc-cf77b26c1bf0/public_url"
      >
      <u>AWS Educate — Getting Started with Compute</u>
      </a>), "EC2 instance fundamentals; compute families and use cases.", "10/03/23"],
  [(<a
      target="_blank"
      rel="noopener noreferrer"
      href="https://www.credly.com/badges/b9c6035a-09ec-4cbe-b4b1-f7beacb956eb/public_url"
      >
      <u>AWS Educate — Getting Started with Networking</u>
      </a>), "VPC basics; subnets, routing, and network controls.", "10/03/23"],
  [(<a
      target="_blank"
      rel="noopener noreferrer"
      href="https://www.credly.com/badges/d65b8e5b-f2f3-4419-8048-2b1ee772c3ee/public_url"
      >
      <u>AWS Educate — Getting Started with Storage</u>
      </a>), "S3 object storage patterns; lifecycle and retrieval.", "10/01/23"],
].map((cells, index) => ({
  key: index, cells,
  title: cells[0], meta: cells[2], body: cells[1],
}));

const learning = [
  [(<a target="_blank" rel="noopener noreferrer" href="https://www.udemy.com/">
      <u>Modern Front-End Development</u>
      </a>), "React 18, TypeScript, Next.js 15 App Router, Tailwind 4, Chakra; accessibility and metadata; reusable hooks; Redux Toolkit.", "25 hrs", "80+ hrs"],
  [(<a
      target="_blank"
      rel="noopener noreferrer"
      href="https://www.typescriptlang.org/"
      >
      <u>TypeScript Fundamentals</u>
      </a>), "Typing React/Next codebases; interfaces, unions, generics; type utilities; safer refactors and CI integration.", "15 hrs", "50+ hrs"],
  [(<a
      target="_blank"
      rel="noopener noreferrer"
      href="https://developer.mozilla.org/en-US/docs/Learn/CSS"
      >
      <u>CSS Flexbox & Grid</u>
      </a>), "Responsive multi-column layouts; adaptive nav; alignment/wrapping strategies across browsers.", "10 hrs", "40+ hrs"],
  [(<a
      target="_blank"
      rel="noopener noreferrer"
      href="https://nextjs.org/learn"
      >
      <u>Next.js 15 & Full-Stack Integration</u>
      </a>), "Server/Client Components, SSR/ISR; API routes with MongoDB/Prisma; Vercel deploys; perf/accessibility tuning.", "20 hrs", "60+ hrs"],
  [(<a
      target="_blank"
      rel="noopener noreferrer"
      href="https://learn.microsoft.com/en-us/dotnet/desktop/wpf/"
      >
      <u>WPF Forms & MVVM</u>
      </a>), "XAML data-binding; events; MVVM separation; prototyping dropdowns, forms, and simple dialogs.", "10 hrs", "30+ hrs"],
  [(<a
      target="_blank"
      rel="noopener noreferrer"
      href="https://learn.microsoft.com/en-us/power-bi/"
      >
      <u>Power BI</u>
      </a>), "Intro to data modeling concepts, basic DAX, and building interactive dashboards from Excel/CSV/SQL sources.", "20 hrs", "50+ hrs"],
  [(<a
      target="_blank"
      rel="noopener noreferrer"
      href="https://developer.mozilla.org/"
      >
      <u>Documentation-Driven Development</u>
      </a>), "Doc-first builds; GitHub workflows; debugging across stack; UI/UX refinements with production-style projects.", "Ongoing", "Continuous"],
  [(<a
      target="_blank"
      rel="noopener noreferrer"
      href="https://www.udemy.com/course/learn-to-build-an-e-commerce-app-with-react-and-chakra-ui/"
      >
      <u>Online E-commerce (React/Chakra)</u>
      </a>), "MERN + Redux; PayPal integration; JWT/bcrypt; Formik/Yup; error handling and deployment flows.", "21 hrs", "60+ hrs"],
  [(<a
      target="_blank"
      rel="noopener noreferrer"
      href="https://www.udemy.com/course/react-nodejs-express-mongodb-the-mern-fullstack-guide/"
      >
      <u>MERN Applications</u>
      </a>), "CRUD APIs; auth; React state strategies (props, Redux); MongoDB modeling.", "19 hrs", "50+ hrs"],
  [(<a
      target="_blank"
      rel="noopener noreferrer"
      href="https://www.udemy.com/course/react-the-complete-guide-incl-redux/"
      >
      <u>React (incl. Redux)</u>
      </a>), "Hooks (useEffect/useState/useReducer); portals/refs; TS intro in React apps.", "48 hrs", "60+ hrs"],
  [(<a
      target="_blank"
      rel="noopener noreferrer"
      href="https://www.udemy.com/course/nodejs-express-mongodb-bootcamp/"
      >
      <u>Node.js Bootcamp</u>
      </a>), "Express/Mongoose; REST + filters/pagination; auth & password reset; security/sanitization; Pug SSR.", "35 hrs", "70+ hrs"],
  [(<a
      target="_blank"
      rel="noopener noreferrer"
      href="https://www.udemy.com/course/javascript-the-complete-guide-2020-beginner-advanced/"
      >
      <u>JavaScript Bootcamp</u>
      </a>), "Functions, data structures, prototypes, events, DOM manipulation, OOP.", "25 hrs", "50+ hrs"],
  [(<a
      target="_blank"
      rel="noopener noreferrer"
      href="https://www.youtube.com/watch?v=0HcWm2AHnOI&list=PLLTvOn0ouyMtZNbxp7udZIw9uZhOaw6VW&index=3"
      >
      <u>Photo Slider (TS + React)</u>
      </a>), "Deployed animated slider with TS/React; responsive styling and asset handling.", "1.5 hrs", "5+ hrs"],
  [(<a
      target="_blank"
      rel="noopener noreferrer"
      href="https://www.youtube.com/watch?v=ffEDkqfIzxM"
      >
      <u>OpenAI Chat (Vite + React)</u>
      </a>), "OpenAI API integration; role routing; auth gate; basic moderation/filters.", "3 hrs", "10+ hrs"],
  [(<a
      target="_blank"
      rel="noopener noreferrer"
      href="https://www.udemy.com/course/javascript-object-oriented-h/"
      >
      <u>JS OOP</u>
      </a>), "OOP patterns in JS; classes, inheritance, composition.", "2 hrs", "3+ hrs"],
  [(<a
      target="_blank"
      rel="noopener noreferrer"
      href="https://www.udemy.com/course/complete-microsoft-sql-server-beginner-expert/"
      >
      <u>SQL Databases</u>
      </a>), "Querying, grouping, joining across SQL Server/MySQL/PostgreSQL/SQLite.", "2 hrs", "5+ hrs"],
  [(<a
      target="_blank"
      rel="noopener noreferrer"
      href="https://www.udemy.com/course/html5-fundamentals-for-beginners/"
      >
      <u>HTML & CSS</u>
      </a>), "Semantic structure; navigation; responsive page composition.", "5 hrs", "8+ hrs"],
].map((cells, index) => ({
  key: index, cells,
  title: cells[0], meta: `Course: ${cells[2]} · Practice: ${cells[3]}`, body: cells[1],
}));

export default function ExperienceCredentials() {
  const rule = useColorModeValue("gray.200", "gray.600");
  return (
    <>
      <Stack as="section" aria-labelledby="education" spacing={3}>
        <Heading as="h2" id="education" size="md" scrollMarginTop="64px">Education</Heading>
        <ExperienceTable label="Education table" columns={["University","Degree","Dates"]} rows={education} />
        <ExperienceList label="Degrees" rows={education} />
      </Stack>
      <Stack as="section" aria-labelledby="certifications" spacing={3}>
        <Heading as="h2" id="certifications" size="md">Certifications</Heading>
        <ExperienceTable label="Certifications table" columns={["Type","Description","Date"]} rows={certifications} />
        <ExperienceList label="Certifications" rows={certifications} />
      </Stack>
      <Box as="details" borderTopWidth="1px" borderBottomWidth="1px" borderColor={rule}>
        <Box as="summary" cursor="pointer" fontWeight="semibold" minH="48px" py={3}>
          Continuing Education
        </Box>
        <ExperienceTable label="Continuing education table" columns={["Course / Source","Skills Gained","Course","Practice"]} rows={learning} />
        <ExperienceList label="Continuing education courses" rows={learning} />
      </Box>
    </>
  );
}
