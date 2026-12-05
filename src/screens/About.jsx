import {
  Box, Container, Flex, Heading, Image, Link, Stack, Text, useColorModeValue,
} from "@chakra-ui/react";
import { Link as RouterLink } from "react-router-dom";
import ExperienceCredentials from "../components/ExperienceCredentials";
import WorkHistory from "../components/WorkHistory";

const Experience = () => {
  const resourceInk = useColorModeValue("blue.800", "blue.100");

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
                Senior Plan Analyst · City of Houston Public Works
              </Text>
            </Box>
          </Flex>
          <Link as={RouterLink} to="/#education" display="block" w="fit-content"
            minH="44px" fontSize="sm" color={resourceInk} borderRadius="sm"
            _hover={{ textDecoration: "none" }} _focusVisible={{ outline: "2px solid currentColor", outlineOffset: "3px" }}>
            <Text as="span" display="block" fontWeight="semibold" textDecoration="underline"
              textUnderlineOffset="3px">University of Houston</Text>
            <Text as="span" display="block">Bachelor of Architecture · Master of Education</Text>
          </Link>
          <Flex as="address" id="contact" aria-label="Contact Evan Vargas" fontStyle="normal"
            scrollMarginTop="64px" wrap="wrap" columnGap={4} rowGap={0} color={resourceInk} fontSize="sm">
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
        <Stack spacing={{ base: 7, md: 9 }}>
          <Stack as="section" aria-labelledby="work-history" spacing={3}>
            <Heading as="h2" id="work-history" size="md">Work Experience</Heading>
            <WorkHistory />
          </Stack>
          <ExperienceCredentials />
        </Stack>
      </Container>
    </Box>
  );
};

export default Experience;
