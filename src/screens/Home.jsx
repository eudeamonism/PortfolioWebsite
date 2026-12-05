import {
  Box,
  Button,
  Center,
  Container,
  Heading,
  Image,
  Link,
  Text,
  Stack,
  useColorModeValue,
} from "@chakra-ui/react";
import { Prose } from "@nikolovlazar/chakra-ui-prose";
import { NavLink } from "react-router-dom";

const Home = () => {
  const ink = useColorModeValue("blue.800", "blue.100");
  const titleColor = useColorModeValue("orange.700", "orange.300");

  return (
    <Container as="main" maxW="container.md" px={{ base: 4, md: 8 }}
      pt={{ base: 5, md: 10 }} pb={{ base: 10, md: 16 }}>
      <Center>
        <NavLink to="/about" aria-label="View experience" className="portfolio-photo">
          <Image
            src="/assets/VargasEvanProfileSquare.jpg"
            boxSize={{ base: "175px", md: "240px" }}
            borderRadius="full"
            boxShadow="base"
            alt="Evan Vargas profile photo"
          />
        </NavLink>
      </Center>

      <Heading as="h1" size={{ base: "lg", md: "xl" }} textAlign="center" mt={5}
        color={titleColor}>
        Evan Vargas
      </Heading>
      <Text textAlign="center" mt={2} color={ink}>
        <Link as={NavLink} to="/about" className="portfolio-section-link" fontWeight="semibold" textDecoration="underline">
          Senior Plan Analyst · City of Houston Public Works
        </Link>
      </Text>
      <Text textAlign="center" fontSize="sm" mt={1}>Taps &amp; Meters</Text>

      <Stack direction={{ base: "column", sm: "row" }} justify="center" mt={5} spacing={3}>
        <Button as={NavLink} to="/about" colorScheme="blue" minH="44px"
          className="portfolio-tap portfolio-lift">
          Utility review experience
        </Button>
        <Button as={NavLink} to="/projects" variant="outline" colorScheme="blue" minH="44px"
          className="portfolio-tap portfolio-lift">
          Selected projects
        </Button>
      </Stack>

      <Box mt={{ base: 5, md: 7 }} color={ink}>
        <Prose>
          <p>
            I review water and sanitary sewer plans for development projects in Houston. My job
            is to check that the proposed work matches what the City has authorized for that
            site and to give applicants clear, specific comments when the drawings or supporting
            documents don’t line up.
          </p>

          <h2>What I review</h2>
          <ul>
            <li>
              <strong>Capacity and connections.</strong> I check that the capacity reservation
              letter covers the proposed building and use, and that the utility drawings show
              the authorized points of connection.
            </li>
            <li>
              <strong>Utility drawings.</strong> I apply Houston’s Infrastructure Design Manual
              to the water and sewer details within my review scope, including meter services
              and sewer connections. I cross-check approved plan-and-profile drawings when required.
            </li>
            <li>
              <strong>Plats and easements.</strong> I compare the utility layout with recorded
              plats and applicable easement agreements to check that the proposed service routes
              and meter locations match the supporting documents.
            </li>
          </ul>

          <h2>How my background informs the work</h2>
          <p>
            My background in architecture helps me read across drawing sets and catch conflicts
            between documents. My experience with software and automation helps me make review
            workflows clearer, including setting up an intake for applicants to get specific
            review questions answered.
          </p>
        </Prose>
      </Box>
    </Container>
  );
};

export default Home;
