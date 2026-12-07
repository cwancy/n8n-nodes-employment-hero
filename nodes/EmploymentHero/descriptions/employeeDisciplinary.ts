import type { INodeProperties } from "n8n-workflow";

const resource = "employeeDisciplinary";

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
        name: "Get Employee Disciplinaries",
        value: "getemployeedisciplinaries",
        action: "Get employee disciplinaries",
      },
    ],
    default: "getemployeedisciplinaries",
  },

  {
    displayName: "Organisation ID",
    name: "getemployeedisciplinaries_p_organisation_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getemployeedisciplinaries"],
      },
    },
    description: "The ID of the organisation",
  },

  {
    displayName: "Employee ID",
    name: "getemployeedisciplinaries_p_employee_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getemployeedisciplinaries"],
      },
    },
    description: "The UUID of the employee",
  },

  {
    displayName: "Filters",
    name: "filters_62",
    type: "collection",
    placeholder: "Add Filter",
    default: {},
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getemployeedisciplinaries"],
      },
    },
    options: [
      {
        displayName: "Item Per Page",
        name: "getemployeedisciplinaries_q_item_per_page",
        type: "number",
        default: 0,
        description:
          "Number of records per page. Must be between 1 and 100. Defaults to 10.",
      },
      {
        displayName: "Page Index",
        name: "getemployeedisciplinaries_q_page_index",
        type: "number",
        default: 0,
        description:
          "Page number to retrieve. Must be 1 or greater. Defaults to 1.",
      },
      {
        displayName: "Sort",
        name: "getemployeedisciplinaries_q_sort",
        type: "string",
        default: "",
        description:
          'Sort order for the results. Prefix a field name with "-" for descending order. Sortable fields: created_at, date_of_incident, status. Defaults to "-created_at".',
      },
    ],
  },
];
