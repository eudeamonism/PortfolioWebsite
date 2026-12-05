import { Box, Link, Stack, useColorModeValue } from "@chakra-ui/react";
import { ExperienceList, ExperienceTable } from "./ExperienceList";

function PlanReviewReferences() {
  const ink = useColorModeValue("blue.800", "blue.100");

  return (
    <Box as="details" mt={2} fontSize="sm">
      <Box as="summary" cursor="pointer" py={2} minH="44px" color={ink} fontWeight="semibold">
        Standards and documents
      </Box>
      <Stack spacing={2} pb={2}>
        <Link href="https://www.houstonpermittingcenter.org/media/6371/download?inline=" isExternal color={ink} textDecoration="underline">
          2026 Infrastructure Design Manual (PDF)
        </Link>
        <Link href="https://www.houstonpermittingcenter.org/sites/g/files/nwywnm431/files/2025-09/Understanding%20The%20Plan%20Review%20Process_BuildExpo%202025.pdf#page=16" isExternal color={ink} textDecoration="underline">
          Houston plan review guide (PDF)
        </Link>
      </Stack>
    </Box>
  );
}

const workHistory = [
  {
    employer: "City of Houston Public Works · Houston, TX",
    title: "Senior Plan Analyst",
    dates: "Dec 2025–Present",
    extra: <PlanReviewReferences />,
    duties: <>
      Review water and sanitary sewer utility plans for Taps &amp; Meters.
      Check capacity reservation letters and points of connection against
      utility drawings, recorded plats, applicable easements, and approved
      plan-and-profile sheets as required. Apply Houston’s Infrastructure
      Design Manual, write review comments, and help applicants and their design teams
      understand what to address before resubmittal.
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

const rows = workHistory.map(({ employer, title, duties, dates, extra }) => ({
  key: employer, title, byline: employer, meta: dates, body: duties, extra,
  cells: [employer, title, <>{duties}{extra}</>, dates],
}));

export default function WorkHistory() {
  return (
    <>
      <ExperienceTable label="Work experience table" columns={["Employer", "Title", "Duty / Highlights", "Dates"]} rows={rows} />
      <ExperienceList label="Work experience by role" rows={rows} />
    </>
  );
}
