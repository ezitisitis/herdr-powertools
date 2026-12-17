// Which service a repository is on: hub.js reads GitHub and gitlab.js GitLab, with the same
// functions for its marks and links. `forge` is the repository's own mark: "gitlab", or none for GitHub.
import * as hub from "./hub.js";
import * as gitlab from "./gitlab.js";

export const forgeOf = (forge) => (forge === "gitlab" ? gitlab : hub);
// GitLab is asked first, and takes only a repository whose main remote is there: `gh` would
// take one with any remote on GitHub, also when that is just a mirror.
export const repoAt = async (cwd, on) => (await gitlab.repo(cwd, on)) ?? hub.repo(cwd, on);
