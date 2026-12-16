// Kept outside plugins/ so it loads only through opencode.jsonc, which supplies its options.
export default {
  id: "local.env",
  async setup(ctx: {
    options: { vars?: Record<string, string>; unset?: string[] }
    shell: {
      hook(
        name: "create.before",
        callback: (event: { env: Record<string, string | undefined> }) => void,
      ): Promise<unknown>
    }
  }) {
    const vars = ctx.options.vars ?? {}
    const unset = ctx.options.unset ?? []
    await ctx.shell.hook("create.before", (event) => {
      Object.assign(event.env, vars)
      for (const name of unset) event.env[name] = undefined
    })
  },
}
