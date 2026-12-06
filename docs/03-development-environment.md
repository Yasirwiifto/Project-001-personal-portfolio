
# Stage 03 — Development Environment

## 1. Project Information

- Project: Project 001 — Personal Cloud & IT Portfolio
- Author: Yasir Mohamed
- Methodology: Agile
- Stage: 03 — Development Environment
- Last updated: 6 December 2026
- Status: Technical setup completed; documentation review pending

---

## 2. Objective

The objective of this stage is to establish a reliable, maintainable and security-conscious local development environment for building, testing and deploying the personal portfolio website.

The environment must support:

- Modern frontend development.
- Local application testing.
- Dependency and package management.
- Git version control.
- GitHub repository management.
- Future AWS cloud deployment.
- Technical documentation.
- Secure development practices.

---

## 3. Development Environment Architecture

The development workflow follows this structure:

Local Development Environment
    |
    |-- macOS
    |-- Homebrew
    |-- Node.js and npm
    |-- Visual Studio Code
    |-- Git
    |
    v
GitHub Repository
    |
    v
AWS Amplify Hosting (Planned)
    |
    v
Public Portfolio Website (Planned)

The website will be developed locally, maintained through GitHub and deployed using AWS cloud services.

---

## 4. Verified Development Tools

| Component | Version / Configuration | Status |
|---|---|---|
| Hardware architecture | ARM64 / Apple Silicon | Verified |
| Operating system | macOS 27.2.1 | Verified |
| macOS build | 26B131 | Verified |
| Shell | Zsh | Operational |
| Homebrew | 7.0.19 | Previously verified |
| Node.js | 24.23.0 | Verified |
| npm | 11.21.3 | Verified |
| npx | 11.21.3 | Previously verified |
| Git | 2.54.0 | Verified |
| GitHub CLI | 2.106.1 | Verified |
| Visual Studio Code | 1.149.0 | Verified |
| GitHub authentication | HTTPS | Verified |
| Available storage | 66 GiB | Verified |

Versions represent the development environment recorded during this stage and may change through future maintenance.

---

## 5. Technology Stack

The following technologies are planned for implementation during the frontend development stage.

| Technology | Purpose |
|---|---|
| React | Component-based user interface |
| TypeScript | Type-safe application development |
| Vite | Frontend development and build tooling |
| Tailwind CSS | Responsive styling |
| i18next | Multilingual functionality |
| Lucide | Interface icons |
| Git | Source code version control |
| GitHub | Remote repository management |
| AWS Amplify Hosting | Cloud hosting and deployment |

Frontend dependencies have not yet been installed or tested.

---

## 6. Homebrew Configuration

Homebrew was maintained and updated to provide a reliable package management environment.

Activities included:

- Updating Homebrew.
- Removing an obsolete Homebrew tap.
- Reviewing outdated packages.
- Cleaning unnecessary cached files.
- Investigating dependency warnings.
- Remediating identified certificate issues.
- Running post-maintenance diagnostic checks.
- Verifying compatibility following the macOS upgrade.

Final diagnostic command:

```bash
brew doctor
```

Result:

```text
Your system is ready to brew.
```

No configuration warnings were reported by the final diagnostic check.

---

## 7. Node.js and npm Configuration

Node.js 24 was installed through Homebrew to establish a modern JavaScript development environment.

Activities included:

- Identifying the previous Node.js installation.
- Installing Node.js 24.
- Configuring the shell PATH.
- Backing up existing shell configuration files.
- Creating and validating a legacy Node.js backup.
- Removing selected obsolete Node.js components.
- Testing npm registry connectivity.
- Testing package installation and execution.
- Verifying Node.js and npm following the macOS upgrade.

Verification commands:

```bash
node --version
npm --version
```

Results:

```text
v24.23.0
11.21.3
```

The environment is ready for frontend dependency installation.

---

## 8. Git and GitHub Configuration

Git provides source code version control, while GitHub provides remote repository hosting.

Configuration completed:

- Verified Git installation.
- Created a dedicated local development workspace.
- Cloned the existing Project 001 repository.
- Verified the remote repository configuration.
- Configured the Git author name.
- Configured a privacy-protecting GitHub email address.
- Installed GitHub CLI.
- Configured HTTPS authentication.
- Verified GitHub authentication.
- Successfully completed a Git push dry run.

Repository:

https://github.com/Yasirwiifto/Project-001-personal-portfolio

Primary branch:

```text
main
```

Verification commands:

```bash
git --version
git status
git remote -v
gh --version
gh auth status
```

Authentication credentials and personal email addresses are intentionally excluded from this documentation.

---

## 9. Visual Studio Code Configuration

Visual Studio Code was selected as the primary development editor.

Activities included:

- Identifying existing VS Code installations.
- Comparing installed versions.
- Verifying the application signature.
- Checking the application through macOS security assessment.
- Moving the selected installation into the Applications directory.
- Investigating a command-line launcher failure.
- Repairing an outdated symbolic link.
- Verifying ARM64 architecture.
- Successfully launching the project with extensions disabled.

Final version verification:

```bash
code --version
```

Result:

```text
1.149.0
arm64
```

Current project launch command:

```bash
code --disable-extensions .
```

Extensions remain disabled as a security precaution.

---

## 10. Troubleshooting and Incident Management

### 10.1 — Homebrew Maintenance

Problem:

Outdated configuration, obsolete package references and diagnostic warnings.

Actions:

- Updated Homebrew.
- Removed obsolete configuration.
- Cleaned unnecessary cached files.
- Investigated dependency and certificate warnings.

Outcome:

Final Homebrew diagnostics reported no warnings.

Status: Resolved within diagnostic scope.

### 10.2 — Legacy Node.js Installation

Problem:

An older standalone Node.js installation existed alongside the intended Homebrew-managed environment.

Actions:

- Identified existing installation paths.
- Created a backup.
- Verified backup integrity.
- Removed selected legacy components.
- Configured the preferred Node.js installation.

Outcome:

Node.js 24 and npm were successfully verified.

Status: Resolved.

### 10.3 — GitHub Authentication Failure

Problem:

Git push authentication initially failed.

Actions:

- Installed GitHub CLI.
- Configured browser-based authentication.
- Selected HTTPS for Git operations.
- Verified the authenticated account.
- Repeated the Git push dry run.

Outcome:

The dry run completed successfully.

Status: Resolved.

### 10.4 — VS Code Command-Line Failure

Problem:

The shell returned:

```text
zsh: command not found: code
```

Root cause:

The existing symbolic link referenced an outdated macOS App Translocation location rather than the application installed in the Applications directory.

Actions:

- Inspected the existing symbolic link.
- Verified the correct executable.
- Replaced the outdated symbolic link.
- Verified the VS Code version.
- Tested the project launch command.

Outcome:

The VS Code command-line launcher became operational.

Status: Resolved.

### 10.5 — Codex Security Incident

Problem:

macOS blocked a Codex executable and displayed a malware warning.

Actions:

- Stopped using the affected extensions.
- Inspected relevant macOS security logs.
- Examined executable signature information.
- Isolated the remaining associated extensions.
- Upgraded macOS.
- Verified extension containment after the upgrade.
- Continued using VS Code with extensions disabled.

Outcome:

The identified extensions are no longer present in the active VS Code extensions directory.

The original detection has not been conclusively explained. Signature verification alone does not establish that an executable is safe.

Status: Contained — investigation unresolved.

### 10.6 — Insufficient Storage

Problem:

The macOS upgrade initially failed its available storage requirement.

Actions:

- Reviewed storage utilisation.
- Recovered available storage.
- Completed the operating system upgrade.
- Verified available storage following installation.

Outcome:

Terminal reported 66 GiB of available storage after the upgrade.

The precise cause of all recovered storage has not been established.

Status: Resolved for current development requirements.

---

## 11. Security and Maintenance Practices

The following practices were applied during environment preparation:

- Verify software signatures where appropriate.
- Maintain operating system security updates.
- Avoid bypassing macOS malware protection.
- Protect authentication credentials.
- Use privacy-protecting Git author information.
- Back up important configuration files before modification.
- Inspect command targets before performing destructive operations.
- Verify the outcome of configuration changes.
- Avoid unnecessary software installations.
- Record unresolved security issues accurately.

The isolated extensions must not be restored or executed until their safety has been adequately established.

---

## 12. Technical Skills Developed

This stage provided practical experience in:

- macOS administration.
- Terminal and Zsh commands.
- Package management.
- Environment variable configuration.
- PATH troubleshooting.
- Symbolic link management.
- Software signature verification.
- Storage management.
- Backup and recovery procedures.
- Git version control.
- GitHub authentication.
- Security incident containment.
- Technical troubleshooting.
- Change verification.
- Technical documentation.

---

## 13. Final Verification Checklist

- [x] Operating system version verified.
- [x] Available storage verified.
- [x] Available macOS updates checked.
- [x] Homebrew diagnostic check completed.
- [x] Node.js verified.
- [x] npm verified.
- [x] Git verified.
- [x] GitHub CLI verified.
- [x] GitHub authentication verified.
- [x] Local repository cloned.
- [x] Git remote configuration verified.
- [x] VS Code application verified.
- [x] VS Code command-line launcher repaired.
- [x] VS Code launch command tested.
- [x] Identified Codex extensions isolated.
- [x] Initial repository working tree verified.
- [ ] Stage 03 documentation reviewed.
- [ ] Documentation committed to Git.
- [ ] Documentation pushed to GitHub.
- [ ] Published documentation verified.

---

## 14. Known Limitations and Outstanding Issues

- The original Codex malware detection remains unresolved.
- Extension containment does not establish that the entire system is free from malware.
- VS Code extensions remain temporarily disabled.
- GitHub authentication permissions may require a future least-privilege review.
- Frontend dependencies have not yet been installed.
- AWS hosting infrastructure has not yet been configured.
- Individual tool version checks do not establish complete application compatibility.
- Stage 03 documentation must be reviewed and published before formal closure.

---

## 15. Stage 03 Acceptance Criteria

Stage 03 can be formally closed when:

1. Essential development tools are operational.
2. GitHub repository access is verified.
3. The local project can be opened in VS Code.
4. Known technical and security limitations are documented.
5. Development environment documentation is reviewed.
6. Documentation is committed and pushed to GitHub.

The unresolved Codex incident must remain recorded separately and must not be marked as resolved without sufficient evidence.

---

## 16. Next Stage

### Stage 04 — Frontend Development

Planned activities:

- Initialise the React and TypeScript application.
- Configure Vite.
- Install required frontend dependencies.
- Configure Tailwind CSS.
- Establish the application directory structure.
- Implement the approved visual design.
- Build reusable interface components.
- Configure responsive layouts.
- Implement navigation.
- Test the local development server.

Existing project documentation must be preserved during application initialisation.

---

## 17. Stage Summary

The local development environment has been prepared and verified for the next phase of Project 001.

The stage demonstrates practical experience in system administration, development tooling, troubleshooting, version control and security-conscious technical operations.

Formal completion remains subject to documentation review and publication.

---

**Previous stage:** [Stage 02 — Foundation and Design](02-foundation-and-design.md)

**Next stage:** Stage 04 — Frontend Development
