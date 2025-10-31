import { Box, Tab, Tabs, Typography } from "@mui/material";
import React, { useState } from "react";
import { QuestionsList } from "./questions";
import { CheckMatchOptionsFrom } from "./check-match-options-form";
import { CheckMatchBannerFrom } from "./check-match-Banner-form";

function a11yProps(index: number) {
  return {
    id: `check-match-menu-tab-${index}`,
    "aria-controls": `check-match-menu-tabpanel-${index}`,
  };
}

type MenuTab = {
  label: string;
  key: "questions" | "options";
  index: number;
};

interface TabPanelProps {
  children?: React.ReactNode;
  index: number;
  value: number;
}

function TabPanel(props: TabPanelProps) {
  const { children, value, index, ...other } = props;

  return (
    <Box
      role="tabpanel"
      hidden={value !== index}
      id={`simple-tabpanel-${index}`}
      aria-labelledby={`simple-tab-${index}`}
      {...other}
      m={2}
    >
      {value === index && children}
    </Box>
  );
}
const TabsMenu = () => {
  const [currentTab, setCurrentTab] = useState<number>(0);

  const handleChange = (event: React.SyntheticEvent, newValue: number) => {
    setCurrentTab(newValue);
  };
  return (
    <Box>
      <Box sx={{ borderBottom: 1, borderColor: "divider" }}>
        <Tabs
          value={currentTab}
          onChange={handleChange}
          aria-label="basic tabs example"
          textColor="secondary"
        >
          <Tab label="Questions" {...a11yProps(0)} />
          <Tab label="Options" {...a11yProps(1)} />
          <Tab label="Banner" {...a11yProps(2)} />
        </Tabs>
      </Box>
      <TabPanel value={currentTab} index={0}>
        <QuestionsList />
      </TabPanel>
      <TabPanel value={currentTab} index={1}>
        <CheckMatchOptionsFrom />
      </TabPanel>
      <TabPanel value={currentTab} index={2}>
        <CheckMatchBannerFrom />
      </TabPanel>
    </Box>
  );
};

export { TabsMenu };
