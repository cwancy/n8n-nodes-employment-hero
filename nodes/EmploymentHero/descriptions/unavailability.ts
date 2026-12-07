import type { INodeProperties } from "n8n-workflow";

const resource = "unavailability";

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
        name: "Get Unavailabilities",
        value: "getunavailabilities",
        action: "Get unavailabilities",
      },
      {
        name: "Get Unavailability",
        value: "getunavailability",
        action: "Get unavailability",
      },
    ],
    default: "getunavailabilities",
  },

  {
    displayName: "Organisation ID",
    name: "getunavailabilities_p_organisation_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getunavailabilities"],
      },
    },
    description: "ID of the organisation",
  },

  {
    displayName: "Filters",
    name: "filters_156",
    type: "collection",
    placeholder: "Add Filter",
    default: {},
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getunavailabilities"],
      },
    },
    options: [
      {
        displayName: "From Date",
        name: "getunavailabilities_q_from_date",
        type: "string",
        default: "",
        description:
          "Unavailabilities must end on or after this date to be returned. Maximum search range is 1 month.",
      },
      {
        displayName: "Item Per Page",
        name: "getunavailabilities_q_item_per_page",
        type: "number",
        default: 0,
        description: "Number of items per page (Default: 20, Max: 100)",
      },
      {
        displayName: "Location ID",
        name: "getunavailabilities_q_location_id",
        type: "number",
        default: 0,
        description:
          "ID of the cost centre. If specified, only unavailabilities of members in this cost centre are returned.",
      },
      {
        displayName: "Member ID",
        name: "getunavailabilities_q_member_id",
        type: "string",
        default: "",
        description: "If set, only return unavailabilities of this member",
      },
      {
        displayName: "Page Index",
        name: "getunavailabilities_q_page_index",
        type: "number",
        default: 0,
        description: "Current page index (Default: 1, Min: 1)",
      },
      {
        displayName: "To Date",
        name: "getunavailabilities_q_to_date",
        type: "string",
        default: "",
        description:
          "Unavailabilities must end on or before this date to be returned. Maximum search range is 1 month.",
      },
    ],
  },

  {
    displayName: "Organisation ID",
    name: "getunavailability_p_organisation_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getunavailability"],
      },
    },
    description: "ID of the organisation",
  },

  {
    displayName: "ID",
    name: "getunavailability_p_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getunavailability"],
      },
    },
    description: "ID of the unavailability record",
  },
];
