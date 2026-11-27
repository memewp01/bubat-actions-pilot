import { Config } from "@remotion/cli/config";
// Local patch (2026-11-25, sandbox): "angle" fails to create a WebGL context here,
// "swiftshader" maps to the removed --use-gl=swiftshader flag. "swangle" is
// --use-gl=angle --use-angle=swiftshader, the modern software-GL path.
// Original in remotion.config.ts.orig
Config.setChromiumOpenGlRenderer("swangle");
Config.setConcurrency(1);
// Local patch: software-GL renders are slow here, default 30s timeout is too short
Config.setDelayRenderTimeoutInMilliseconds(180000);
