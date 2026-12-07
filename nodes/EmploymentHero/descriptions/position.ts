import type { INodeProperties } from "n8n-workflow";

const resource = "position";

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
        name: "Create Position",
        value: "createposition",
        action: "Create position",
      },
      {
        name: "Disable Position",
        value: "disableposition",
        action: "Disable position",
      },
      {
        name: "Enable Position",
        value: "enableposition",
        action: "Enable position",
      },
      {
        name: "Get Position",
        value: "getposition",
        action: "Get position",
      },
      {
        name: "List Positions",
        value: "listpositions",
        action: "List positions",
      },
      {
        name: "Update Position",
        value: "updateposition",
        action: "Update position",
      },
    ],
    default: "createposition",
  },

  {
    displayName: "Organisation ID",
    name: "createposition_p_organisation_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["createposition"],
      },
    },
    description: "The ID of the organisation",
  },

  {
    displayName: "Name",
    name: "createposition_b_name",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["createposition"],
      },
    },
    description: "The name of the HR position",
  },

  {
    displayName: "Work Site ID",
    name: "createposition_b_work_site_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["createposition"],
      },
    },
    description: "Unique identifier for an existing work site",
  },

  {
    displayName: "Cost Centre ID",
    name: "createposition_b_cost_centre_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["createposition"],
      },
    },
    description: "Unique identifier for an existing cost centre",
  },

  {
    displayName: "Additional Fields",
    name: "fields_127",
    type: "collection",
    placeholder: "Add Field",
    default: {},
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["createposition"],
      },
    },
    options: [
      {
        displayName: "Color",
        name: "createposition_b_color",
        type: "options",
        default: "smalt",
        options: [
          {
            name: "Blue",
            value: "blue",
          },
          {
            name: "Green",
            value: "green",
          },
          {
            name: "Grey",
            value: "grey",
          },
          {
            name: "Pink",
            value: "pink",
          },
          {
            name: "Purple",
            value: "purple",
          },
          {
            name: "Smalt",
            value: "smalt",
          },
          {
            name: "Violet",
            value: "violet",
          },
          {
            name: "Yellow",
            value: "yellow",
          },
        ],
        description: "The color associated with the HR position",
      },
      {
        displayName: "Member IDs",
        name: "createposition_b_member_ids",
        type: "json",
        default: "[]",
        description:
          "Array of unique identifiers for members assigned to this HR position",
      },
      {
        displayName: "Team Assign Mode",
        name: "createposition_b_team_assign_mode",
        type: "options",
        default: "disabled",
        options: [
          {
            name: "Auto Assign",
            value: "auto_assign",
          },
          {
            name: "Disabled",
            value: "disabled",
          },
        ],
        description: "The team assign mode for the HR position",
      },
      {
        displayName: "Team IDs",
        name: "createposition_b_team_ids",
        type: "json",
        default: "[]",
        description:
          "Array of unique identifiers for teams assigned to this HR position. Note: This field corresponds to 'Groups' in the Employment Hero UI.",
      },
    ],
  },

  {
    displayName: "Organisation ID",
    name: "disableposition_p_organisation_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["disableposition"],
      },
    },
    description: "The ID of the organisation",
  },

  {
    displayName: "Position ID",
    name: "disableposition_p_position_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["disableposition"],
      },
    },
    description: "The ID of the HR position to disable",
  },

  {
    displayName: "Organisation ID",
    name: "enableposition_p_organisation_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["enableposition"],
      },
    },
    description: "The ID of the organisation",
  },

  {
    displayName: "Position ID",
    name: "enableposition_p_position_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["enableposition"],
      },
    },
    description: "The ID of the HR position to enable",
  },

  {
    displayName: "Organisation ID",
    name: "getposition_p_organisation_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getposition"],
      },
    },
    description: "The ID of the organisation",
  },

  {
    displayName: "ID",
    name: "getposition_p_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getposition"],
      },
    },
    description: "The ID of the HR position to retrieve",
  },

  {
    displayName: "Organisation ID",
    name: "listpositions_p_organisation_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["listpositions"],
      },
    },
    description: "The ID of the organisation",
  },

  {
    displayName: "Filters",
    name: "filters_128",
    type: "collection",
    placeholder: "Add Filter",
    default: {},
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["listpositions"],
      },
    },
    options: [
      {
        displayName: "Cost Centre IDs",
        name: "listpositions_q_cost_centre_ids",
        type: "json",
        default: "[]",
        description:
          "Filter results to positions belonging to the specified cost centre IDs",
      },
      {
        displayName: "Item Per Page",
        name: "listpositions_q_item_per_page",
        type: "number",
        default: 0,
        description: "Number of items per page (Default: 20, Max: 100)",
      },
      {
        displayName: "Page Index",
        name: "listpositions_q_page_index",
        type: "number",
        default: 0,
        description: "Current page index (Default: 1, Min: 1)",
      },
      {
        displayName: "Show Archived",
        name: "listpositions_q_show_archived",
        type: "boolean",
        default: false,
        description:
          "Whether to include archived positions in the response. Defaults to false (active positions only). (Default: false).",
      },
      {
        displayName: "Work Site IDs",
        name: "listpositions_q_work_site_ids",
        type: "json",
        default: "[]",
        description:
          "Filter results to positions belonging to the specified work site IDs",
      },
    ],
  },

  {
    displayName: "Organisation ID",
    name: "updateposition_p_organisation_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["updateposition"],
      },
    },
    description: "The ID of the organisation",
  },

  {
    displayName: "Position ID",
    name: "updateposition_p_position_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["updateposition"],
      },
    },
    description: "The ID of the position",
  },

  {
    displayName: "Update Fields",
    name: "fields_129",
    type: "collection",
    placeholder: "Add Field",
    default: {},
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["updateposition"],
      },
    },
    options: [
      {
        displayName: "Color",
        name: "updateposition_b_color",
        type: "options",
        default: "smalt",
        options: [
          {
            name: "Blue",
            value: "blue",
          },
          {
            name: "Green",
            value: "green",
          },
          {
            name: "Grey",
            value: "grey",
          },
          {
            name: "Pink",
            value: "pink",
          },
          {
            name: "Purple",
            value: "purple",
          },
          {
            name: "Smalt",
            value: "smalt",
          },
          {
            name: "Violet",
            value: "violet",
          },
          {
            name: "Yellow",
            value: "yellow",
          },
        ],
        description: "The color associated with the HR position",
      },
      {
        displayName: "Cost Centre ID",
        name: "updateposition_b_cost_centre_id",
        type: "string",
        default: "",
        description: "Unique identifier for an existing cost centre",
      },
      {
        displayName: "Member IDs",
        name: "updateposition_b_member_ids",
        type: "json",
        default: "[]",
        description:
          "Array of unique identifiers for members assigned to this HR position",
      },
      {
        displayName: "Name",
        name: "updateposition_b_name",
        type: "string",
        default: "",
        description: "The name of the HR position",
      },
      {
        displayName: "Team Assign Mode",
        name: "updateposition_b_team_assign_mode",
        type: "options",
        default: "disabled",
        options: [
          {
            name: "Auto Assign",
            value: "auto_assign",
          },
          {
            name: "Disabled",
            value: "disabled",
          },
        ],
        description: "The team assign mode for the HR position",
      },
      {
        displayName: "Team IDs",
        name: "updateposition_b_team_ids",
        type: "json",
        default: "[]",
        description:
          "Array of unique identifiers for teams assigned to this HR position. Note: This field corresponds to 'Groups' in the Employment Hero UI.",
      },
    ],
  },
];
