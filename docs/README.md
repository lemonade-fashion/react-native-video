# react-native-video-docs

This is the documentation for the [react-native-video](github.com/TheWidlarzGroup/react-native-video).
The docs use Next.js 16 and Nextra 4. The existing Markdown routes are served from
`content/` through the App Router catch-all route in `app/`.
Framework for static site generation is [Nextra](https://nextra.site/docs)

The install script applies a version checked fix for Nextra 4.6.1's
[`Layout` validation bug](https://github.com/shuding/nextra/issues/5008). Keep
the fix until a newer Nextra release passes the docs build.

```bash
npm ci
```

To run:

```bash
npm run dev
```
