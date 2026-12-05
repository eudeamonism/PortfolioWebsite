import { useEffect, useRef } from "react";
import {
  Box,
  Flex,
  IconButton,
  Link,
  useDisclosure,
  useColorModeValue,
  useMediaQuery,
} from "@chakra-ui/react";
import { HamburgerIcon } from "@chakra-ui/icons";
import { NavLink, useLocation } from "react-router-dom";
import { ColorModeSwitcher } from "../components/ColorModeSwitcher";
import "./portfolio-motion.css";

const links = [
  { to: "/", label: "About Me", desktopLabel: "Evan Vargas" },
  { to: "/about", label: "Experience" },
  { to: "/skills", label: "Skills" },
  { to: "/projects", label: "Projects" },
  { to: "/contact", label: "Contact" },
];

const NavBar = () => {
  const [isDesktop] = useMediaQuery("(min-width: 500px)");
  const { isOpen, onToggle, onClose } = useDisclosure();
  const { pathname } = useLocation();
  const mobileNav = useRef(null);
  const menuButton = useRef(null);
  const ink = useColorModeValue("blue.800", "blue.100");
  const hover = useColorModeValue("blue.50", "whiteAlpha.200");
  const active = useColorModeValue("blue.100", "whiteAlpha.200");
  const outline = useColorModeValue("blue.600", "blue.200");
  const panelBg = useColorModeValue("white", "gray.800");
  const panelBorder = useColorModeValue("blue.100", "whiteAlpha.300");

  useEffect(onClose, [pathname, isDesktop, onClose]);

  useEffect(() => {
    if (!isOpen) return undefined;
    const dismissOnOutsidePress = (event) => {
      if (!mobileNav.current?.contains(event.target)) onClose();
    };
    const dismissOnEscape = (event) => {
      if (event.key === "Escape") {
        event.preventDefault();
        onClose();
        menuButton.current?.focus();
      }
    };
    document.addEventListener("pointerdown", dismissOnOutsidePress);
    document.addEventListener("keydown", dismissOnEscape);
    return () => {
      document.removeEventListener("pointerdown", dismissOnOutsidePress);
      document.removeEventListener("keydown", dismissOnEscape);
    };
  }, [isOpen, onClose]);

  return (
    <Box as="nav" aria-label="Main navigation">
      {isDesktop ? (
        <Flex align="center" justify="space-evenly" gap={1} px={3} py={2} color={ink}>
          <ColorModeSwitcher />
          {links.map(({ to, label, desktopLabel }) => (
            <Link
              key={to}
              as={NavLink}
              end={to === "/"}
              to={to}
              className="portfolio-lift"
              display="inline-flex"
              alignItems="center"
              minH="40px"
              px={{ base: 2, md: 3 }}
              rounded="md"
              fontWeight={desktopLabel ? "bold" : "medium"}
              _hover={{ bg: hover, textDecoration: "none" }}
              _focusVisible={{ outline: "2px solid", outlineColor: outline, outlineOffset: "2px" }}
              _activeLink={{ bg: active, fontWeight: "semibold" }}
            >
              {desktopLabel || label}
            </Link>
          ))}
        </Flex>
      ) : (
        <Box ref={mobileNav} pos="relative" px={3} pt={2}>
          <IconButton
            ref={menuButton}
            type="button"
            aria-label="Navigation menu"
            aria-expanded={isOpen}
            aria-controls="mobile-portfolio-links"
            icon={<HamburgerIcon boxSize={5} />}
            className="portfolio-press portfolio-tap"
            variant="ghost"
            color={ink}
            minW="48px"
            minH="48px"
            bg={isOpen ? active : undefined}
            onClick={onToggle}
            _focusVisible={{ outline: "2px solid", outlineColor: outline, outlineOffset: "2px" }}
          />
          <Box
            as="ul"
            id="mobile-portfolio-links"
            hidden={!isOpen}
            className="portfolio-mobile-panel"
            position="absolute"
            top="100%"
            left={3}
            zIndex="dropdown"
            listStyleType="none"
            m={0}
            mt={1}
            p={1}
            minW="13rem"
            maxW="calc(100vw - 24px)"
            rounded="lg"
            shadow="md"
            borderWidth="1px"
            borderColor={panelBorder}
            bg={panelBg}
            color={ink}
          >
            {links.map(({ to, label }) => (
              <Box as="li" key={to}>
                <Link
                  as={NavLink}
                  end={to === "/"}
                  to={to}
                  className="portfolio-tap"
                  display="flex"
                  alignItems="center"
                  minH="48px"
                  px={3}
                  rounded="md"
                  onClick={(event) => {
                    onClose();
                    if (event.detail === 0) menuButton.current?.focus();
                  }}
                  _hover={{ bg: hover, textDecoration: "none" }}
                  _focusVisible={{ outline: "2px solid", outlineColor: outline, outlineOffset: "-2px" }}
                  _activeLink={{ fontWeight: "semibold", bg: active }}
                >
                  {label}
                </Link>
              </Box>
            ))}
          </Box>
        </Box>
      )}
    </Box>
  );
};

export default NavBar;
