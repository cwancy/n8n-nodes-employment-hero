import type { INodeProperties } from "n8n-workflow";

const resource = "team";

export const description: INodeProperties[] = [
  {
    displayName: "Operation",
    name: "operation",
    type: "options",
    noDataExpression: true,
    displayOptions: {
      show: {
        resource: [resource],
      },
    },
    options: [
      {
        name: "Get All Employees of a Team",
        value: "getallemployeesofateam",
        action: "Get all employees of a team",
      },
      {
        name: "Get Teams",
        value: "getteams",
        action: "Get teams",
      },
    ],
    default: "getallemployeesofateam",
  },

  {
    displayName: "Organisation ID",
    name: "getallemployeesofateam_p_organisation_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getallemployeesofateam"],
      },
    },
    description: "The ID of the organisation to get employees",
  },

  {
    displayName: "Team ID",
    name: "getallemployeesofateam_p_team_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getallemployeesofateam"],
      },
    },
    description: "The ID of the team to get employees",
  },

  {
    displayName: "Filters",
    name: "filters_149",
    type: "collection",
    placeholder: "Add Filter",
    default: {},
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getallemployeesofateam"],
      },
    },
    options: [
      {
        displayName: "Item Per Page",
        name: "getallemployeesofateam_q_item_per_page",
        type: "number",
        default: 0,
        description: "Number of items per page (Default: 20, Max: 100)",
      },
      {
        displayName: "Page Index",
        name: "getallemployeesofateam_q_page_index",
        type: "number",
        default: 0,
        description: "Current page index (Default: 1, Min: 1)",
      },
    ],
  },

  {
    displayName: "Organisation ID",
    name: "getteams_p_organisation_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getteams"],
      },
    },
    description: "The ID of organisation which the all teams belong to",
  },

  {
    displayName: "Filters",
    name: "filters_150",
    type: "collection",
    placeholder: "Add Filter",
    default: {},
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getteams"],
      },
    },
    options: [
      {
        displayName: "Item Per Page",
        name: "getteams_q_item_per_page",
        type: "number",
        default: 0,
        description: "Number of items per page (Default: 20, Max: 100)",
      },
      {
        displayName: "Page Index",
        name: "getteams_q_page_index",
        type: "number",
        default: 0,
        description: "Current page index (Default: 1, Min: 1)",
      },
    ],
  },
];
