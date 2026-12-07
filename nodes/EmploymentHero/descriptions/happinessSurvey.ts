import type { INodeProperties } from "n8n-workflow";

const resource = "happinessSurvey";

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
        name: "Get Happiness Survey Answers",
        value: "gethappinesssurveyanswers",
        action: "Get happiness survey answers",
      },
      {
        name: "Get Happiness Survey Configuration",
        value: "gethappinesssurveyconfiguration",
        action: "Get happiness survey configuration",
      },
      {
        name: "Get Happiness Survey Period",
        value: "gethappinesssurveyperiod",
        action: "Get happiness survey period",
      },
      {
        name: "Get Happiness Survey Periods",
        value: "gethappinesssurveyperiods",
        action: "Get happiness survey periods",
      },
      {
        name: "Update Happiness Survey Configuration",
        value: "updatehappinesssurveyconfiguration",
        action: "Update happiness survey configuration",
      },
    ],
    default: "gethappinesssurveyanswers",
  },

  {
    displayName: "Organisation ID",
    name: "gethappinesssurveyanswers_p_organisation_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["gethappinesssurveyanswers"],
      },
    },
    description: "The ID of the organisation",
  },

  {
    displayName: "Survey Period ID",
    name: "gethappinesssurveyanswers_p_survey_period_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["gethappinesssurveyanswers"],
      },
    },
    description: "The ID of the survey period",
  },

  {
    displayName: "Filters",
    name: "filters_92",
    type: "collection",
    placeholder: "Add Filter",
    default: {},
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["gethappinesssurveyanswers"],
      },
    },
    options: [
      {
        displayName: "Item Per Page",
        name: "gethappinesssurveyanswers_q_item_per_page",
        type: "number",
        default: 0,
        description: "Number of items per page (Default: 20, Max: 100)",
      },
      {
        displayName: "Page Index",
        name: "gethappinesssurveyanswers_q_page_index",
        type: "number",
        default: 0,
        description: "Current page index (Default: 1, Min: 1)",
      },
    ],
  },

  {
    displayName: "Organisation ID",
    name: "gethappinesssurveyconfiguration_p_organisation_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["gethappinesssurveyconfiguration"],
      },
    },
    description: "The ID of the organisation",
  },

  {
    displayName: "Organisation ID",
    name: "gethappinesssurveyperiod_p_organisation_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["gethappinesssurveyperiod"],
      },
    },
    description: "The ID of the organisation",
  },

  {
    displayName: "Survey Period ID",
    name: "gethappinesssurveyperiod_p_survey_period_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["gethappinesssurveyperiod"],
      },
    },
    description: "The ID of the survey period",
  },

  {
    displayName: "Organisation ID",
    name: "gethappinesssurveyperiods_p_organisation_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["gethappinesssurveyperiods"],
      },
    },
    description: "The ID of the organisation",
  },

  {
    displayName: "Filters",
    name: "filters_93",
    type: "collection",
    placeholder: "Add Filter",
    default: {},
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["gethappinesssurveyperiods"],
      },
    },
    options: [
      {
        displayName: "End Date",
        name: "gethappinesssurveyperiods_q_end_date",
        type: "string",
        default: "",
        description:
          "Only return periods whose send date is on or before this date. Must be on or after start_date.",
      },
      {
        displayName: "Item Per Page",
        name: "gethappinesssurveyperiods_q_item_per_page",
        type: "number",
        default: 0,
        description: "Number of items per page (Default: 20, Max: 100)",
      },
      {
        displayName: "Page Index",
        name: "gethappinesssurveyperiods_q_page_index",
        type: "number",
        default: 0,
        description: "Current page index (Default: 1, Min: 1)",
      },
      {
        displayName: "Start Date",
        name: "gethappinesssurveyperiods_q_start_date",
        type: "string",
        default: "",
        description:
          "Only return periods whose send date is on or after this date",
      },
    ],
  },

  {
    displayName: "Organisation ID",
    name: "updatehappinesssurveyconfiguration_p_organisation_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["updatehappinesssurveyconfiguration"],
      },
    },
    description: "The ID of the organisation",
  },

  {
    displayName: "Update Fields",
    name: "fields_94",
    type: "collection",
    placeholder: "Add Field",
    default: {},
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["updatehappinesssurveyconfiguration"],
      },
    },
    options: [
      {
        displayName: "Frequency Type",
        name: "updatehappinesssurveyconfiguration_b_frequency_type",
        type: "options",
        default: "weekly",
        options: [
          {
            name: "Fortnightly",
            value: "fortnightly",
          },
          {
            name: "Monthly",
            value: "monthly",
          },
          {
            name: "Quarterly",
            value: "quarterly",
          },
          {
            name: "Weekly",
            value: "weekly",
          },
        ],
        description:
          "How often the survey is sent. Required when no survey exists yet. If omitted, the existing frequency is kept.",
      },
      {
        displayName: "Send Date",
        name: "updatehappinesssurveyconfiguration_b_send_date",
        type: "string",
        default: "",
        description:
          "Cannot be in the past. Required when no survey exists yet.",
      },
      {
        displayName: "Status",
        name: "updatehappinesssurveyconfiguration_b_status",
        type: "options",
        default: "active",
        options: [
          {
            name: "Active",
            value: "active",
          },
          {
            name: "Off",
            value: "off",
          },
        ],
        description:
          "Active turns the survey on and it sends on its send date. Frequency, send date and duration must be set, or supplied in the same request.",
      },
      {
        displayName: "Survey Duration",
        name: "updatehappinesssurveyconfiguration_b_survey_duration",
        type: "number",
        default: 0,
        description:
          "Whole number of days the survey stays open, 1 or more. Cannot exceed 6 days for weekly, 13 for fortnightly, 27 for monthly or 90 for quarterly, checked against the new frequency_type if supplied, otherwise the current one. Required when no survey exists yet.",
      },
    ],
  },
];
