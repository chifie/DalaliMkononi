# Releasing DalaliMkononi

1. **Build Verification**: Ensure the project builds correctly by running your primary build script (e.g., `npm run build`).
2. **Changelog Update**: Add a new entry to CHANGELOG.md summarizing the changes since the last version. Ensure the date follows the `YYYY-MM-DD` format.
3. **Execute Release**: Run the release command with the necessary environment variables for your production environment:

   ```bash
   env VERSION="v1.x.x" APP_ENV="production" GOOGLE_APPLICATION_CREDENTIALS="path/to/key.json" ./scripts/release/release.sh
   ```

4. **Reset Manifests**: The release script may modify `package.json`. **Do not commit these changes**; they are intended for the build artifact only. Reset the file after the package is published.
5. **GitHub Release**: Go to the GitHub repository and draft a new release using the tag created. Copy the relevant section from the CHANGELOG.md into the release description.
6. **Announce**: Use the generated GitHub release link to announce the update to the team.

_This role follows the date-fns release standard._
