import type { INodeProperties } from "n8n-workflow";

const resource = "customSurvey";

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
        name: "Archive Survey",
        value: "archivesurvey",
        action: "Archive survey",
      },
      {
        name: "Create Survey",
        value: "createsurvey",
        action: "Create survey",
      },
      {
        name: "Delete Survey",
        value: "deletesurvey",
        action: "Delete survey",
      },
      {
        name: "Get Survey",
        value: "getsurvey",
        action: "Get survey",
      },
      {
        name: "Get Survey Responses",
        value: "getsurveyresponses",
        action: "Get survey responses",
      },
      {
        name: "Get Survey Results",
        value: "getsurveyresults",
        action: "Get survey results",
      },
      {
        name: "Get Surveys",
        value: "getsurveys",
        action: "Get surveys",
      },
      {
        name: "Publish Survey",
        value: "publishsurvey",
        action: "Publish survey",
      },
      {
        name: "Update Survey",
        value: "updatesurvey",
        action: "Update survey",
      },
    ],
    default: "archivesurvey",
  },

  {
    displayName: "Organisation ID",
    name: "archivesurvey_p_organisation_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["archivesurvey"],
      },
    },
    description: "The ID of the organisation",
  },

  {
    displayName: "Survey ID",
    name: "archivesurvey_p_survey_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["archivesurvey"],
      },
    },
    description: "The ID of the survey",
  },

  {
    displayName: "Organisation ID",
    name: "createsurvey_p_organisation_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["createsurvey"],
      },
    },
    description: "The ID of the organisation",
  },

  {
    displayName: "Name",
    name: "createsurvey_b_name",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["createsurvey"],
      },
    },
    description: "The name of the survey. Cannot be blank.",
  },

  {
    displayName: "Additional Fields",
    name: "fields_33",
    type: "collection",
    placeholder: "Add Field",
    default: {},
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["createsurvey"],
      },
    },
    options: [
      {
        displayName: "End At",
        name: "createsurvey_b_end_at",
        type: "string",
        default: "",
        description:
          "When the survey ends, in RFC 3339 format. Must be at least one hour after the start.",
      },
      {
        displayName: "Is Anonymous",
        name: "createsurvey_b_is_anonymous",
        type: "boolean",
        default: false,
        description:
          "Whether responses are anonymous. Defaults to false on create.",
      },
      {
        displayName: "Participants",
        name: "createsurvey_b_participants",
        type: "json",
        default: "{}",
        description: "Who the survey is sent to",
      },
      {
        displayName: "Publish",
        name: "createsurvey_b_publish",
        type: "boolean",
        default: false,
        description:
          "Whether to publish the survey as soon as it is created, and notify its participants. Requires at least one question and one participant. If start_at is in the future, the survey is created as pending and starts then. Defaults to false, which creates a draft.",
      },
      {
        displayName: "Questions",
        name: "createsurvey_b_questions",
        type: "json",
        default: "{}",
        description:
          "The questions of the survey, in display order. On update, the list replaces the existing questions.",
      },
      {
        displayName: "Start At",
        name: "createsurvey_b_start_at",
        type: "string",
        default: "",
        description:
          "When the survey starts, in RFC 3339 format, for example 2027-06-01T00:00:00Z",
      },
      {
        displayName: "Template ID",
        name: "createsurvey_b_template_id",
        type: "string",
        default: "",
        description: "The ID of a survey template to start from",
      },
    ],
  },

  {
    displayName: "Organisation ID",
    name: "deletesurvey_p_organisation_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["deletesurvey"],
      },
    },
    description: "The ID of the organisation",
  },

  {
    displayName: "Survey ID",
    name: "deletesurvey_p_survey_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["deletesurvey"],
      },
    },
    description: "The ID of the survey",
  },

  {
    displayName: "Organisation ID",
    name: "getsurvey_p_organisation_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getsurvey"],
      },
    },
    description: "The ID of the organisation",
  },

  {
    displayName: "Survey ID",
    name: "getsurvey_p_survey_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getsurvey"],
      },
    },
    description: "The ID of the survey",
  },

  {
    displayName: "Organisation ID",
    name: "getsurveyresponses_p_organisation_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getsurveyresponses"],
      },
    },
    description: "The ID of the organisation",
  },

  {
    displayName: "Survey ID",
    name: "getsurveyresponses_p_survey_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getsurveyresponses"],
      },
    },
    description: "The ID of the survey",
  },

  {
    displayName: "Filters",
    name: "filters_34",
    type: "collection",
    placeholder: "Add Filter",
    default: {},
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getsurveyresponses"],
      },
    },
    options: [
      {
        displayName: "Item Per Page",
        name: "getsurveyresponses_q_item_per_page",
        type: "number",
        default: 0,
        description: "Number of items per page (Default: 20, Max: 100)",
      },
      {
        displayName: "Page Index",
        name: "getsurveyresponses_q_page_index",
        type: "number",
        default: 0,
        description: "Current page index (Default: 1, Min: 1)",
      },
    ],
  },

  {
    displayName: "Organisation ID",
    name: "getsurveyresults_p_organisation_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getsurveyresults"],
      },
    },
    description: "The ID of the organisation",
  },

  {
    displayName: "Survey ID",
    name: "getsurveyresults_p_survey_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getsurveyresults"],
      },
    },
    description: "The ID of the survey",
  },

  {
    displayName: "Organisation ID",
    name: "getsurveys_p_organisation_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getsurveys"],
      },
    },
    description: "The ID of the organisation",
  },

  {
    displayName: "Filters",
    name: "filters_35",
    type: "collection",
    placeholder: "Add Filter",
    default: {},
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getsurveys"],
      },
    },
    options: [
      {
        displayName: "Item Per Page",
        name: "getsurveys_q_item_per_page",
        type: "number",
        default: 0,
        description: "Number of items per page (Default: 20, Max: 100)",
      },
      {
        displayName: "Page Index",
        name: "getsurveys_q_page_index",
        type: "number",
        default: 0,
        description: "Current page index (Default: 1, Min: 1)",
      },
      {
        displayName: "Status",
        name: "getsurveys_q_status",
        type: "options",
        default: "draft",
        options: [
          {
            name: "Archived",
            value: "archived",
          },
          {
            name: "Draft",
            value: "draft",
          },
          {
            name: "Pending",
            value: "pending",
          },
          {
            name: "Published",
            value: "published",
          },
        ],
        description:
          "Only return surveys with this status. Omit to return surveys of every status.",
      },
    ],
  },

  {
    displayName: "Organisation ID",
    name: "publishsurvey_p_organisation_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["publishsurvey"],
      },
    },
    description: "The ID of the organisation",
  },

  {
    displayName: "Survey ID",
    name: "publishsurvey_p_survey_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["publishsurvey"],
      },
    },
    description: "The ID of the survey",
  },

  {
    displayName: "Organisation ID",
    name: "updatesurvey_p_organisation_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["updatesurvey"],
      },
    },
    description: "The ID of the organisation",
  },

  {
    displayName: "Survey ID",
    name: "updatesurvey_p_survey_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["updatesurvey"],
      },
    },
    description: "The ID of the survey",
  },

  {
    displayName: "Update Fields",
    name: "fields_36",
    type: "collection",
    placeholder: "Add Field",
    default: {},
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["updatesurvey"],
      },
    },
    options: [
      {
        displayName: "End At",
        name: "updatesurvey_b_end_at",
        type: "string",
        default: "",
        description:
          "When the survey ends, in RFC 3339 format. Must be at least one hour after the start.",
      },
      {
        displayName: "Is Anonymous",
        name: "updatesurvey_b_is_anonymous",
        type: "boolean",
        default: false,
        description:
          "Whether responses are anonymous. Defaults to false on create.",
      },
      {
        displayName: "Name",
        name: "updatesurvey_b_name",
        type: "string",
        default: "",
        description: "The name of the survey",
      },
      {
        displayName: "Participants",
        name: "updatesurvey_b_participants",
        type: "json",
        default: "{}",
        description: "Who the survey is sent to",
      },
      {
        displayName: "Questions",
        name: "updatesurvey_b_questions",
        type: "json",
        default: "{}",
        description:
          "The questions of the survey, in display order. On update, the list replaces the existing questions.",
      },
      {
        displayName: "Start At",
        name: "updatesurvey_b_start_at",
        type: "string",
        default: "",
        description:
          "When the survey starts, in RFC 3339 format, for example 2027-06-01T00:00:00Z",
      },
      {
        displayName: "Template ID",
        name: "updatesurvey_b_template_id",
        type: "string",
        default: "",
        description: "The ID of a survey template to start from",
      },
    ],
  },
];
