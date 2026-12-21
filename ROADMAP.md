# Rittick SDK — Master roadmap

Source: approved build-order reference `rittick_story_ids_195_build_order(2).pdf`, 21 November 2026. The 195 original IDs, task descriptions and stage order below are transcribed without scope changes.

## Governance

- `PROGRESS.md` is the live lifecycle tracker; `DEVELOPMENT_PROGRESS.md` records evidence and recovery checkpoints.
- Accepted ADR-001 through ADR-011 govern implementation. Read relevant ADRs and check actual prerequisites before work.
- The source build-order reference lists tasks, not exhaustive per-story dependency graphs or acceptance criteria. Do not invent previously approved criteria. Derive proposed story-specific checks from the task, applicable ADRs and existing contracts; seek approval for ambiguous scope or changes to approved criteria.
- Stage order is the default build order, not proof that every preceding story is a hard dependency. Follow ADR-011 for independent work and blockers.
- Subtasks do not change the 195-story denominator. Roadmap revisions require explicit approval.
- Use the original bare story ID, e.g. `UI-005`. Each story has one PR containing implementation, tests and documentation, under the approved ADR-011 amendment.

## Stage totals

| Stage                                  | Stories |
| -------------------------------------- | ------: |
| Stage 1 — UI foundation and essentials |      56 |
| Stage 2 — Authentication core          |      25 |
| Stage 3 — Authentication backend       |      39 |
| Stage 4 — Authentication frontend      |      19 |
| Stage 5 — Advanced UI expansion        |      56 |
| Total                                  |     195 |

## Stage 1 — UI foundation and essentials

| Story ID | Task                                                                           |
| -------- | ------------------------------------------------------------------------------ |
| UI-001   | Initialize repository and npm project                                          |
| UI-002   | Configure strict TypeScript                                                    |
| UI-003   | Configure library build and package exports                                    |
| UI-004   | Configure ESLint and Prettier                                                  |
| UI-005   | Configure Vitest and React Testing Library                                     |
| UI-006   | Configure Storybook                                                            |
| UI-007   | Establish package architecture, public API and visual-style conventions        |
| UI-008   | Define foundational brand, semantic and visual-style design tokens             |
| UI-009   | Implement light and dark themes                                                |
| UI-010   | Implement ThemeProvider and theme/visual-style hooks; Claymorphism default     |
| UI-011   | Configure Tailwind CSS v4 and compiled CSS distribution                        |
| UI-012   | Implement styling, variant and visual-style resolution utilities               |
| UI-013   | Define responsive, accessibility and reduced-motion foundations                |
| UI-014   | Create component documentation and visual-style showcase template              |
| UI-015   | Validate package in a clean React consumer application                         |
| UI-015A  | Implement six visual-style token systems and component appearance recipes      |
| UI-015B  | Implement visual-style inheritance, per-component overrides and portal support |
| UI-015C  | Build visual-style showcase, brand consistency and regression tests            |
| UI-016   | Implement Text and Heading                                                     |
| UI-017   | Implement Label and Link                                                       |
| UI-018   | Implement Code, Kbd and Blockquote                                             |
| UI-019   | Implement Button                                                               |
| UI-020   | Implement Icon and IconButton                                                  |
| UI-021   | Implement ButtonGroup and ToggleButton                                         |
| UI-022   | Implement Box and Separator                                                    |
| UI-023   | Implement Stack, HStack and VStack                                             |
| UI-024   | Implement Flex and Grid                                                        |
| UI-025   | Implement Container and Spacer                                                 |
| UI-026   | Implement Card and composable subcomponents                                    |
| UI-027   | Implement Avatar and AvatarGroup                                               |
| UI-028   | Implement AspectRatio and responsive Image                                     |
| UI-029   | Implement ScrollArea                                                           |
| UI-030   | Test and document all atomic primitives and visual styles                      |
| UI-031   | Implement Field and form composition primitives                                |
| UI-032   | Implement Input                                                                |
| UI-033   | Implement PasswordInput                                                        |
| UI-034   | Implement Textarea and SearchInput                                             |
| UI-035   | Implement InputGroup and NumberInput                                           |
| UI-036   | Implement Checkbox and CheckboxGroup                                           |
| UI-037   | Implement RadioGroup                                                           |
| UI-038   | Implement Switch                                                               |
| UI-039   | Implement Select                                                               |
| UI-040   | Implement Combobox and MultiSelect                                             |
| UI-041   | Implement Slider and RangeSlider                                               |
| UI-042   | Implement SegmentedControl and RatingInput                                     |
| UI-043   | Implement OTPInput and TagInput                                                |
| UI-044   | Implement form integration examples with React Hook Form and Zod               |
| UI-045   | Complete form tests, visual-style validation and release readiness             |
| UI-046   | Implement Alert                                                                |
| UI-047   | Implement Spinner                                                              |
| UI-048   | Implement Dialog                                                               |
| UI-049   | Implement Tabs                                                                 |
| UI-050   | Implement Toast and Toaster                                                    |
| UI-051   | Create feedback and overlay integration examples                               |
| UI-052   | Complete component, accessibility, theme and visual-style testing              |
| UI-053   | Publish authentication-ready @rittick/ui release                               |

## Supplementary story before Stage 2

**[UI-053A — Comprehensive visual-style refinement across existing UI components](docs/stories/UI-053A.md)**

The owner approved this addition between UI-053 and AUTH-001. Verify UI-053's
merge and release before starting UI-053A. Verify the merged UI-053A story
before starting AUTH-001. Each implementation requires separate authorization.
Track UI-053A separately from the 195 original stories and all stage totals.

## Stage 2 — Authentication core

| Story ID          | Task                                                                                    |
| ----------------- | --------------------------------------------------------------------------------------- |
| AUTH-001          | Initialize authentication repository, workspace and package architecture                |
| AUTH-002          | Configure TypeScript, build, testing and subpath exports                                |
| AUTH-003          | Define authentication domain types and entities                                         |
| AUTH-004          | Define user, credential, session and token contracts                                    |
| AUTH-005          | Define configuration schemas and environment validation                                 |
| AUTH-006          | Define standardized authentication errors and result types                              |
| AUTH-007          | Define persistence and transaction adapter interfaces                                   |
| AUTH-008          | Define password hashing and verification interfaces                                     |
| AUTH-009          | Define token generation, hashing and expiration utilities                               |
| AUTH-010          | Define email delivery and template adapter interfaces                                   |
| AUTH-011          | Define authentication events, hooks and audit contracts                                 |
| AUTH-012          | Implement shared validation schemas                                                     |
| AUTH-013          | Implement authentication policy and security utilities                                  |
| AUTH-014          | Test framework-independent core contracts and utilities                                 |
| AUTH-015          | Finalize and validate @rittick/auth/core exports                                        |
| AUTH-VERIFY-001   | Define email-only, phone-only, email-or-phone and email-and-phone registration policies |
| AUTH-VERIFY-002   | Implement normalized email/phone identity models and verification states                |
| AUTH-VERIFY-003   | Implement secure OTP generation, hashing, expiration and validation                     |
| AUTH-RECOVERY-003 | Implement configurable multi-step recovery policies                                     |
| AUTH-OTP-001      | Define passwordless OTP login policies and channel resolution                           |
| AUTH-CAPTCHA-001  | Define CAPTCHA provider interface, configuration and enforcement policies               |
| AUTH-RBAC-001     | Define role, permission and authorization policy contracts                              |
| AUTH-RBAC-002     | Implement role-to-permission mapping and policy evaluation                              |
| AUTH-RBAC-003     | Implement global and organization-scoped role models                                    |
| AUTH-RBAC-004     | Define trusted role assignment and privilege escalation prevention                      |

## Stage 3 — Authentication backend

| Story ID          | Task                                                                             |
| ----------------- | -------------------------------------------------------------------------------- |
| AUTH-016          | Implement Express adapter and authentication router factory                      |
| AUTH-017          | Implement backend configuration and dependency injection                         |
| AUTH-018          | Implement user registration and account creation                                 |
| AUTH-019          | Implement secure password hashing with Argon2id                                  |
| AUTH-020          | Implement login and credential verification                                      |
| AUTH-021          | Implement opaque session creation and persistence                                |
| AUTH-022          | Implement secure HttpOnly cookie handling                                        |
| AUTH-023          | Implement session retrieval and authentication middleware                        |
| AUTH-024          | Implement logout and session revocation                                          |
| AUTH-025          | Implement CSRF protection and origin validation                                  |
| AUTH-026          | Implement rate limiting and login-abuse protection                               |
| AUTH-027          | Implement forgot-password and reset-password flows                               |
| AUTH-028          | Implement profile and account-preference endpoints                               |
| AUTH-029          | Implement password changes and session invalidation                              |
| AUTH-030          | Implement PostgreSQL/Prisma persistence adapter                                  |
| AUTH-031          | Implement MongoDB persistence adapter                                            |
| AUTH-032          | Implement SMTP and transactional email adapters                                  |
| AUTH-033          | Implement backend events, audit logging and extensibility hooks                  |
| AUTH-034          | Implement integration and security regression tests                              |
| AUTH-035          | Validate backend installation in a clean Express application                     |
| AUTH-VERIFY-004   | Implement email OTP delivery and verification                                    |
| AUTH-VERIFY-005   | Implement SMS OTP provider adapters and phone verification                       |
| AUTH-VERIFY-006   | Implement resend cooldowns, rate limits and verification-abuse protection        |
| AUTH-VERIFY-007   | Implement account activation and verified-identifier login policies              |
| AUTH-RECOVERY-001 | Implement configurable email and phone password recovery                         |
| AUTH-RECOVERY-002 | Implement TOTP and recovery-code enrollment and verification                     |
| AUTH-RECOVERY-004 | Implement secure identifier changes and lost-factor recovery                     |
| AUTH-RECOVERY-005 | Implement session revocation, security notifications and recovery audit trails   |
| AUTH-OTP-002      | Implement secure OTP login challenge issuance, verification and session creation |
| AUTH-OTP-004      | Test email-priority enforcement, phone-only login and OTP abuse protections      |
| AUTH-CAPTCHA-002  | Implement Cloudflare Turnstile adapter and secure server-side token verification |
| AUTH-CAPTCHA-004  | Implement abuse-protection integration tests and CAPTCHA failure handling        |
| AUTH-RBAC-005     | Implement role and permission persistence adapters                               |
| AUTH-RBAC-006     | Implement secure initial administrator provisioning                              |
| AUTH-RBAC-007     | Implement protected role assignment and revocation APIs                          |
| AUTH-RBAC-008     | Implement Express permission and role authorization middleware                   |
| AUTH-RBAC-009     | Implement resource ownership and tenant isolation checks                         |
| AUTH-RBAC-010     | Implement role-change auditing and permission cache invalidation                 |
| AUTH-RBAC-014     | Implement RBAC security, privilege escalation and integration tests              |

## Stage 4 — Authentication frontend

| Story ID          | Task                                                                                        |
| ----------------- | ------------------------------------------------------------------------------------------- |
| AUTH-036          | Implement frontend package exports and UI dependency integration                            |
| AUTH-037          | Implement typed authentication API client                                                   |
| AUTH-038          | Implement AuthProvider and useAuth hook                                                     |
| AUTH-039          | Implement LoginForm using @rittick/ui                                                       |
| AUTH-040          | Implement RegisterForm using @rittick/ui                                                    |
| AUTH-041          | Implement ForgotPasswordForm and ResetPasswordForm                                          |
| AUTH-042          | Implement ProtectedRoute and authentication guards                                          |
| AUTH-043          | Implement account settings and profile components                                           |
| AUTH-044          | Implement session, loading, error and notification experiences                              |
| AUTH-045          | Validate authentication components across six visual styles, brand themes and accessibility |
| AUTH-046          | Complete end-to-end examples, documentation, packaging and npm publishing                   |
| AUTH-VERIFY-008   | Build registration and verification React components using @rittick/ui                      |
| AUTH-RECOVERY-006 | Build multi-step recovery React components using @rittick/ui                                |
| AUTH-VERIFY-009   | Complete end-to-end verification, recovery and security tests                               |
| AUTH-OTP-003      | Implement password/OTP login switching in React using @rittick/ui                           |
| AUTH-CAPTCHA-003  | Integrate CAPTCHA into registration and protected React flows using @rittick/ui             |
| AUTH-RBAC-011     | Implement frontend permission hooks and conditional rendering                               |
| AUTH-RBAC-012     | Implement role-aware protected routes and navigation                                        |
| AUTH-RBAC-013     | Implement administrative role-management components using @rittick/ui                       |

## Stage 5 — Advanced UI expansion

| Story ID | Task                                                    |
| -------- | ------------------------------------------------------- |
| UI-054   | Implement Tooltip                                       |
| UI-055   | Implement Popover                                       |
| UI-056   | Implement DropdownMenu                                  |
| UI-057   | Implement ContextMenu                                   |
| UI-058   | Implement Menubar                                       |
| UI-059   | Implement NavigationMenu                                |
| UI-060   | Implement Breadcrumb                                    |
| UI-061   | Implement Pagination                                    |
| UI-062   | Implement Accordion                                     |
| UI-063   | Implement Collapsible                                   |
| UI-064   | Implement Drawer                                        |
| UI-065   | Implement Sheet                                         |
| UI-066   | Implement Command Palette                               |
| UI-067   | Implement Stepper and Wizard                            |
| UI-068   | Validate advanced navigation and overlays               |
| UI-069   | Implement Badge and StatusIndicator                     |
| UI-070   | Implement Progress and CircularProgress                 |
| UI-071   | Implement Skeleton                                      |
| UI-072   | Implement EmptyState                                    |
| UI-073   | Implement List and DescriptionList                      |
| UI-074   | Implement Table                                         |
| UI-075   | Implement DataTable                                     |
| UI-076   | Implement sorting, filtering and pagination integration |
| UI-077   | Implement TreeView                                      |
| UI-078   | Implement Timeline                                      |
| UI-079   | Implement Calendar                                      |
| UI-080   | Implement DatePicker and DateRangePicker                |
| UI-081   | Implement chart foundations and theme adapters          |
| UI-082   | Implement common chart components                       |
| UI-083   | Implement KPI, statistics and dashboard widgets         |
| UI-084   | Validate data display and visualization components      |
| UI-085   | Implement FileUpload                                    |
| UI-086   | Implement DragAndDrop                                   |
| UI-087   | Implement ColorPicker                                   |
| UI-088   | Implement DateTimePicker and TimePicker                 |
| UI-089   | Implement rich text editor integration                  |
| UI-090   | Implement MarkdownEditor                                |
| UI-091   | Implement CodeEditor integration                        |
| UI-092   | Implement sortable and reorderable lists                |
| UI-093   | Implement resizable panels                              |
| UI-094   | Implement Carousel                                      |
| UI-095   | Implement image gallery and lightbox                    |
| UI-096   | Implement keyboard shortcut utilities                   |
| UI-097   | Validate advanced inputs and interactions               |
| UI-098   | Implement AppShell                                      |
| UI-099   | Implement Sidebar and SidebarNavigation                 |
| UI-100   | Implement Header, Toolbar and Footer layouts            |
| UI-101   | Implement DashboardLayout                               |
| UI-102   | Implement AuthenticationLayout                          |
| UI-103   | Implement SettingsLayout                                |
| UI-104   | Implement responsive mobile navigation patterns         |
| UI-105   | Build comprehensive visual-style gallery                |
| UI-106   | Implement visual regression testing across brand themes |
| UI-107   | Audit performance, bundle size, SSR and tree shaking    |
| UI-108   | Complete accessibility and documentation audit          |
| UI-109   | Publish expanded stable @rittick/ui release             |
