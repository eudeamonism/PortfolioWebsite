import { Box, Button, Heading, Container, SimpleGrid, Stack, Text, useColorModeValue } from "@chakra-ui/react";
import { Link } from "react-router-dom";

const skillGroups = [
  {
    title: "Utility plan review",
    points: [
      "Water and sanitary sewer utility drawings, meter services, plan-and-profile sheets, and points of connection",
      "Wastewater Capacity Reservation letters, recorded plats, and applicable easement agreements",
      "Infrastructure Design Manual requirements, written review comments, and applicant consultations",
    ],
    link: ["See utility review experience", "/about"],
  },
  {
    title: "Architecture and BIM automation",
    points: [
      "Architectural and civil drawing coordination, design documentation, and cross-checking supporting records",
      "Revit plugins and Dynamo scripts for renumbering, sheets, rooms, and doors; C#/.NET and Python",
      "Internal tool interfaces, WPF/XAML exploration, user documentation, and team training",
    ],
    link: ["See Revit and BIM work", "/projects"],
  },
  {
    title: "Web interfaces",
    points: [
      "React, TypeScript, JavaScript, and Next.js; component-based interfaces and forms with Chakra UI, Material UI, or Tailwind",
      "Responsive HTML/CSS layouts, keyboard interactions, and visible feedback for users",
      "Redux Toolkit and REST integration; component tests with Jest and React Testing Library",
    ],
    link: ["See web projects", "/projects"],
  },
  {
    title: "APIs, reporting, and deployment",
    points: [
      "Node.js / Express APIs, request validation, authentication flows, MongoDB / Mongoose, and SQL fundamentals",
      "Power BI and Excel for modeling and reporting; Python and Pandas for data preparation",
      "Git and GitHub for version control; Vercel for builds and deployment",
    ],
  },
];

export default function Skills() {
  const headingColor = useColorModeValue("blue.800", "blue.100");
  const muted = useColorModeValue("gray.600", "gray.300");
  const cardBg = useColorModeValue("white", "gray.800");
  const border = useColorModeValue("gray.200", "gray.600");

  return (
    <Container as="main" maxW="container.xl" px={{ base: 4, md: 8 }} py={{ base: 6, md: 10 }}>
      <Stack spacing={3} maxW="3xl" mb={7}>
        <Heading as="h1" size={{ base: "lg", md: "xl" }} color={headingColor}>Technical skills</Heading>
        <Text color={muted}>Utility plan review is my current work. Architecture, BIM automation, and web development help me read complex documents and build clearer workflows.</Text>
      </Stack>
      <SimpleGrid columns={{ base: 1, md: 2 }} spacing={5}>
        {skillGroups.map(({ title, points, link }, index) => (
          <Stack as="section" key={title} aria-labelledby={`skill-group-${index}`}
            bg={cardBg} borderWidth="1px" borderColor={border} rounded="lg" p={{ base: 4, md: 6 }}
            minW={0} spacing={3}>
            <Heading as="h2" id={`skill-group-${index}`} size="md" color={headingColor}>
              {title}
            </Heading>
            <Stack as="ul" pl={5} spacing={2}>
              {points.map((point) => <Box as="li" key={point}>{point}</Box>)}
            </Stack>
            {link && <Box mt="auto">
              <Button as={Link} to={link[1]} colorScheme="blue" variant="outline" size="sm"
                minH="44px" className="portfolio-tap portfolio-lift">
                {link[0]}
              </Button>
            </Box>}
          </Stack>
        ))}
      </SimpleGrid>
    </Container>
  );
}
