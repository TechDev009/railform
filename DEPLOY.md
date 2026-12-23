# Deploy Railform with GitHub Pages

The [Railform website](https://techdev009.github.io/railform/) is built from the [public repository](https://github.com/TechDev009/railform). Pushes to main trigger the [Pages workflow](https://github.com/TechDev009/railform/actions/workflows/pages.yml).

## One-time setup for a new repository

1. Create a new **public** GitHub repository. Free GitHub accounts can publish Pages from public repositories.
2. From this directory, initialize Git and add the files. The supplied .gitignore skips the local dependency folder, generated archive, obsolete sleeper model, and two complete-train GLBs. GitHub blocks individual ordinary Git files above 100 MiB. Git LFS is unsupported by GitHub Pages.
3. Commit and push the branch named main.
4. In the repository, open Settings > Pages and set Source to GitHub Actions.
5. Open Actions. The workflow builds the standalone viewers, assembles the site and publishes it.

The site appears at https://OWNER.github.io/REPOSITORY/. For the special repository named OWNER.github.io, it appears at https://OWNER.github.io/. GitHub assigns this address. The built-in URL does not require a domain purchase. The published website is public, which matches the public repository. To use your own domain, add it in Settings > Pages and set DNS with the domain provider.

The workflow lives at .github/workflows/pages.yml. Run node scripts/prepare-site.mjs locally to assemble and size-check the same site/ directory before a push. The current output is about 458 MiB, including the interactive 3D pages, all four individual sleeper model downloads, the driving trailer, two chair-car models, the design brief, DXF sections, images and documentation. It remains below GitHub Pages' 1 GiB published-site cap, though the 100 GiB monthly bandwidth allowance is soft. Monitor the downloaded GLB traffic if the site gets popular.

## Download availability

The source workspace and downloadable project archive retain the full-train models. Git cannot accept individual 118 MiB and 140 MiB full-train GLBs as ordinary tracked files. The web version omits those two full-train downloads. The interactive comparison and walk-through pages still work, and all class-sized GLB downloads are included. Add the full-train models to a GitHub Release later if you want to publish those downloads.

## Alternatives

Cloudflare Pages provisions a free PROJECT.pages.dev address, but each uploaded static asset must be 25 MiB or smaller. Several sleeper GLBs exceed that limit, so Cloudflare would need the large downloads hosted separately, such as in R2. Vercel assigns a free PROJECT.vercel.app address, but the Hobby CLI upload total is 100 MB, below this site's current size. GitHub Pages is the ready fit for this version.

References: [GitHub Pages usage limits](https://docs.github.com/en/pages/getting-started-with-github-pages/github-pages-limits), [GitHub Pages custom domains](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site), [Git large file limits](https://docs.github.com/en/repositories/working-with-files/managing-large-files/about-large-files-on-github), [Cloudflare Pages limits](https://developers.cloudflare.com/pages/platform/limits/), [Vercel limits](https://vercel.com/docs/limits).
