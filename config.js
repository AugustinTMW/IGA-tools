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
  /* ---------- Doers (who performs an action) ---------- */
  doers: [
    { id: 'hr',   label: 'HR team',             icon: 'users' },
    { id: 'auto', label: 'Automatic operation', icon: 'bot' }
  ],

  /* ---------- Applications ----------
   * Users can also add their own application with "Other";
   * custom applications are stored with their progress in the browser.
   * `image` (optional): path to a real logo (SVG or transparent PNG, square,
   * stored in assets/apps/). When it is set it replaces `icon`.
   * `solutions` (optional): products the participant can choose for this
   * application (shown as a second drop-down list in the action form).
   */
  applications: [
    { id: 'sirh', label: 'SIRH',             icon: 'database',
      /* Optional: the user may pick the SIRH (HR system) solution used (JML Workflow).
         The application stays "SIRH". */
      solutions: [
        { id: 'workday', label: 'Workday', image: 'assets/apps/sirh/workday.png' },
        { id: 'sap',     label: 'SAP',     image: 'assets/apps/sirh/sap.png' },
        { id: 'oracle',  label: 'Oracle',  image: 'assets/apps/sirh/oracle.png' },
        { id: 'lucca',   label: 'Lucca',   image: 'assets/apps/sirh/lucca.png' }
      ] },
    { id: 'iga',  label: 'IGA tool',         icon: 'shieldCheck',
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
    { id: 'o365', label: 'Office 365',       icon: 'grid',        image: 'assets/apps/office-365.svg' },
    { id: 'ad',   label: 'Active Directory', icon: 'network',
      /* Optional: the directory / identity provider used (JML Workflow).
         The application stays "Active Directory". */
      solutions: [
        { id: 'entra-id',              label: 'Microsoft Entra ID',    image: 'assets/apps/ad/microsoft-entra-id.svg' },
        { id: 'okta',                  label: 'Okta',                  image: 'assets/apps/ad/okta.png' },
        { id: 'google-cloud-identity', label: 'Google Cloud Identity', image: 'assets/apps/ad/google-cloud-identity.png' },
        { id: 'aws',                   label: 'AWS',                   image: 'assets/apps/ad/aws.png' }
      ] },
    { id: 'mail', label: 'Mail Address',     icon: 'mail',        image: 'assets/apps/outlook.png' },
    { id: 'card', label: 'Access card',      icon: 'idCard' }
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
      id: 'exercise-2',            // route kept: #/exercise-2
      title: 'Entitlement Modeling',
      description: 'Model access structures by connecting business profiles, activities and fine-grained entitlements to understand how access rights can be organized within an IGA model.',
      icon: 'key',
      available: true
    }
  ],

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
