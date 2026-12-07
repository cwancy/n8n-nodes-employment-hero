import type { INodeProperties } from "n8n-workflow";

const resource = "surveyTemplate";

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
        name: "Create Survey Template",
        value: "createsurveytemplate",
        action: "Create survey template",
      },
      {
        name: "Delete Survey Template",
        value: "deletesurveytemplate",
        action: "Delete survey template",
      },
      {
        name: "Get Survey Template",
        value: "getsurveytemplate",
        action: "Get survey template",
      },
      {
        name: "Get Survey Templates",
        value: "getsurveytemplates",
        action: "Get survey templates",
      },
      {
        name: "Update Survey Template",
        value: "updatesurveytemplate",
        action: "Update survey template",
      },
    ],
    default: "createsurveytemplate",
  },

  {
    displayName: "Organisation ID",
    name: "createsurveytemplate_p_organisation_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["createsurveytemplate"],
      },
    },
    description: "The ID of the organisation",
  },

  {
    displayName: "Name",
    name: "createsurveytemplate_b_name",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["createsurveytemplate"],
      },
    },
    description: "The name of the survey template",
  },

  {
    displayName: "Questions",
    name: "createsurveytemplate_b_questions",
    type: "json",
    required: true,
    default: "{}",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["createsurveytemplate"],
      },
    },
    description:
      "The questions of the survey template. At least one question is required.",
  },

  {
    displayName: "Organisation ID",
    name: "deletesurveytemplate_p_organisation_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["deletesurveytemplate"],
      },
    },
    description: "The ID of the organisation",
  },

  {
    displayName: "Template ID",
    name: "deletesurveytemplate_p_template_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["deletesurveytemplate"],
      },
    },
    description:
      "The ID of the survey template to delete. System templates cannot be deleted.",
  },

  {
    displayName: "Organisation ID",
    name: "getsurveytemplate_p_organisation_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getsurveytemplate"],
      },
    },
    description: "The ID of the organisation",
  },

  {
    displayName: "Template ID",
    name: "getsurveytemplate_p_template_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getsurveytemplate"],
      },
    },
    description: "The ID of the survey template",
  },

  {
    displayName: "Organisation ID",
    name: "getsurveytemplates_p_organisation_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getsurveytemplates"],
      },
    },
    description: "The ID of the organisation",
  },

  {
    displayName: "Filters",
    name: "filters_143",
    type: "collection",
    placeholder: "Add Filter",
    default: {},
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getsurveytemplates"],
      },
    },
    options: [
      {
        displayName: "Item Per Page",
        name: "getsurveytemplates_q_item_per_page",
        type: "number",
        default: 0,
        description: "Number of items per page (Default: 20, Max: 100)",
      },
      {
        displayName: "Page Index",
        name: "getsurveytemplates_q_page_index",
        type: "number",
        default: 0,
        description: "Current page index (Default: 1, Min: 1)",
      },
    ],
  },

  {
    displayName: "Organisation ID",
    name: "updatesurveytemplate_p_organisation_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["updatesurveytemplate"],
      },
    },
    description: "The ID of the organisation",
  },

  {
    displayName: "Template ID",
    name: "updatesurveytemplate_p_template_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["updatesurveytemplate"],
      },
    },
    description:
      "The ID of the survey template to update. System templates cannot be updated.",
  },

  {
    displayName: "Update Fields",
    name: "fields_144",
    type: "collection",
    placeholder: "Add Field",
    default: {},
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["updatesurveytemplate"],
      },
    },
    options: [
      {
        displayName: "Name",
        name: "updatesurveytemplate_b_name",
        type: "string",
        default: "",
        description: "The name of the survey template",
      },
      {
        displayName: "Questions",
        name: "updatesurveytemplate_b_questions",
        type: "json",
        default: "{}",
        description:
          "The questions of the survey template. At least one question is required.",
      },
    ],
  },
];
