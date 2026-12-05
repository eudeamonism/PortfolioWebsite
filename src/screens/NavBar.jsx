import { Box, Flex, Link, useColorModeValue } from "@chakra-ui/react";
import { NavLink } from "react-router-dom";
import "./portfolio-motion.css";

const destinations = [
  ["/", "Experience"],
  ["/projects", "Projects & Skills"],
];

export default function NavBar() {
  const bg = useColorModeValue("white", "gray.800");
  const rule = useColorModeValue("gray.200", "gray.600");
  const text = useColorModeValue("blue.800", "blue.100");

  return (
    <Box as="nav" aria-label="Main navigation" position="sticky" top={0} zIndex="sticky"
      bg={bg} borderBottomWidth="1px" borderColor={rule}>
      <Flex maxW="container.xl" mx="auto" px={{ base: 4, md: 8 }}
        align="center" justify={{ base: "space-between", md: "flex-start" }} gap={6}>
        {destinations.map(([path, label]) => (
          <Link as={NavLink} key={path} to={path} end className="portfolio-tap"
            color={text} display="inline-flex" alignItems="center" minH="48px"
            px={1} fontSize="sm" textDecoration="underline" textUnderlineOffset="4px"
            _activeLink={{ fontWeight: "bold", textDecorationThickness: "2px" }}
            _focusVisible={{ outline: "2px solid currentColor", outlineOffset: "1px" }}>
            {label}
          </Link>
        ))}
      </Flex>
    </Box>
  );
}
