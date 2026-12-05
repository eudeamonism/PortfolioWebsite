import {
  Accordion, AccordionButton, AccordionIcon, AccordionItem, AccordionPanel,
  Badge, Box, Container, Flex, Heading, Image, Link, Stack, Text, useColorModeValue, usePrefersReducedMotion,
} from "@chakra-ui/react";
import { Prose } from "@nikolovlazar/chakra-ui-prose";
import WorkHistory from "../components/WorkHistory";

const Experience = () => {
  const cardBg = useColorModeValue("blue.50", "gray.800");
  const cardBorder = useColorModeValue("blue.200", "blue.500");
  const disclosureHover = useColorModeValue("blue.100", "whiteAlpha.200");
  const resourceInk = useColorModeValue("blue.800", "blue.100");
  const reduceMotion = usePrefersReducedMotion();

  return (
    <Box as="main" pb={10}>
      <Container maxW="container.xl" pt={{ base: 4, md: 8 }} px={{ base: 4, md: 8 }}>
        <Stack as="header" spacing={{ base: 2, md: 3 }} mb={{ base: 4, md: 6 }}>
          <Flex align="center" gap={{ base: 3, md: 4 }}>
            <Image src="/assets/VargasEvanProfileSquare.jpg" alt="" borderRadius="full"
              boxSize={{ base: "64px", md: "80px" }} objectFit="cover" flexShrink={0} />
            <Box minW={0}>
              <Heading as="h1" size={{ base: "lg", md: "xl" }}>Evan Vargas</Heading>
              <Text color={resourceInk} fontSize={{ base: "sm", md: "md" }} mt={1}>
                Senior Plan Analyst · Houston Public Works
              </Text>
            </Box>
          </Flex>
          <Flex as="address" id="contact" aria-label="Contact Evan Vargas" fontStyle="normal"
            wrap="wrap" columnGap={4} rowGap={0} color={resourceInk} fontSize="sm">
            <Link href="tel:+17133825146" minH="44px" display="inline-flex" alignItems="center" textDecoration="underline">
              (713) 382-5146
            </Link>
            <Link href="mailto:evanvargas@gmail.com" minH="44px" display="inline-flex" alignItems="center" textDecoration="underline">
              evanvargas@gmail.com
            </Link>
            <Link href="https://www.linkedin.com/in/evanvargas/" isExternal minH="44px" display="inline-flex" alignItems="center" textDecoration="underline">
              LinkedIn
            </Link>
          </Flex>
        </Stack>
        <Box
          as="section"
          aria-labelledby="current-role"
          bg={cardBg}
          borderWidth="1px"
          borderColor={cardBorder}
          borderLeftWidth="4px"
          rounded="lg"
          p={{ base: 4, md: 6 }}
          mb={{ base: 6, md: 8 }}
        >
          <Stack spacing={3}>
            <Stack
              direction={{ base: "column", md: "row" }}
              justify="space-between"
              align={{ base: "flex-start", md: "center" }}
              spacing={{ base: 2, md: 4 }}
            >
              <Badge colorScheme="blue">Current role</Badge>
              <Text fontSize="sm" fontWeight="semibold">Dec 2025–Present</Text>
            </Stack>
            <Heading id="current-role" as="h2" size={{ base: "md", md: "lg" }}>
              Senior Plan Analyst
            </Heading>
            <Box>
              <Text fontWeight="semibold">City of Houston Public Works</Text>
              <Text fontSize="sm">
                Infrastructure &amp; Development Services, Taps &amp; Meters · Houston, TX
              </Text>
            </Box>
            <Text>
              I review architectural and civil utility plans for proposed water and sanitary sewer
              service. Within my review scope, I compare utility drawings with the supporting
              documents and applicable City standards. I write review comments and help applicants
              and their design teams understand what to address before resubmittal.
            </Text>
            <Accordion allowToggle reduceMotion={reduceMotion}>
              <AccordionItem borderColor={cardBorder} borderBottomWidth={0}>
                <Heading as="h3" size="sm">
                  <AccordionButton
                    minH="48px"
                    px={2}
                    rounded="md"
                    fontWeight="semibold"
                    _hover={{ bg: disclosureHover }}
                    _expanded={{ bg: disclosureHover }}
                  >
                    <Box as="span" flex="1" textAlign="left">Standards and documents</Box>
                    <AccordionIcon />
                  </AccordionButton>
                </Heading>
                <AccordionPanel px={2} pb={1}>
                  <Stack spacing={3} fontSize="sm">
                    <Text>
                      Houston’s Infrastructure Design Manual covers the easement, water service,
                      and wastewater drawing requirements I reference in plan review. The City’s
                      plan review guide lists the capacity letter and points of connection among
                      the documents and details checked during review.
                    </Text>
                    <Link
                      href="https://www.houstonpermittingcenter.org/media/6371/download?inline="
                      isExternal
                      color={resourceInk}
                      textDecoration="underline"
                    >
                      2026 Infrastructure Design Manual (PDF)
                    </Link>
                    <Link
                      href="https://www.houstonpermittingcenter.org/sites/g/files/nwywnm431/files/2025-09/Understanding%20The%20Plan%20Review%20Process_BuildExpo%202025.pdf#page=16"
                      isExternal
                      color={resourceInk}
                      textDecoration="underline"
                    >
                      Houston plan review guide (PDF)
                    </Link>
                  </Stack>
                </AccordionPanel>
              </AccordionItem>
            </Accordion>
          </Stack>
        </Box>

        <Box borderWidth="1px" rounded="md" px={{ base: 3, md: 4 }}>
            <Prose>
              {/* =========================
                  WORK EXPERIENCE (TABLE STYLE)
                 ========================= */}
              <h2>Work Experience</h2>
              <WorkHistory />

              <hr />

              {/* =========================
                  EDUCATION (TABLE STYLE)
                 ========================= */}
              <h2>Education</h2>
              <Box role="region" aria-label="Education table" tabIndex={0} overflowX="auto">
              <table style={{ minWidth: "34rem" }}>
                <thead>
                  <tr>
                    <th>University</th>
                    <th>Degree</th>
                    <th>Dates</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>University of Houston</td>
                    <td>Master of Education</td>
                    <td>08/2013 – 12/2015</td>
                  </tr>
                  <tr>
                    <td>University of Houston</td>
                    <td>Bachelor of Architecture</td>
                    <td>08/2002 – 12/2007</td>
                  </tr>
                </tbody>
              </table>
              </Box>

              <hr />
              {/* =========================
                  CERTIFICATIONS
                 ========================= */}
              <h2>Certifications</h2>
              <Box role="region" aria-label="Certifications table" tabIndex={0} overflowX="auto">
              <table style={{ minWidth: "34rem" }}>
                <thead>
                  <tr>
                    <th>Type</th>
                    <th>Description</th>
                    <th>Date</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>
                      <a
                        target="_blank"
                        rel="noopener noreferrer"
                        href="https://www.credly.com/badges/ec6dcaa2-249c-4926-a1da-10464e20e84d/public_url"
                      >
                        <u>AWS Educate — Getting Started with Serverless</u>
                      </a>
                    </td>
                    <td>
                      Lambda fundamentals; API Gateway, SQS/SNS usage for scalable serverless
                      patterns.
                    </td>
                    <td>10/06/23</td>
                  </tr>
                  <tr>
                    <td>
                      <a
                        target="_blank"
                        rel="noopener noreferrer"
                        href="https://www.credly.com/badges/192e218b-8baa-4fb5-808d-0197530eaa46/public_url"
                      >
                        <u>AWS Educate — Getting Started with Security</u>
                      </a>
                    </td>
                    <td>
                      IAM, core security services, least-privilege and identity best
                      practices.
                    </td>
                    <td>10/05/23</td>
                  </tr>
                  <tr>
                    <td>
                      <a
                        target="_blank"
                        rel="noopener noreferrer"
                        href="https://www.credly.com/badges/5f4da139-2cb2-400c-89f0-cb0c3692bc7d/public_url"
                      >
                        <u>AWS Educate — Getting Started with Cloud Ops</u>
                      </a>
                    </td>
                    <td>
                      Well-Architected Framework; ops tooling and environment management.
                    </td>
                    <td>10/03/23</td>
                  </tr>
                  <tr>
                    <td>
                      <a
                        target="_blank"
                        rel="noopener noreferrer"
                        href="https://www.credly.com/badges/715e5b98-b28c-48d3-b0db-6a2d9579fa7d/public_url"
                      >
                        <u>AWS Educate — Getting Started with Databases</u>
                      </a>
                    </td>
                    <td>
                      RDS setup; SQL read/write; relational modeling overview.
                    </td>
                    <td>10/03/23</td>
                  </tr>
                  <tr>
                    <td>
                      <a
                        target="_blank"
                        rel="noopener noreferrer"
                        href="https://www.credly.com/badges/ab89689d-871c-45fa-94dc-cf77b26c1bf0/public_url"
                      >
                        <u>AWS Educate — Getting Started with Compute</u>
                      </a>
                    </td>
                    <td>
                      EC2 instance fundamentals; compute families and use cases.
                    </td>
                    <td>10/03/23</td>
                  </tr>
                  <tr>
                    <td>
                      <a
                        target="_blank"
                        rel="noopener noreferrer"
                        href="https://www.credly.com/badges/b9c6035a-09ec-4cbe-b4b1-f7beacb956eb/public_url"
                      >
                        <u>AWS Educate — Getting Started with Networking</u>
                      </a>
                    </td>
                    <td>
                      VPC basics; subnets, routing, and network controls.
                    </td>
                    <td>10/03/23</td>
                  </tr>
                  <tr>
                    <td>
                      <a
                        target="_blank"
                        rel="noopener noreferrer"
                        href="https://www.credly.com/badges/d65b8e5b-f2f3-4419-8048-2b1ee772c3ee/public_url"
                      >
                        <u>AWS Educate — Getting Started with Storage</u>
                      </a>
                    </td>
                    <td>
                      S3 object storage patterns; lifecycle and retrieval.
                    </td>
                    <td>10/01/23</td>
                  </tr>
                </tbody>
              </table>
              </Box>

              <hr />

              {/* =========================
                  CONTINUING EDUCATION (TABLE STYLE)
                 ========================= */}
              <Box as="details" my={4}>
              <Box as="summary" cursor="pointer" fontWeight="semibold" minH="44px" py={2}>
                Continuing Education
              </Box>
              <Box role="region" aria-label="Continuing education table" tabIndex={0} overflowX="auto">
              <table style={{ minWidth: "34rem" }}>
                <thead>
                  <tr>
                    <th>Course / Source</th>
                    <th>Skills Gained</th>
                    <th>Course</th>
                    <th>Practice</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>
                      <a target="_blank" rel="noopener noreferrer" href="https://www.udemy.com/">
                        <u>Modern Front-End Development</u>
                      </a>
                    </td>
                    <td>
                      React 18, TypeScript, Next.js 15 App Router, Tailwind 4, Chakra;
                      accessibility and metadata; reusable hooks; Redux Toolkit.
                    </td>
                    <td>25 hrs</td>
                    <td>80+ hrs</td>
                  </tr>

                  <tr>
                    <td>
                      <a
                        target="_blank"
                        rel="noopener noreferrer"
                        href="https://www.typescriptlang.org/"
                      >
                        <u>TypeScript Fundamentals</u>
                      </a>
                    </td>
                    <td>
                      Typing React/Next codebases; interfaces, unions, generics; type
                      utilities; safer refactors and CI integration.
                    </td>
                    <td>15 hrs</td>
                    <td>50+ hrs</td>
                  </tr>

                  <tr>
                    <td>
                      <a
                        target="_blank"
                        rel="noopener noreferrer"
                        href="https://developer.mozilla.org/en-US/docs/Learn/CSS"
                      >
                        <u>CSS Flexbox & Grid</u>
                      </a>
                    </td>
                    <td>
                      Responsive multi-column layouts; adaptive nav; alignment/wrapping
                      strategies across browsers.
                    </td>
                    <td>10 hrs</td>
                    <td>40+ hrs</td>
                  </tr>

                  <tr>
                    <td>
                      <a
                        target="_blank"
                        rel="noopener noreferrer"
                        href="https://nextjs.org/learn"
                      >
                        <u>Next.js 15 & Full-Stack Integration</u>
                      </a>
                    </td>
                    <td>
                      Server/Client Components, SSR/ISR; API routes with MongoDB/Prisma;
                      Vercel deploys; perf/accessibility tuning.
                    </td>
                    <td>20 hrs</td>
                    <td>60+ hrs</td>
                  </tr>

                  <tr>
                    <td>
                      <a
                        target="_blank"
                        rel="noopener noreferrer"
                        href="https://learn.microsoft.com/en-us/dotnet/desktop/wpf/"
                      >
                        <u>WPF Forms & MVVM</u>
                      </a>
                    </td>
                    <td>
                      XAML data-binding; events; MVVM separation; prototyping dropdowns,
                      forms, and simple dialogs.
                    </td>
                    <td>10 hrs</td>
                    <td>30+ hrs</td>
                  </tr>

                  <tr>
                    <td>
                      <a
                        target="_blank"
                        rel="noopener noreferrer"
                        href="https://learn.microsoft.com/en-us/power-bi/"
                      >
                        <u>Power BI</u>
                      </a>
                    </td>
                    <td>
                      Intro to data modeling concepts, basic DAX, and building interactive
                      dashboards from Excel/CSV/SQL sources.
                    </td>
                    <td>20 hrs</td>
                    <td>50+ hrs</td>
                  </tr>

                  <tr>
                    <td>
                      <a
                        target="_blank"
                        rel="noopener noreferrer"
                        href="https://developer.mozilla.org/"
                      >
                        <u>Documentation-Driven Development</u>
                      </a>
                    </td>
                    <td>
                      Doc-first builds; GitHub workflows; debugging across stack; UI/UX
                      refinements with production-style projects.
                    </td>
                    <td>Ongoing</td>
                    <td>Continuous</td>
                  </tr>

                  <tr>
                    <td>
                      <a
                        target="_blank"
                        rel="noopener noreferrer"
                        href="https://www.udemy.com/course/learn-to-build-an-e-commerce-app-with-react-and-chakra-ui/"
                      >
                        <u>Online E-commerce (React/Chakra)</u>
                      </a>
                    </td>
                    <td>
                      MERN + Redux; PayPal integration; JWT/bcrypt; Formik/Yup; error
                      handling and deployment flows.
                    </td>
                    <td>21 hrs</td>
                    <td>60+ hrs</td>
                  </tr>

                  <tr>
                    <td>
                      <a
                        target="_blank"
                        rel="noopener noreferrer"
                        href="https://www.udemy.com/course/react-nodejs-express-mongodb-the-mern-fullstack-guide/"
                      >
                        <u>MERN Applications</u>
                      </a>
                    </td>
                    <td>
                      CRUD APIs; auth; React state strategies (props, Redux); MongoDB
                      modeling.
                    </td>
                    <td>19 hrs</td>
                    <td>50+ hrs</td>
                  </tr>

                  <tr>
                    <td>
                      <a
                        target="_blank"
                        rel="noopener noreferrer"
                        href="https://www.udemy.com/course/react-the-complete-guide-incl-redux/"
                      >
                        <u>React (incl. Redux)</u>
                      </a>
                    </td>
                    <td>
                      Hooks (useEffect/useState/useReducer); portals/refs; TS intro in React
                      apps.
                    </td>
                    <td>48 hrs</td>
                    <td>60+ hrs</td>
                  </tr>

                  <tr>
                    <td>
                      <a
                        target="_blank"
                        rel="noopener noreferrer"
                        href="https://www.udemy.com/course/nodejs-express-mongodb-bootcamp/"
                      >
                        <u>Node.js Bootcamp</u>
                      </a>
                    </td>
                    <td>
                      Express/Mongoose; REST + filters/pagination; auth & password reset;
                      security/sanitization; Pug SSR.
                    </td>
                    <td>35 hrs</td>
                    <td>70+ hrs</td>
                  </tr>

                  <tr>
                    <td>
                      <a
                        target="_blank"
                        rel="noopener noreferrer"
                        href="https://www.udemy.com/course/javascript-the-complete-guide-2020-beginner-advanced/"
                      >
                        <u>JavaScript Bootcamp</u>
                      </a>
                    </td>
                    <td>
                      Functions, data structures, prototypes, events, DOM manipulation, OOP.
                    </td>
                    <td>25 hrs</td>
                    <td>50+ hrs</td>
                  </tr>

                  <tr>
                    <td>
                      <a
                        target="_blank"
                        rel="noopener noreferrer"
                        href="https://www.youtube.com/watch?v=0HcWm2AHnOI&list=PLLTvOn0ouyMtZNbxp7udZIw9uZhOaw6VW&index=3"
                      >
                        <u>Photo Slider (TS + React)</u>
                      </a>
                    </td>
                    <td>
                      Deployed animated slider with TS/React; responsive styling and asset
                      handling.
                    </td>
                    <td>1.5 hrs</td>
                    <td>5+ hrs</td>
                  </tr>

                  <tr>
                    <td>
                      <a
                        target="_blank"
                        rel="noopener noreferrer"
                        href="https://www.youtube.com/watch?v=ffEDkqfIzxM"
                      >
                        <u>OpenAI Chat (Vite + React)</u>
                      </a>
                    </td>
                    <td>
                      OpenAI API integration; role routing; auth gate; basic
                      moderation/filters.
                    </td>
                    <td>3 hrs</td>
                    <td>10+ hrs</td>
                  </tr>

                  <tr>
                    <td>
                      <a
                        target="_blank"
                        rel="noopener noreferrer"
                        href="https://www.udemy.com/course/javascript-object-oriented-h/"
                      >
                        <u>JS OOP</u>
                      </a>
                    </td>
                    <td>
                      OOP patterns in JS; classes, inheritance, composition.
                    </td>
                    <td>2 hrs</td>
                    <td>3+ hrs</td>
                  </tr>

                  <tr>
                    <td>
                      <a
                        target="_blank"
                        rel="noopener noreferrer"
                        href="https://www.udemy.com/course/complete-microsoft-sql-server-beginner-expert/"
                      >
                        <u>SQL Databases</u>
                      </a>
                    </td>
                    <td>
                      Querying, grouping, joining across SQL Server/MySQL/PostgreSQL/SQLite.
                    </td>
                    <td>2 hrs</td>
                    <td>5+ hrs</td>
                  </tr>

                  <tr>
                    <td>
                      <a
                        target="_blank"
                        rel="noopener noreferrer"
                        href="https://www.udemy.com/course/html5-fundamentals-for-beginners/"
                      >
                        <u>HTML & CSS</u>
                      </a>
                    </td>
                    <td>
                      Semantic structure; navigation; responsive page composition.
                    </td>
                    <td>5 hrs</td>
                    <td>8+ hrs</td>
                  </tr>
                </tbody>
              </table>
              </Box>
              </Box>

              <hr />

            </Prose>
        </Box>
      </Container>
    </Box>
  );
};

export default Experience;
