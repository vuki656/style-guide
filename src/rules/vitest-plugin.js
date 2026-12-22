import plugin from "@vitest/eslint-plugin"

const preferCalledWith = plugin.rules["prefer-called-with"]

const preferCalledWithWithoutFix = {
    ...preferCalledWith,
    create: (context) => {
        const reportWithoutFix = Object.create(context, {
            report: {
                value: (descriptor) => {
                    context.report({ ...descriptor, fix: null })
                },
            },
        })

        return preferCalledWith.create(reportWithoutFix)
    },
    meta: { ...preferCalledWith.meta, fixable: undefined },
}

export const vitestPlugin = {
    ...plugin,
    rules: { ...plugin.rules, "prefer-called-with": preferCalledWithWithoutFix },
}
