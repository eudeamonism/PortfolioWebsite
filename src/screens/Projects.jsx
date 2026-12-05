import {
  Badge, Box, Button, Container, Heading, SimpleGrid, Stack, Text, Wrap, WrapItem,
  useColorModeValue,
} from "@chakra-ui/react";
import { Link as RouterLink } from "react-router-dom";

const source = (repo) => `https://github.com/eudeamonism/${repo}`;

const selected = [
  {
    name: "Revit workflow automation",
    type: "Practice technology · VLK Architects",
    detail: "I built Revit plugins and internal tools to automate renumbering, sheet data, and room and door workflows. I designed the plugin interfaces and wrote documentation and training for the teams using them.",
    tags: ["Revit", "C# / .NET", "Dynamo", "Python"],
    context: "Internal work. Tools and project files aren’t public.",
    links: [{ label: "See VLK in Experience", path: "/" }],
  },
  {
    name: "Neighbors",
    type: "Independent project · Full-stack web",
    detail: "A community issue-reporting app. I built the React interface for submitting and browsing reports and the Express API for users, complaints, and filters, backed by MongoDB.",
    tags: ["React", "Chakra UI", "Express", "MongoDB"],
    context: "Source available. No public demo linked.",
    links: [
      { label: "Frontend source", href: source("neighborsWebsite") },
      { label: "API source", href: source("neighborsAPI") },
    ],
  },
  {
    name: "GalleryPan",
    type: "Front-end interaction · Photo slider",
    detail: "I built a responsive photo gallery with TypeScript and React. React manages the active image; Sass handles the transitions and adapts the layout across screen sizes.",
    tags: ["TypeScript", "React", "Sass"],
    links: [
      { label: "Live demo", href: "https://gallery-pan.vercel.app/" },
      { label: "Source code", href: source("GalleryPan") },
    ],
  },
  {
    name: "ImEx Cargo",
    type: "Web design · Logistics site concept",
    detail: "I prototyped a logistics-site redesign with responsive navigation, light and dark modes, and form validation. It’s a design concept, not the company’s production site.",
    tags: ["React", "Chakra UI", "Formik", "Yup"],
    links: [
      { label: "Live prototype", href: "https://imexcargo-two.vercel.app/" },
      { label: "Source code", href: source("ImExCargo") },
    ],
  },
];

const archive = [
  ["Portfolio website (this site)", "PortfolioWebsite"],
  ["Next.js portfolio", "nextjs-portfolio"],
  ["For Club & Country", "appSite", "Live site not available."],
  ["Destination Resort", null, "No public source link available."],
  ["Poké Express", "poke-express", "Live demo could not be verified."],
  ["eCommerce project", "ecommerce"],
  ["OpenAI chat app", "chatBotAI"],
  ["Favorite Place", "mErN"],
  ["NZWalks", "NZWalks"],
  ["Next.js dashboard", "nextjs-dashboard"],
  ["Discord bot", "DiscordBot"],
  ["Python Pandas template", "python-pandas-template"],
  ["Python Flask example", "python-flask-example1"],
  ["Easy Problems", "EasyProblems"],
  [".NET + React", "dotNetReact"],
];

function ProjectLink({ label, href, path, name }) {
  return (
    <Button
      as={href ? "a" : RouterLink}
      href={href}
      to={path}
      target={href ? "_blank" : undefined}
      rel={href ? "noopener noreferrer" : undefined}
      aria-label={href ? `${label} for ${name}` : undefined}
      size="sm"
      variant="outline"
      colorScheme="blue"
      minH="44px"
      className="portfolio-tap portfolio-lift"
    >
      {label}
    </Button>
  );
}

export default function Projects() {
  const cardBg = useColorModeValue("white", "gray.800");
  const headingColor = useColorModeValue("blue.800", "blue.100");
  const muted = useColorModeValue("gray.600", "gray.300");
  const border = useColorModeValue("gray.200", "gray.600");

  return (
    <Container as="main" maxW="container.xl" px={{ base: 4, md: 8 }} py={{ base: 6, md: 10 }}>
      <Stack spacing={3} maxW="3xl" mb={7}>
        <Heading as="h1" size={{ base: "lg", md: "xl" }} color={headingColor}>Projects &amp; Skills</Heading>
        <Text color={muted}>Revit tools for architecture teams and web projects that show how I design interfaces and build the workflows behind them.</Text>
      </Stack>
      <Heading as="h2" size="md" color={headingColor} mb={4}>Selected projects</Heading>
      <SimpleGrid columns={{ base: 1, md: 2 }} spacing={5}>
        {selected.map(({ name, type, detail, tags, context, links }, index) => (
          <Stack
            as="article"
            key={name}
            aria-labelledby={`project-${index}`}
            bg={cardBg}
            borderWidth="1px"
            borderColor={border}
            rounded="lg"
            p={{ base: 4, md: 6 }}
            spacing={3}
            minW={0}
          >
            <Text fontSize="sm" fontWeight="semibold" color={muted}>{type}</Text>
            <Heading as="h3" id={`project-${index}`} size="md" color={headingColor}>{name}</Heading>
            <Text>{detail}</Text>
            <Wrap spacing={2}>
              {tags.map((tag) => <WrapItem key={tag}><Badge colorScheme="blue">{tag}</Badge></WrapItem>)}
            </Wrap>
            {context && <Text fontSize="sm" color={muted}>{context}</Text>}
            <Box flex={1} />
            <Wrap spacing={2}>
              {links.map((link) => (
                <WrapItem key={link.label}><ProjectLink {...link} name={name} /></WrapItem>
              ))}
            </Wrap>
          </Stack>
        ))}
      </SimpleGrid>
      <Stack as="section" id="skills" aria-labelledby="skills-heading" scrollMarginTop="64px" mt={8} spacing={4}>
        <Heading as="h2" id="skills-heading" size="md" color={headingColor}>Technical skills</Heading>
        <SimpleGrid as="dl" columns={{ base: 1, md: 3 }} spacing={5}>
          <Box>
            <Text as="dt" fontWeight="semibold">Utility plan review</Text>
            <Text as="dd" color={muted} fontSize="sm" mt={1}>
              Water and sanitary sewer drawings, capacity letters, recorded plats and easements, plan-and-profile sheets, and applicant review comments.
            </Text>
          </Box>
          <Box>
            <Text as="dt" fontWeight="semibold">Architecture &amp; BIM</Text>
            <Text as="dd" color={muted} fontSize="sm" mt={1}>
              Drawing coordination and documentation; Revit automation with C#/.NET, Dynamo, and Python; internal tools and team training.
            </Text>
          </Box>
          <Box>
            <Text as="dt" fontWeight="semibold">Web &amp; data</Text>
            <Text as="dd" color={muted} fontSize="sm" mt={1}>
              Responsive interfaces with React, TypeScript, and Chakra UI; Express and MongoDB APIs; component testing, Git, and Vercel. Power BI and Excel for reporting.
            </Text>
          </Box>
        </SimpleGrid>
      </Stack>
      <Box as="details" mt={7} rounded="lg" borderWidth="1px" borderColor={border} bg={cardBg}>
        <Box as="summary" className="portfolio-tap" cursor="pointer" px={4} py={3} fontWeight="semibold">
          Project archive
        </Box>
        <SimpleGrid as="ul" listStyleType="none" columns={{ base: 1, md: 2 }} spacing={3} p={4} pt={2}>
          {archive.map(([name, repo, status]) => (
            <Stack as="li" key={name} spacing={1} borderTopWidth="1px" borderColor={border} pt={2}>
              <Heading as="h2" size="sm">{name}</Heading>
              {status && <Text color={muted} fontSize="sm">{status}</Text>}
              {repo && <Box><ProjectLink label="Source code" href={source(repo)} name={name} /></Box>}
            </Stack>
          ))}
        </SimpleGrid>
      </Box>
    </Container>
  );
}
