import type { INodeProperties } from "n8n-workflow";

const resource = "disciplinarySummary";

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
        name: "Get Disciplinary Summary",
        value: "getdisciplinarysummary",
        action: "Get disciplinary summary",
      },
    ],
    default: "getdisciplinarysummary",
  },

  {
    displayName: "Organisation ID",
    name: "getdisciplinarysummary_p_organisation_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getdisciplinarysummary"],
      },
    },
    description: "The ID of the organisation",
  },

  {
    displayName: "Filters",
    name: "filters_40",
    type: "collection",
    placeholder: "Add Filter",
    default: {},
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getdisciplinarysummary"],
      },
    },
    options: [
      {
        displayName: "End Date",
        name: "getdisciplinarysummary_q_end_date",
        type: "string",
        default: "",
        description:
          "Required. The end date of the reporting period (YYYY-MM-DD). Required.",
      },
      {
        displayName: "Group By",
        name: "getdisciplinarysummary_q_group_by",
        type: "string",
        default: "",
        description:
          "One or more dimensions to group by. Accepted values: manager, work_location, entity, team. Pass a single string for a unified breakdown field, or a comma-separated list for per-dimension breakdown_by_ fields.",
      },
      {
        displayName: "Name",
        name: "getdisciplinarysummary_q_name",
        type: "string",
        default: "",
        description:
          "Filter results by a name substring across all group dimensions",
      },
      {
        displayName: "Name Filters",
        name: "getdisciplinarysummary_q_name_filters",
        type: "json",
        default: "{}",
        description:
          "Per-dimension name filters. Each key is a group_by dimension and its value is a name substring to filter by.",
      },
      {
        displayName: "Start Date",
        name: "getdisciplinarysummary_q_start_date",
        type: "string",
        default: "",
        description:
          "Required. The start date of the reporting period (YYYY-MM-DD). Required.",
      },
    ],
  },
];
