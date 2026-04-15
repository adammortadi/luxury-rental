import fs from "node:fs";
import path from "node:path";
import { defineConfig } from "vite";

function copyStaticFolders() {
  return {
    name: "copy-static-folders",
    closeBundle() {
      const projectRoot = process.cwd();
      const distRoot = path.join(projectRoot, "dist");
      const folders = ["cars", "frames"];

      for (const folder of folders) {
        const source = path.join(projectRoot, folder);
        const target = path.join(distRoot, folder);

        if (fs.existsSync(source)) {
          fs.cpSync(source, target, { recursive: true });
        }
      }
    },
  };
}

export default defineConfig({
  plugins: [copyStaticFolders()],
});
