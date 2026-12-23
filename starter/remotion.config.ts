// Only applies to the CLI (studio / render); the Node APIs in scripts/ take options directly.
import { existsSync } from "node:fs";
import { Config } from "@remotion/cli/config";

Config.setRspack(true);
Config.setVideoImageFormat("jpeg");
Config.setOverwriteOutput(true);

// The claude.ai cloud container cannot download Remotion's own browser, so use
// the one it ships. Other computers don't have this file: Remotion downloads its own.
const cloudBrowser = "/opt/pw-browsers/chromium_headless_shell";
if (existsSync(cloudBrowser)) Config.setBrowserExecutable(cloudBrowser);
