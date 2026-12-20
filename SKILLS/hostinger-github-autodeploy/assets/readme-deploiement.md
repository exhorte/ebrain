## Deployment & Operations

- **Target environment**: hosted on **Hostinger** as a Node.js (`{{22.x}}`) {{Next.js}} application behind `https://{{domaine}}`, built from this repository (`{{proprietaire}}/{{depot}}`, branch `{{branche}}`) with `{{npm run build}}` and the `{{.next}}` output directory.
- **Release procedure**: deployment is automatic. Every push to `{{branche}}` makes Hostinger clone the repository, run the install and build commands, then publish the result (about {{3}} minutes). To release:
  1. Run `npm run lint` and `npm run build` locally.
  2. Push to `{{branche}}`, then follow the build under hPanel → Websites → {{domaine}} → Deployments (logs are in the deployment details).
  3. If a build fails, fix the cause and push again. Previous failed zip uploads left the site on its last successful deployment; this has not been observed with Git yet.
- **Operations notes**: the Hostinger CDN caches pages for a long time (`s-maxage=31536000`). After a release, check the live site and use "Vider le cache" in the site dashboard if an old page is still served. Do not disable "Déploiement automatique".
