/*
 * IGA Tools
 * ------------------------------------------------------------------
 * CATALOG CONFIGURATION
 *
 * Edit this file to change the doers, applications, transitions and
 * texts used by the IGA tools. No build step is needed: save the file
 * and reload index.html.
 *
 * Icons available (see ICONS in index.html):
 *   users, bot, database, shieldCheck, grid, network, mail, idCard,
 *   package, userPlus, userMinus, key, server, cloud, building, laptop
 *
 * IMPORTANT: the `id` values are stored in the saved workflows.
 * Change a label freely, but keep ids stable.
 */
window.IGA_CONFIG = {
  /* ---------- Doers (who performs an action) ----------
   * Built-in doers. Users add their own with "+ Add Doer" (JML Workflow);
   * those are stored in the browser and shared by all processes.
   */
  doers: [
    { id: 'hr',   label: 'HR team',             icon: 'users' },
    { id: 'auto', label: 'Automatic operation', icon: 'bot' }
  ],

  /* ---------- Application categories ----------
   * Every application belongs to one category. Several applications of the
   * same category can be used side by side (e.g. two IGA tools).
   */
  appCategories: [
    { id: 'iga',   label: 'IGA',              icon: 'shieldCheck' },
    { id: 'ad',    label: 'Active Directory', icon: 'network' },
    { id: 'hris',  label: 'HRIS',             icon: 'database' },
    /* Other: the user can type the type of application (categoryLabel). */
    { id: 'other', label: 'Other',            icon: 'package' }
  ],

  /* ---------- Applications ----------
   * Built-in applications, each an independent element: id, label,
   * category (see appCategories) and, for category 'other', an optional
   * categoryLabel. Users add their own with "+ Add Application"; those are
   * stored in the browser and shared by all processes.
   * `image` (optional): path to a real logo (SVG or transparent PNG, square,
   * stored in assets/apps/). When it is set it replaces `icon`.
   * `solutions` (optional): products the user may pick for the application
   * in the Applications panel (JML Workflow). The choice is stored in each
   * process. Applications added in the same category offer the same list.
   */
  applications: [
    { id: 'sirh', label: 'SIRH',             category: 'hris',  icon: 'database',
      /* Optional: the user may pick the SIRH (HR system) solution used (JML Workflow).
         The application stays "SIRH". */
      solutions: [
        { id: 'workday', label: 'Workday', image: 'assets/apps/sirh/workday.png' },
        { id: 'sap',     label: 'SAP',     image: 'assets/apps/sirh/sap.png' },
        { id: 'oracle',  label: 'Oracle',  image: 'assets/apps/sirh/oracle.png' },
        { id: 'lucca',   label: 'Lucca',   image: 'assets/apps/sirh/lucca.png' }
      ] },
    { id: 'iga',  label: 'IGA tool',         category: 'iga',   icon: 'shieldCheck',
      /* Optional: the user may pick the IGA solution used (JML Workflow).
         The application stays "IGA tool".
         `image` = logo in assets/apps/iga/ (null => the IGA tool icon is kept). */
      solutions: [
        { id: 'memority',         label: 'Memority',         image: 'assets/apps/iga/memority.png' },
        { id: 'sailpoint',        label: 'SailPoint',        image: 'assets/apps/iga/sailpoint.png' },
        { id: 'saviynt',          label: 'Saviynt',          image: 'assets/apps/iga/saviynt.png' },
        { id: 'netwrix-usercube', label: 'Netwrix UserCube', image: 'assets/apps/iga/netwrix-usercube.png' },
        { id: 'omada',            label: 'Omada',            image: 'assets/apps/iga/omada.png' },
        { id: 'one-identity',     label: 'One Identity',     image: 'assets/apps/iga/one-identity.png' },
        { id: 'radiant-logic',    label: 'Radiant Logic',    image: 'assets/apps/iga/radiant-logic.png' },
        { id: 'cyberark',         label: 'CyberArk',         image: 'assets/apps/iga/cyberark.png' },
        { id: 'microsoft',        label: 'Microsoft',        image: 'assets/apps/iga/microsoft.png' },
        { id: 'okta',             label: 'Okta',             image: 'assets/apps/iga/okta.png' }
      ] },
    { id: 'o365', label: 'Office 365',       category: 'other', categoryLabel: 'Collaboration',   icon: 'grid',   image: 'assets/apps/office-365.svg' },
    { id: 'ad',   label: 'Active Directory', category: 'ad',    icon: 'network',
      /* Optional: the directory / identity provider used (JML Workflow).
         The application stays "Active Directory". */
      solutions: [
        { id: 'entra-id',              label: 'Microsoft Entra ID',    image: 'assets/apps/ad/microsoft-entra-id.svg' },
        { id: 'okta',                  label: 'Okta',                  image: 'assets/apps/ad/okta.png' },
        { id: 'google-cloud-identity', label: 'Google Cloud Identity', image: 'assets/apps/ad/google-cloud-identity.png' },
        { id: 'aws',                   label: 'AWS',                   image: 'assets/apps/ad/aws.png' }
      ] },
    { id: 'mail', label: 'Mail Address',     category: 'other', categoryLabel: 'Messaging',       icon: 'mail',   image: 'assets/apps/outlook.png' },
    { id: 'card', label: 'Access card',      category: 'other', categoryLabel: 'Physical access', icon: 'idCard' }
  ],

  /* ---------- Connectors (JML Workflow) ----------
   * Logical blocks the user drags into a workflow. Visual modelling only:
   * nothing is executed or validated.
   * `hasDescription`: the block carries a short, optional description.
   */
  connectors: [
    { id: 'and',     label: 'AND',     icon: 'split',  hint: 'All branches apply' },
    { id: 'or',      label: 'OR',      icon: 'branch', hint: 'Alternative branches', hasDescription: true,
      placeholder: 'e.g. Contract type is permanent' },
    { id: 'while',   label: 'WHILE',   icon: 'repeat', hint: 'Repeats while a condition holds', hasDescription: true,
      placeholder: 'e.g. While the employee remains on long-term leave' },
    { id: 'trigger', label: 'TRIGGER', icon: 'bell',   hint: 'Starts on an event', hasDescription: true,
      placeholder: 'e.g. Contract end date reached' }
  ],

  /* ---------- Transitions (arrow types) ---------- */
  transitions: [
    { id: 'manual',    label: 'Manual operation',    short: 'Manual',    icon: 'hand' },
    { id: 'automatic', label: 'Automatic operation', short: 'Automatic', icon: 'zap' }
  ],

  /* ---------- Home page: IGA tools / processes ----------
   * One entry = one card on the home page, displayed in this order.
   * To add a new IGA tool, add an entry here:
   *   id           Unique identifier. Also the route of the tool
   *                (#/<id>) unless `route` is given.
   *   route        Optional. Hash route opened by "Start Process".
   *   title        Name of the tool shown on the card.
   *   description  Short description shown on the card.
   *   icon         Icon name (see ICONS in index.html).
   *   available    false => the card is shown as "Coming soon".
   */
  tools: [
    {
      id: 'jml-workflow',          // route: #/jml-workflow
      title: 'JML Workflow',
      description: 'Build and visualize Joiner, Mover and Leaver workflows by defining the key actions and systems involved throughout the identity lifecycle.',
      icon: 'userPlus',
      available: true
    },
    {
      id: 'entitlement-modeling',  // route: #/entitlement-modeling
      title: 'Entitlement Modeling',
      description: 'Model access structures by connecting roles, applications and entitlements to understand how access rights can be organized within an IGA model.',
      icon: 'key',
      available: true
    },
    {
      id: 'access-request',        // route: #/access-request
      title: 'Access Request, Approval & Escalation',
      description: 'Model how access is requested, approved and escalated, from the triggering event to each action, decision and escalation path.',
      icon: 'shieldCheck',
      available: true
    }
  ],

  /* ---------- Access Request, Approval & Escalation ----------
   * Three processes (Access Request, Approval, Escalation), one page each,
   * built from a Trigger with action cards and conditional arrows. */
  accessRequest: {
    title: 'Access Request, Approval & Escalation',
    defaultModelName: 'Untitled model'
  },

  /* ---------- Entitlement Modeling ----------
   * Free modeling tool: Roles → Applications → Entitlements. Each page is a
   * separate model with its own name, saved in the browser. */
  entitlementModeling: {
    title: 'Entitlement Modeling',
    defaultModelName: 'Untitled model'
  },

  /* ---------- JML Workflow ----------
   * The user creates as many JML processes as needed (Arrival Process,
   * Departure Process, Mover Process…). Each process has its own name and
   * its own workflow, saved in the browser. A new process starts blank:
   * a start block and an END block.
   *
   *  title               Name of the tool (purple banner).
   *  defaultProcessName  Name given to a new process (the user renames it).
   *  startLabel / startIcon  Start block of every workflow.
   *  actionSuggestions   Optional autocomplete suggestions for the
   *                      "Action name" field.
   */
  jml: {
    title: 'JML Workflow',
    defaultProcessName: 'Untitled process',
    startLabel: 'Start',
    startIcon: 'workflow',
    actionSuggestions: []
  }
};
