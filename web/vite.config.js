import {defineConfig} from "vitest/config"

export default defineConfig({
    test: {
        environment: "jsdom",
        include: ["test/**/*.test.js"],
        setupFiles: ["test/helpers/setup-db.js"],
        coverage: {
            provider: "v8",
            reporter: ["text", "html"],
            include: ["src/**", "helpers/**"]
        }
    }
})