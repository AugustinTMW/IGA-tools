/*
 * Cyber Academy – IGA exercises
 * ------------------------------------------------------------------
 * CATALOG CONFIGURATION
 *
 * Edit this file to change the doers, applications, transitions and
 * texts used by the exercises. No build step is needed: save the file
 * and reload index.html.
 *
 * Icons available (see ICONS in index.html):
 *   users, bot, database, shieldCheck, grid, network, mail, idCard,
 *   package, userPlus, userMinus, key, server, cloud, building, laptop
 *
 * IMPORTANT: the `id` values are referenced by correction.js.
 * Change a label freely, but keep ids stable (or update correction.js).
 */
window.IGA_CONFIG = {
  /* ---------- Doers (who performs an action) ---------- */
  doers: [
    { id: 'hr',   label: 'HR team',             icon: 'users' },
    { id: 'auto', label: 'Automatic operation', icon: 'bot' }
  ],

  /* ---------- Applications ----------
   * Participants can also add their own application with "Other";
   * custom applications are stored with their progress in the browser.
   * `image` (optional): path to a real logo (SVG or transparent PNG, square,
   * stored in assets/apps/). When it is set it replaces `icon`.
   * `solutions` (optional): products the participant can choose for this
   * application (shown as a second drop-down list in the action form).
   */
  applications: [
    { id: 'sirh', label: 'SIRH',             icon: 'database',
      /* Optional: the participant may pick the SIRH (HR system) solution used (Exercise 1).
         Not required for the correction: the application stays "SIRH". */
      solutions: [
        { id: 'workday', label: 'Workday', image: 'assets/apps/sirh/workday.png' },
        { id: 'sap',     label: 'SAP',     image: 'assets/apps/sirh/sap.png' },
        { id: 'oracle',  label: 'Oracle',  image: 'assets/apps/sirh/oracle.png' },
        { id: 'lucca',   label: 'Lucca',   image: 'assets/apps/sirh/lucca.png' }
      ] },
    { id: 'iga',  label: 'IGA tool',         icon: 'shieldCheck',
      /* Optional: the participant may pick the IGA solution used (Exercise 1).
         Not required for the correction: the application stays "IGA tool".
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
      /* Optional: the directory / identity provider used (Exercise 1).
         Not required for the correction: the application stays "Active Directory". */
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
      id: 'exercise-1',            // route kept: #/exercise-1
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

  /* ---------- Exercise 1 ----------
   * The exercise is made of several parts that share exactly the same
   * engine (canvas, action cards, AND/END nodes, modals, connections,
   * validation and correction). Only the data below changes per part.
   *
   *  id           Used in the URL (#/exercise-1/<id>).
   *  storageKey   localStorage key of the participant's progress.
   *  solutionKey  Name of the expected answer in correction.js.
   *  firstAction  Pre-filled action under the start block. doer /
   *               application / transition may be null when not known
   *               yet: the participant then has to fill them in.
   */
  exercise1: {
    title: 'Exercise 1 – Employee arrival/departure workflow',

    parts: [
      {
        id: 'arrival',
        label: 'Part 1',
        title: 'Employee arrival',
        instruction: 'An employee is joining the company. Based on what you learned during the presentation, fill in the blanks with the steps required to ensure that their arrival takes place in the best possible conditions. You must find the right actions, doers and applications for each step of the process.',
        startLabel: 'Employee arrival',
        startIcon: 'userPlus',
        storageKey: 'cyberAcademy.iga.exercise1.v1',
        solutionKey: 'employeeArrivalSolution',
        firstAction: {
          name: "Employee's profile entered in SAP (SIRH)",
          doer: 'hr',
          application: 'sirh',
          transition: 'manual'
        }
      },
      {
        id: 'departure',
        label: 'Part 2',
        title: 'Employee departure',
        instruction: 'An employee is leaving the company. Based on what you learned during the presentation, fill in the blanks with the steps required to ensure that their departure takes place in the best possible conditions. You must find the right actions, doers and applications for each step of the process.',
        startLabel: 'Employee departure',
        startIcon: 'userMinus',
        storageKey: 'cyberAcademy.iga.exercise1.departure.v1',
        solutionKey: 'employeeDepartureSolution',
        firstAction: {
          name: 'End date for employee is set in HR source',
          doer: 'hr',        // TODO (trainer): doer id – not provided yet
          application: 'sirh', // TODO (trainer): application id – not provided yet
          transition: 'manual'   // TODO (trainer): 'manual' | 'automatic' – not provided yet
        }
      }
    ],

    /* Optional autocomplete suggestions for the "Action name" field
     * (shared by all parts). Leave empty so participants find the
     * actions by themselves. */
    actionSuggestions: []
  }
};
