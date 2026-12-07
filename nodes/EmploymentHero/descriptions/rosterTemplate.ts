import type { INodeProperties } from "n8n-workflow";

const resource = "rosterTemplate";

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
        name: "Apply Roster Template",
        value: "applyrostertemplate",
        action: "Apply roster template",
      },
      {
        name: "Create Roster Template",
        value: "createrostertemplate",
        action: "Create roster template",
      },
      {
        name: "Delete Roster Template",
        value: "deleterostertemplate",
        action: "Delete roster template",
      },
      {
        name: "Get Roster Template Job Status",
        value: "getrostertemplatejobstatus",
        action: "Get roster template job status",
      },
      {
        name: "Get Roster Templates",
        value: "getrostertemplates",
        action: "Get roster templates",
      },
    ],
    default: "applyrostertemplate",
  },

  {
    displayName: "Organisation ID",
    name: "applyrostertemplate_p_organisation_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["applyrostertemplate"],
      },
    },
    description: "ID of the organisation",
  },

  {
    displayName: "ID",
    name: "applyrostertemplate_p_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["applyrostertemplate"],
      },
    },
    description: "ID of the roster template to apply",
  },

  {
    displayName: "Start Date",
    name: "applyrostertemplate_b_start_date",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["applyrostertemplate"],
      },
    },
    description:
      "The date the template shifts are applied from, in YYYY-MM-DD format",
  },

  {
    displayName: "Organisation ID",
    name: "createrostertemplate_p_organisation_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["createrostertemplate"],
      },
    },
    description: "ID of the organisation",
  },

  {
    displayName: "Name",
    name: "createrostertemplate_b_name",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["createrostertemplate"],
      },
    },
    description:
      "Name of the roster template. Must be unique within the organisation.",
  },

  {
    displayName: "Start Date Time",
    name: "createrostertemplate_b_start_date_time",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["createrostertemplate"],
      },
    },
    description:
      "Start of the date range to take the shift snapshot from, in local time at the work location (not converted to UTC)",
  },

  {
    displayName: "End Date Time",
    name: "createrostertemplate_b_end_date_time",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["createrostertemplate"],
      },
    },
    description:
      "End of the date range to take the shift snapshot from, in local time at the work location (not converted to UTC). Must not be before start_date_time, and the date range must not exceed one month and one day.",
  },

  {
    displayName: "Additional Fields",
    name: "fields_135",
    type: "collection",
    placeholder: "Add Field",
    default: {},
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["createrostertemplate"],
      },
    },
    options: [
      {
        displayName: "Description",
        name: "createrostertemplate_b_description",
        type: "string",
        default: "",
        description: "Description of the roster template",
      },
    ],
  },

  {
    displayName: "Organisation ID",
    name: "deleterostertemplate_p_organisation_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["deleterostertemplate"],
      },
    },
    description: "ID of the organisation",
  },

  {
    displayName: "ID",
    name: "deleterostertemplate_p_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["deleterostertemplate"],
      },
    },
    description: "ID of the roster template to delete",
  },

  {
    displayName: "Organisation ID",
    name: "getrostertemplatejobstatus_p_organisation_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getrostertemplatejobstatus"],
      },
    },
    description: "ID of the organisation",
  },

  {
    displayName: "Job ID",
    name: "getrostertemplatejobstatus_p_job_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getrostertemplatejobstatus"],
      },
    },
    description:
      "ID of the apply job, returned by the Apply Roster Template API",
  },

  {
    displayName: "Organisation ID",
    name: "getrostertemplates_p_organisation_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getrostertemplates"],
      },
    },
    description: "ID of the organisation",
  },

  {
    displayName: "Filters",
    name: "filters_136",
    type: "collection",
    placeholder: "Add Filter",
    default: {},
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getrostertemplates"],
      },
    },
    options: [
      {
        displayName: "Item Per Page",
        name: "getrostertemplates_q_item_per_page",
        type: "number",
        default: 0,
        description: "Number of items per page (Default: 20, Max: 100)",
      },
      {
        displayName: "Page Index",
        name: "getrostertemplates_q_page_index",
        type: "number",
        default: 0,
        description: "Current page index (Default: 1, Min: 1)",
      },
      {
        displayName: "View Mode",
        name: "getrostertemplates_q_view_mode",
        type: "options",
        default: "daily",
        options: [
          {
            name: "Daily",
            value: "daily",
          },
          {
            name: "Fortnightly",
            value: "fortnightly",
          },
          {
            name: "Four Weeks",
            value: "four_weeks",
          },
          {
            name: "Weekly",
            value: "weekly",
          },
        ],
        description:
          "If set, only templates whose period length matches the view mode are returned",
      },
    ],
  },
];
