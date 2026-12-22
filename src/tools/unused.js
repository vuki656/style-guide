/**
 * Knip config for a project
 *
 * @param {import("../types.js").StyleGuideConfig} config - The project's config
 * @returns {import("knip").KnipConfig} Knip config
 */
export function createUnusedConfig({ unused = {} }) {
    const { ignoreDependencies = [], ignoreFiles = [], ...rest } = unused

    return {
        ...rest,
        ignoreDependencies: ["@dvukovic/style-guide", ...ignoreDependencies],
        ignoreFiles: ["style-guide.config.ts", ...ignoreFiles],
    }
}
