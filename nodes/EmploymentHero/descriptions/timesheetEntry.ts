import type { INodeProperties } from "n8n-workflow";

const resource = "timesheetEntry";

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
        name: "Approve Timesheet Entry",
        value: "approvetimesheetentry",
        action: "Approve timesheet entry",
      },
      {
        name: "Bulk Approve Timesheet Entries",
        value: "bulkapprovetimesheetentries",
        action: "Bulk approve timesheet entries",
      },
      {
        name: "Bulk Decline Timesheet Entries",
        value: "bulkdeclinetimesheetentries",
        action: "Bulk decline timesheet entries",
      },
      {
        name: "Create Timesheet Entries",
        value: "createtimesheetentries",
        action: "Create timesheet entries",
      },
      {
        name: "Decline Timesheet Entry",
        value: "declinetimesheetentry",
        action: "Decline timesheet entry",
      },
      {
        name: "Delete Timesheet Entry",
        value: "deletetimesheetentry",
        action: "Delete timesheet entry",
      },
      {
        name: "Get Timesheet Entries",
        value: "gettimesheetentries",
        action: "Get timesheet entries",
      },
      {
        name: "Update Timesheet Entry",
        value: "updatetimesheetentry",
        action: "Update timesheet entry",
      },
    ],
    default: "approvetimesheetentry",
  },

  {
    displayName: "Organisation ID",
    name: "approvetimesheetentry_p_organisation_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["approvetimesheetentry"],
      },
    },
    description: "The ID of the organisation",
  },

  {
    displayName: "ID",
    name: "approvetimesheetentry_p_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["approvetimesheetentry"],
      },
    },
    description: "The ID of the timesheet entry to approve",
  },

  {
    displayName: "Organisation ID",
    name: "bulkapprovetimesheetentries_p_organisation_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["bulkapprovetimesheetentries"],
      },
    },
    description: "The ID of the organisation",
  },

  {
    displayName: "IDs",
    name: "bulkapprovetimesheetentries_b_ids",
    type: "json",
    required: true,
    default: "[]",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["bulkapprovetimesheetentries"],
      },
    },
    description:
      "Array of timesheet entry UUIDs to approve. Must contain between 1 and 10 entries.",
  },

  {
    displayName: "Organisation ID",
    name: "bulkdeclinetimesheetentries_p_organisation_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["bulkdeclinetimesheetentries"],
      },
    },
    description: "The ID of the organisation",
  },

  {
    displayName: "IDs",
    name: "bulkdeclinetimesheetentries_b_ids",
    type: "json",
    required: true,
    default: "[]",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["bulkdeclinetimesheetentries"],
      },
    },
    description:
      "Array of timesheet entry UUIDs to decline. Must contain between 1 and 10 entries.",
  },

  {
    displayName: "Additional Fields",
    name: "fields_151",
    type: "collection",
    placeholder: "Add Field",
    default: {},
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["bulkdeclinetimesheetentries"],
      },
    },
    options: [
      {
        displayName: "Reason",
        name: "bulkdeclinetimesheetentries_b_reason",
        type: "string",
        default: "",
        description:
          "Optional reason applied uniformly to every successfully declined entry",
      },
    ],
  },

  {
    displayName: "Organisation ID",
    name: "createtimesheetentries_p_organisation_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["createtimesheetentries"],
      },
    },
    description: "The ID of the organisation",
  },

  {
    displayName: "Additional Fields",
    name: "fields_152",
    type: "collection",
    placeholder: "Add Field",
    default: {},
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["createtimesheetentries"],
      },
    },
    options: [
      {
        displayName: "Timesheets",
        name: "createtimesheetentries_b_timesheets",
        type: "json",
        default: "{}",
        description:
          "Array of timesheet entries to create (maximum 10 per request)",
      },
    ],
  },

  {
    displayName: "Organisation ID",
    name: "declinetimesheetentry_p_organisation_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["declinetimesheetentry"],
      },
    },
    description: "The ID of the organisation",
  },

  {
    displayName: "ID",
    name: "declinetimesheetentry_p_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["declinetimesheetentry"],
      },
    },
    description: "The ID of the timesheet entry to decline",
  },

  {
    displayName: "Additional Fields",
    name: "fields_153",
    type: "collection",
    placeholder: "Add Field",
    default: {},
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["declinetimesheetentry"],
      },
    },
    options: [
      {
        displayName: "Reason",
        name: "declinetimesheetentry_b_reason",
        type: "string",
        default: "",
        description:
          "Optional reason for declining the entry. Stored on the entry and visible to the employee.",
      },
    ],
  },

  {
    displayName: "Organisation ID",
    name: "deletetimesheetentry_p_organisation_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["deletetimesheetentry"],
      },
    },
    description: "The ID of the organisation",
  },

  {
    displayName: "ID",
    name: "deletetimesheetentry_p_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["deletetimesheetentry"],
      },
    },
    description: "The ID of the timesheet entry to delete",
  },

  {
    displayName: "Organisation ID",
    name: "gettimesheetentries_p_organisation_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["gettimesheetentries"],
      },
    },
    description: "The ID of the organisation to retrieve",
  },

  {
    displayName: "Employee ID",
    name: "gettimesheetentries_p_employee_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["gettimesheetentries"],
      },
    },
    description:
      'The ID of the employee to retrieve, we also support the wildcard collection ID "-" for searching for all timesheet across all employees',
  },

  {
    displayName: "Filters",
    name: "filters_154",
    type: "collection",
    placeholder: "Add Filter",
    default: {},
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["gettimesheetentries"],
      },
    },
    options: [
      {
        displayName: "End Date",
        name: "gettimesheetentries_q_end_date",
        type: "string",
        default: "",
        description: "The end date of time range for date field (dd/mm/yyyy)",
      },
      {
        displayName: "Item Per Page",
        name: "gettimesheetentries_q_item_per_page",
        type: "number",
        default: 0,
        description: "Number of items per page (Default: 20, Max: 100)",
      },
      {
        displayName: "Page Index",
        name: "gettimesheetentries_q_page_index",
        type: "number",
        default: 0,
        description: "Current page index (Default: 1, Min: 1)",
      },
      {
        displayName: "Start Date",
        name: "gettimesheetentries_q_start_date",
        type: "string",
        default: "",
        description: "The start date of time range for date field (dd/mm/yyyy)",
      },
    ],
  },

  {
    displayName: "Organisation ID",
    name: "updatetimesheetentry_p_organisation_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["updatetimesheetentry"],
      },
    },
    description: "The ID of the organisation",
  },

  {
    displayName: "ID",
    name: "updatetimesheetentry_p_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["updatetimesheetentry"],
      },
    },
    description: "The ID of the timesheet entry to update",
  },

  {
    displayName: "Update Fields",
    name: "fields_155",
    type: "collection",
    placeholder: "Add Field",
    default: {},
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["updatetimesheetentry"],
      },
    },
    options: [
      {
        displayName: "Breaks",
        name: "updatetimesheetentry_b_breaks",
        type: "json",
        default: "{}",
        description:
          "Array of break periods. Fully replaces the existing break list on the entry.",
      },
      {
        displayName: "Comment",
        name: "updatetimesheetentry_b_comment",
        type: "string",
        default: "",
        description: "Optional comment for the timesheet entry",
      },
      {
        displayName: "Date",
        name: "updatetimesheetentry_b_date",
        type: "string",
        default: "",
        description: "Date of the timesheet entry in YYYY-MM-DD format",
      },
      {
        displayName: "Employee ID",
        name: "updatetimesheetentry_b_employee_id",
        type: "string",
        default: "",
        description: "UUID of the employee to reassign the entry to",
      },
      {
        displayName: "End Time",
        name: "updatetimesheetentry_b_end_time",
        type: "string",
        default: "",
        description: "End time of the shift in ISO 8601 format",
      },
      {
        displayName: "Position ID",
        name: "updatetimesheetentry_b_position_id",
        type: "string",
        default: "",
        description: "UUID of the HR position associated with the entry",
      },
      {
        displayName: "Start Time",
        name: "updatetimesheetentry_b_start_time",
        type: "string",
        default: "",
        description: "Start time of the shift in ISO 8601 format",
      },
      {
        displayName: "Units",
        name: "updatetimesheetentry_b_units",
        type: "number",
        default: 0,
        description:
          "Number of hours worked. Must be greater than 0 and no more than 24. Used for hours-based entries only.",
      },
      {
        displayName: "Work Type ID",
        name: "updatetimesheetentry_b_work_type_id",
        type: "string",
        default: "",
        description: "UUID of the work type associated with the entry",
      },
    ],
  },
];
