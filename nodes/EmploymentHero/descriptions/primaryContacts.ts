import type { INodeProperties } from "n8n-workflow";

const resource = "primaryContacts";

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
        name: "Get Primary Contacts",
        value: "getprimarycontacts",
        action: "Get primary contacts",
      },
      {
        name: "Update Primary Contacts",
        value: "updateprimarycontacts",
        action: "Update primary contacts",
      },
    ],
    default: "getprimarycontacts",
  },

  {
    displayName: "Organisation ID",
    name: "getprimarycontacts_p_organisation_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getprimarycontacts"],
      },
    },
    description: "The ID of the business",
  },

  {
    displayName: "Organisation ID",
    name: "updateprimarycontacts_p_organisation_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["updateprimarycontacts"],
      },
    },
    description: "The ID of the business",
  },

  {
    displayName: "Update Fields",
    name: "fields_130",
    type: "collection",
    placeholder: "Add Field",
    default: {},
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["updateprimarycontacts"],
      },
    },
    options: [
      {
        displayName: "HR Champion Emails",
        name: "updateprimarycontacts_b_hr_champion_emails",
        type: "json",
        default: "[]",
        description: "HR manager email addresses. Each value must be an email.",
      },
      {
        displayName: "Payroll Admin Emails",
        name: "updateprimarycontacts_b_payroll_admin_emails",
        type: "json",
        default: "[]",
        description:
          "Payroll admin email addresses. Each value must be an email.",
      },
      {
        displayName: "Superannuation Admins",
        name: "updateprimarycontacts_b_superannuation_admins",
        type: "json",
        default: "[]",
        description:
          "UUIDs of the active employees who are superannuation admins",
      },
      {
        displayName: "Worksafe Assignees",
        name: "updateprimarycontacts_b_worksafe_assignees",
        type: "json",
        default: "[]",
        description: "UUIDs of the active employees who are safety contacts",
      },
    ],
  },
];
