import type { INodeProperties } from "n8n-workflow";

const resource = "contractorUnavailability";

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
        name: "Create Contractor Unavailability",
        value: "createcontractorunavailability",
        action: "Create contractor unavailability",
      },
      {
        name: "Delete Contractor Unavailability",
        value: "deletecontractorunavailability",
        action: "Delete contractor unavailability",
      },
      {
        name: "Get Contractor Unavailabilities",
        value: "getcontractorunavailabilities",
        action: "Get contractor unavailabilities",
      },
      {
        name: "Get Contractor Unavailability",
        value: "getcontractorunavailability",
        action: "Get contractor unavailability",
      },
      {
        name: "Update Contractor Unavailability",
        value: "updatecontractorunavailability",
        action: "Update contractor unavailability",
      },
    ],
    default: "createcontractorunavailability",
  },

  {
    displayName: "Organisation ID",
    name: "createcontractorunavailability_p_organisation_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["createcontractorunavailability"],
      },
    },
    description: "The ID of the organisation",
  },

  {
    displayName: "Member ID",
    name: "createcontractorunavailability_b_member_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["createcontractorunavailability"],
      },
    },
    description: "The ID of an active contractor in the organisation",
  },

  {
    displayName: "Start Date",
    name: "createcontractorunavailability_b_start_date",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["createcontractorunavailability"],
      },
    },
    description: "The first day of the unavailability in YYYY-MM-DD format",
  },

  {
    displayName: "End Date",
    name: "createcontractorunavailability_b_end_date",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["createcontractorunavailability"],
      },
    },
    description:
      "The last day of the unavailability in YYYY-MM-DD format (inclusive). Must not be before start_date or more than 366 days after it.",
  },

  {
    displayName: "Additional Fields",
    name: "fields_27",
    type: "collection",
    placeholder: "Add Field",
    default: {},
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["createcontractorunavailability"],
      },
    },
    options: [
      {
        displayName: "All Day",
        name: "createcontractorunavailability_b_all_day",
        type: "boolean",
        default: false,
        description:
          "Whether the unavailability covers the whole day. Defaults to true; false stores a partial day from start_time to end_time.",
      },
      {
        displayName: "Description",
        name: "createcontractorunavailability_b_description",
        type: "string",
        default: "",
        description: "Optional description. Maximum 500 characters.",
      },
      {
        displayName: "End Time",
        name: "createcontractorunavailability_b_end_time",
        type: "string",
        default: "",
        description:
          "End time of each day in the range, in zero-padded 24-hour HH:MM format, for example 12:00. Wall-clock time in the organisation's local time, with no timezone conversion. Must be after start_time. Required when all_day is false; must be omitted when all_day is true.",
      },
      {
        displayName: "Start Time",
        name: "createcontractorunavailability_b_start_time",
        type: "string",
        default: "",
        description:
          "Start time of each day in the range, in zero-padded 24-hour HH:MM format, for example 09:00. Wall-clock time in the organisation's local time, with no timezone conversion. Required when all_day is false; must be omitted when all_day is true.",
      },
    ],
  },

  {
    displayName: "Organisation ID",
    name: "deletecontractorunavailability_p_organisation_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["deletecontractorunavailability"],
      },
    },
    description: "The ID of the organisation",
  },

  {
    displayName: "Contractor Unavailability ID",
    name: "deletecontractorunavailability_p_contractor_unavailability_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["deletecontractorunavailability"],
      },
    },
    description: "The ID of the contractor unavailability to delete",
  },

  {
    displayName: "Organisation ID",
    name: "getcontractorunavailabilities_p_organisation_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getcontractorunavailabilities"],
      },
    },
    description: "The ID of the organisation",
  },

  {
    displayName: "Filters",
    name: "filters_28",
    type: "collection",
    placeholder: "Add Filter",
    default: {},
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getcontractorunavailabilities"],
      },
    },
    options: [
      {
        displayName: "End Date",
        name: "getcontractorunavailabilities_q_end_date",
        type: "string",
        default: "",
        description:
          "Required. End of the date window in YYYY-MM-DD format. Must not be before start_date or more than 366 days after it.",
      },
      {
        displayName: "Item Per Page",
        name: "getcontractorunavailabilities_q_item_per_page",
        type: "number",
        default: 0,
        description: "Number of items per page (Default: 20, Max: 100)",
      },
      {
        displayName: "Member ID",
        name: "getcontractorunavailabilities_q_member_id",
        type: "string",
        default: "",
        description:
          "If set, only return unavailability of this contractor. Must be the ID of a contractor in the organisation.",
      },
      {
        displayName: "Page Index",
        name: "getcontractorunavailabilities_q_page_index",
        type: "number",
        default: 0,
        description: "Current page index (Default: 1, Min: 1)",
      },
      {
        displayName: "Start Date",
        name: "getcontractorunavailabilities_q_start_date",
        type: "string",
        default: "",
        description:
          "Required. Start of the date window in YYYY-MM-DD format. Records that overlap the window are returned, including records that start before this date.",
      },
    ],
  },

  {
    displayName: "Organisation ID",
    name: "getcontractorunavailability_p_organisation_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getcontractorunavailability"],
      },
    },
    description: "The ID of the organisation",
  },

  {
    displayName: "Contractor Unavailability ID",
    name: "getcontractorunavailability_p_contractor_unavailability_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getcontractorunavailability"],
      },
    },
    description: "The ID of the contractor unavailability",
  },

  {
    displayName: "Organisation ID",
    name: "updatecontractorunavailability_p_organisation_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["updatecontractorunavailability"],
      },
    },
    description: "The ID of the organisation",
  },

  {
    displayName: "Contractor Unavailability ID",
    name: "updatecontractorunavailability_p_contractor_unavailability_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["updatecontractorunavailability"],
      },
    },
    description: "The ID of the contractor unavailability to update",
  },

  {
    displayName: "Update Fields",
    name: "fields_29",
    type: "collection",
    placeholder: "Add Field",
    default: {},
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["updatecontractorunavailability"],
      },
    },
    options: [
      {
        displayName: "All Day",
        name: "updatecontractorunavailability_b_all_day",
        type: "boolean",
        default: false,
        description:
          "Whether the record covers the whole day. Set false for a partial day, which requires start_time and end_time.",
      },
      {
        displayName: "Description",
        name: "updatecontractorunavailability_b_description",
        type: "string",
        default: "",
        description:
          "The revised description. Maximum 500 characters. Send an empty string to clear it; null is rejected.",
      },
      {
        displayName: "End Date",
        name: "updatecontractorunavailability_b_end_date",
        type: "string",
        default: "",
        description:
          "The revised last day in YYYY-MM-DD format (inclusive). Cannot be null. If start_date is omitted, the existing start date is kept. The resulting end_date must not be before start_date or more than 366 days after it.",
      },
      {
        displayName: "End Time",
        name: "updatecontractorunavailability_b_end_time",
        type: "string",
        default: "",
        description:
          "End time of each day in the range, in zero-padded 24-hour HH:MM format, for example 12:00. Wall-clock time in the organisation's local time, with no timezone conversion. Must be after the start time, whether sent or stored. Can be sent on its own, keeping the stored start time.",
      },
      {
        displayName: "Start Date",
        name: "updatecontractorunavailability_b_start_date",
        type: "string",
        default: "",
        description:
          "The revised first day in YYYY-MM-DD format. Cannot be null. If end_date is omitted, the existing end date is kept.",
      },
      {
        displayName: "Start Time",
        name: "updatecontractorunavailability_b_start_time",
        type: "string",
        default: "",
        description:
          "Start time of each day in the range, in zero-padded 24-hour HH:MM format, for example 09:00. Wall-clock time in the organisation's local time, with no timezone conversion. Can be sent on its own, keeping the stored end time.",
      },
    ],
  },
];
