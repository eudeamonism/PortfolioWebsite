import {
  Card, CardHeader, CardBody, Container, Text, Heading, Stack, Box, Link, Wrap, WrapItem, Button,
  useColorModeValue,
} from "@chakra-ui/react";
import { Link as RouterLink } from "react-router-dom";

const profiles = [
  ["LinkedIn", "https://www.linkedin.com/in/evanvargas/"],
  ["GitHub", "https://github.com/eudeamonism"],
  ["2025 résumé (Google Docs)", "https://docs.google.com/document/d/1N_B31qmCsJUNhmawdubjAXJ-lC73uH4i8LwkFlZRRcM/edit?usp=sharing"],
];

export default function ContactCard() {
  const headingColor = useColorModeValue("blue.800", "blue.100");
  const muted = useColorModeValue("gray.600", "gray.300");

  return (
    <Container as="main" maxW="container.sm" px={{ base: 4, md: 8 }} py={{ base: 6, md: 10 }}>
      <Card borderWidth="1px" shadow="sm">
        <CardHeader p={{ base: 4, md: 6 }} pb={{ base: 2, md: 2 }}>
          <Heading as="h1" size="lg" color={headingColor}>Contact</Heading>
          <Text color={muted} mt={2}>Evan Vargas · Houston, TX</Text>
        </CardHeader>
        <CardBody p={{ base: 4, md: 6 }}>
          <Stack spacing={5}>
            <Box>
              <Heading as="h2" size="sm">Email and phone</Heading>
              <Stack direction={{ base: "column", sm: "row" }} spacing={{ base: 0, sm: 4 }}>
                <Link display="inline-flex" alignItems="center" minH="44px" href="mailto:evanvargas@gmail.com" textDecoration="underline">
                  evanvargas@gmail.com
                </Link>
                <Link display="inline-flex" alignItems="center" minH="44px" href="tel:+17133825146" textDecoration="underline">
                  (713) 382-5146
                </Link>
              </Stack>
            </Box>
            <Box>
              <Heading as="h2" size="sm" mb={2}>Profiles and work history</Heading>
              <Text color={muted} fontSize="sm" mb={3}>The 2025 résumé predates my current City of Houston role. See Current experience for my latest work history.</Text>
              <Wrap spacing={2}>
                <WrapItem>
                  <Button as={RouterLink} to="/about" size="sm" minH="44px" colorScheme="blue"
                    className="portfolio-tap portfolio-lift">
                    Current experience
                  </Button>
                </WrapItem>
                {profiles.map(([name, href]) => (
                  <WrapItem key={name}>
                    <Button as="a" href={href} target="_blank" rel="noopener noreferrer"
                      size="sm" minH="44px" variant="outline" colorScheme="blue"
                      className="portfolio-tap portfolio-lift">
                      {name}
                    </Button>
                  </WrapItem>
                ))}
              </Wrap>
            </Box>
          </Stack>
        </CardBody>
      </Card>
    </Container>
  );
}
