import { Box, Heading, Stack, Text } from "@chakra-ui/react";

const workHistory = [
  {
    employer: "City of Houston Public Works · Houston, TX",
    title: "Senior Plan Analyst",
    dates: "Dec 2025–Present",
    duties: <>
      Review water and sanitary sewer utility plans for Taps &amp; Meters.
      Check capacity reservation letters and points of connection against
      utility drawings, recorded plats, applicable easements, and approved
      plan-and-profile sheets as required. Apply Houston’s Infrastructure
      Design Manual and clarify review comments for applicants.
    </>,
  },
  {
    employer: "VLK Architects · Houston, TX",
    title: "Software Dev — BIM Automation & Plugins",
    dates: "Jul 2024 – Mar 2025",
    duties: <>
      Built Revit plugins and internal tooling in <strong>C#/.NET</strong>,{" "}
      <strong>Dynamo</strong>, and <strong>Python</strong> to automate
      renumbering, sheet data, and room/door workflows across BIM models;
      designed plugin UI panels and interaction flows for internal users;
      authored multi-level documentation and delivered training; integrated
      Qualtrics/ACC/Azure for process automation and explored Microsoft
      Fabric paths for future data workflows.
    </>,
  },
  {
    employer: "Freelance · Houston, TX",
    title: "Full-Stack Web Developer",
    dates: "Jul 2023 – Apr 2024",
    duties: <>
      Delivered Single-Page Applications (SPAs) with the{" "}
      <strong>MERN stack</strong>, <strong>Redux</strong>, and{" "}
      <strong>JWT</strong> auth; designed responsive, component-driven UIs
      in React/Chakra/Tailwind with attention to UX and accessibility;
      implemented REST APIs and Cloudinary uploads; deployed on
      Vercel/Render; validated user flows with Jest/RTL/Cypress; added
      real-time chat via WebSocket/Socket.io and verified behavior across
      modern browsers.
    </>,
  },
  {
    employer: "Delca Design Group",
    title: "Project Manager (Architecture)",
    dates: "2024",
    duties: <>
      Coordinated record drawings for existing complex; revisions for café
      kitchen layouts; planning for food production areas; maintained
      stakeholder alignment, RFIs, and documentation control across design
      iterations.
    </>,
  },
  {
    employer: "Houston-area ISDs",
    title: "Educator (STEM, English & Writing)",
    dates: "2016 – 2023",
    duties: <>
      Project-based instruction; integrated Google/Microsoft tooling; created
      outcomes-driven curricula emphasizing communication, problem-solving,
      technical writing, and clear documentation for students and faculty.
    </>,
  },
  {
    employer: "Curry Boudreaux Architects",
    title: "Architectural Designer",
    dates: "2010 – 2013",
    duties: <>
      Produced medical/nonprofit CD sets using Revit/AutoCAD; created
      presentations and marketing assets with Adobe Suite.
    </>,
  },
  {
    employer: "Gary Design Architects",
    title: "Architectural Designer",
    dates: "2009",
    duties: <>
      Residential elevations; brand collateral (logo/stationery); assisted
      renovation documentation.
    </>,
  },
  {
    employer: "Kendall Heaton Architects",
    title: "Intern Architect",
    dates: "2008",
    duties: <>
      Contributed to high-rise documentation (fire egress/interiors) using
      Cadvance CAD.
    </>,
  },
];

export default function WorkHistory() {
  return (
    <>
      <Box display={{ base: "none", md: "block" }} role="region" aria-label="Work experience table"
        tabIndex={0} overflowX="auto">
        <table style={{ minWidth: "34rem" }}>
          <thead>
            <tr>
              <th scope="col">Employer</th>
              <th scope="col">Title</th>
              <th scope="col">Duty / Highlights</th>
              <th scope="col">Dates</th>
            </tr>
          </thead>
          <tbody>
            {workHistory.map(({ employer, title, duties, dates }) => (
              <tr key={employer}>
                <td>{employer}</td>
                <td>{title}</td>
                <td>{duties}</td>
                <td>{dates}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </Box>
      <Stack as="ul" role="list" aria-label="Work experience by role"
        display={{ base: "flex", md: "none" }} listStyleType="none" sx={{ "&": { ml: 0, pl: 0 } }}
        spacing={3}>
        {workHistory.map(({ employer, title, duties, dates }) => (
          <Box as="li" key={employer} borderWidth="1px" rounded="md" p={3}
            sx={{ "&": { pl: 3 }, "&::marker": { content: "none" } }}>
            <Heading as="h3" fontSize="md" sx={{ "&": { my: 0 } }}>{title}</Heading>
            <Text fontWeight="semibold" fontSize="sm" sx={{ "&": { my: 1 } }}>{employer}</Text>
            <Text fontSize="sm" sx={{ "&": { my: 1 } }}>{dates}</Text>
            <Text fontSize="sm" sx={{ "&": { mt: 2, mb: 0 } }}>{duties}</Text>
          </Box>
        ))}
      </Stack>
    </>
  );
}
