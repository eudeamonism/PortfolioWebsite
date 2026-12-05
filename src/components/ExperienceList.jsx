import { Box, Heading, Stack, Text, useColorModeValue } from "@chakra-ui/react";

export function ExperienceTable({ label, columns, rows }) {
  const rule = useColorModeValue("gray.200", "gray.600");
  return (
    <Box display={{ base: "none", md: "block" }} role="region" aria-label={label} overflowX="auto"
      sx={{
        "& table": { width: "100%", borderCollapse: "collapse", textAlign: "left", fontSize: "sm" },
        "& th, & td": { px: 3, py: 3, verticalAlign: "top", borderBottomWidth: "1px", borderColor: rule },
        "& th:first-of-type, & td:first-of-type": { pl: 0 },
        "& th:last-of-type, & td:last-of-type": { pr: 0 },
      }}>
      <table>
        <thead><tr>{columns.map(column => <th key={column} scope="col">{column}</th>)}</tr></thead>
        <tbody>
          {rows.map(({ key, cells }) => (
            <tr key={key}>{cells.map((cell, index) => <td key={columns[index]}>{cell}</td>)}</tr>
          ))}
        </tbody>
      </table>
    </Box>
  );
}

export function ExperienceList({ label, rows }) {
  const rule = useColorModeValue("gray.200", "gray.600");
  const ink = useColorModeValue("blue.800", "blue.100");
  const muted = useColorModeValue("gray.600", "gray.300");
  return (
    <Stack as="ul" role="list" aria-label={label} display={{ base: "flex", md: "none" }}
      m={0} p={0} listStyleType="none" spacing={0}>
      {rows.map(({ key, title, byline, meta, body, extra }) => (
        <Stack as="li" key={key} spacing={1} py={4} borderTopWidth="1px" borderColor={rule}>
          <Heading as="h3" size="sm" color={ink}>{title}</Heading>
          {byline && <Text fontWeight="semibold" fontSize="sm">{byline}</Text>}
          {meta && <Text color={muted} fontSize="sm">{meta}</Text>}
          {body && <Text pt={1} fontSize="sm">{body}</Text>}
          {extra}
        </Stack>
      ))}
    </Stack>
  );
}
