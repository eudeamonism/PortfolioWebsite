import {
  Accordion, AccordionButton, AccordionIcon, AccordionItem, AccordionPanel,
  Badge, Box, Container, Flex, Heading, Image, Link, Stack, Text, useColorModeValue, usePrefersReducedMotion,
} from "@chakra-ui/react";
import ExperienceCredentials from "../components/ExperienceCredentials";
import WorkHistory from "../components/WorkHistory";

const Experience = () => {
  const cardBg = useColorModeValue("blue.50", "gray.800");
  const cardBorder = useColorModeValue("blue.100", "blue.700");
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
              <AccordionItem borderWidth={0}>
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
