import type { INodeProperties } from "n8n-workflow";

const resource = "bankAccount";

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
        name: "Create Bank Account",
        value: "createbankaccount",
        action: "Create bank account",
      },
      {
        name: "Delete Bank Account",
        value: "deletebankaccount",
        action: "Delete bank account",
      },
      {
        name: "Get Bank Accounts V1",
        value: "getbankaccountsv1",
        action: "Get bank accounts V1",
      },
      {
        name: "Get Bank Accounts V2",
        value: "getbankaccountsv2",
        action: "Get bank accounts V2",
      },
      {
        name: "Update Bank Account",
        value: "updatebankaccount",
        action: "Update bank account",
      },
      {
        name: "Update Bank Split",
        value: "updatebanksplit",
        action: "Update bank split",
      },
    ],
    default: "createbankaccount",
  },

  {
    displayName: "Organisation ID",
    name: "createbankaccount_p_organisation_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["createbankaccount"],
      },
    },
    description: "The ID of the organisation",
  },

  {
    displayName: "Employee ID",
    name: "createbankaccount_p_employee_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["createbankaccount"],
      },
    },
    description: "The ID of the employee to add the bank account to",
  },

  {
    displayName: "Additional Fields",
    name: "fields_12",
    type: "collection",
    placeholder: "Add Field",
    default: {},
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["createbankaccount"],
      },
    },
    options: [
      {
        displayName: "Account Name",
        name: "createbankaccount_b_account_name",
        type: "string",
        default: "",
        description: "The name of the account",
      },
      {
        displayName: "Account Number",
        name: "createbankaccount_b_account_number",
        type: "string",
        default: "",
        description:
          "The account number. Required, except for cash_or_cheque accounts and Canadian cheque and other accounts. Spaces and hyphens are removed before validation. Must not duplicate another account of the same employee.",
      },
      {
        displayName: "Account Type",
        name: "createbankaccount_b_account_type",
        type: "options",
        default: "electronic",
        options: [
          {
            name: "Bpay (AU)",
            value: "bpay (AU)",
          },
          {
            name: "Cash Or Cheque",
            value: "cash_or_cheque",
          },
          {
            name: "Electronic",
            value: "electronic",
          },
        ],
        description: "The account type, in snake case. Defaults to electronic.",
      },
      {
        displayName: "Bank Address",
        name: "createbankaccount_b_bank_address",
        type: "string",
        default: "",
        description:
          "The address of the bank. Required for PH Global Teams employees, who are the only ones who can send it.",
      },
      {
        displayName: "Bank Name",
        name: "createbankaccount_b_bank_name",
        type: "string",
        default: "",
        description:
          "The name of the bank. VN and PH Global Teams employees only.",
      },
      {
        displayName: "Bank SWIFT BIC",
        name: "createbankaccount_b_bank_swift_bic",
        type: "string",
        default: "",
        description:
          "The SWIFT/BIC code of the bank, 8 to 11 characters. Required for PH Global Teams employees, who are the only ones who can send it.",
      },
      {
        displayName: "Branch Name",
        name: "createbankaccount_b_branch_name",
        type: "string",
        default: "",
        description:
          "The name of the bank branch. VN and PH Global Teams employees only.",
      },
      {
        displayName: "BSB",
        name: "createbankaccount_b_bsb",
        type: "string",
        default: "",
        description:
          "The bank identifier. Required, except for cash_or_cheque accounts.",
      },
      {
        displayName: "Currency",
        name: "createbankaccount_b_currency",
        type: "string",
        default: "",
        description:
          "The ISO 4217 currency code of the account, for example PHP. Required for PH Global Teams employees, who are the only ones who can send it.",
      },
      {
        displayName: "Institute Number",
        name: "createbankaccount_b_institute_number",
        type: "string",
        default: "",
        description:
          "The 3-digit institution number. Required for Canadian direct_deposit accounts. (Valid for Canada only).",
      },
      {
        displayName: "Lock Level",
        name: "createbankaccount_b_lock_level",
        type: "options",
        default: "employee",
        options: [
          {
            name: "Employee",
            value: "employee",
          },
          {
            name: "Organisation",
            value: "organisation",
          },
          {
            name: "System",
            value: "system",
          },
        ],
        description:
          "Who can edit the account. Defaults to employee on create; omitting it on update keeps the current value. Employees can set employee. Owners and admins can set employee or organisation. system requires permission to change the bank account type.",
      },
      {
        displayName: "Payment Method",
        name: "createbankaccount_b_payment_method",
        type: "options",
        default: "direct_deposit",
        options: [
          {
            name: "Cheque",
            value: "cheque",
          },
          {
            name: "Direct Deposit",
            value: "direct_deposit",
          },
          {
            name: "Other",
            value: "other",
          },
        ],
        description:
          "The payment method. Defaults to direct_deposit. A cheque account takes only account_name. An other account takes no account details. (Valid for Canada only).",
      },
      {
        displayName: "Roll Number",
        name: "createbankaccount_b_roll_number",
        type: "string",
        default: "",
        description:
          "The roll number of the account. UK only. (Valid for United Kingdom only).",
      },
      {
        displayName: "Statement Text",
        name: "createbankaccount_b_statement_text",
        type: "string",
        default: "",
        description:
          "The text that appears on bank statements. AU only. Required for Xero organisations, which allow letters, numbers and spaces only. For organisations not on Xero, the value is discarded. (Valid for Australia only).",
      },
      {
        displayName: "Transit Number",
        name: "createbankaccount_b_transit_number",
        type: "string",
        default: "",
        description:
          "The 5-digit transit number. Required for Canadian direct_deposit accounts. (Valid for Canada only).",
      },
    ],
  },

  {
    displayName: "Organisation ID",
    name: "deletebankaccount_p_organisation_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["deletebankaccount"],
      },
    },
    description: "The ID of the organisation",
  },

  {
    displayName: "Employee ID",
    name: "deletebankaccount_p_employee_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["deletebankaccount"],
      },
    },
    description: "The ID of the employee",
  },

  {
    displayName: "Bank Account ID",
    name: "deletebankaccount_p_bank_account_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["deletebankaccount"],
      },
    },
    description: "The ID of the bank account to delete",
  },

  {
    displayName: "Organisation ID",
    name: "getbankaccountsv1_p_organisation_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getbankaccountsv1"],
      },
    },
    description: "The Organisation ID to use in the request path",
  },

  {
    displayName: "Employee ID",
    name: "getbankaccountsv1_p_employee_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getbankaccountsv1"],
      },
    },
    description: "The Employee ID to use in the request path",
  },

  {
    displayName: "Filters",
    name: "filters_13",
    type: "collection",
    placeholder: "Add Filter",
    default: {},
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getbankaccountsv1"],
      },
    },
    options: [
      {
        displayName: "Item Per Page",
        name: "getbankaccountsv1_q_item_per_page",
        type: "number",
        default: 0,
        description: "Number of results to return per page",
      },
      {
        displayName: "Page Index",
        name: "getbankaccountsv1_q_page_index",
        type: "number",
        default: 0,
        description: "Page of results to return, starting at 1",
      },
    ],
  },

  {
    displayName: "Organisation ID",
    name: "getbankaccountsv2_p_organisation_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getbankaccountsv2"],
      },
    },
    description: "The ID of the organisation to retrieve",
  },

  {
    displayName: "Employee ID",
    name: "getbankaccountsv2_p_employee_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getbankaccountsv2"],
      },
    },
    description: "The ID of the employee to retrieve",
  },

  {
    displayName: "Filters",
    name: "filters_14",
    type: "collection",
    placeholder: "Add Filter",
    default: {},
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getbankaccountsv2"],
      },
    },
    options: [
      {
        displayName: "Item Per Page",
        name: "getbankaccountsv2_q_item_per_page",
        type: "number",
        default: 0,
        description: "Number of items per page (Default: 20, Max: 100)",
      },
      {
        displayName: "Page Index",
        name: "getbankaccountsv2_q_page_index",
        type: "number",
        default: 0,
        description: "Current page index (Default: 1, Min: 1)",
      },
    ],
  },

  {
    displayName: "Organisation ID",
    name: "updatebankaccount_p_organisation_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["updatebankaccount"],
      },
    },
    description: "The ID of the organisation",
  },

  {
    displayName: "Employee ID",
    name: "updatebankaccount_p_employee_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["updatebankaccount"],
      },
    },
    description: "The ID of the employee",
  },

  {
    displayName: "Bank Account ID",
    name: "updatebankaccount_p_bank_account_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["updatebankaccount"],
      },
    },
    description: "The ID of the bank account to update",
  },

  {
    displayName: "Update Fields",
    name: "fields_15",
    type: "collection",
    placeholder: "Add Field",
    default: {},
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["updatebankaccount"],
      },
    },
    options: [
      {
        displayName: "Account Name",
        name: "updatebankaccount_b_account_name",
        type: "string",
        default: "",
        description: "The name of the account",
      },
      {
        displayName: "Account Number",
        name: "updatebankaccount_b_account_number",
        type: "string",
        default: "",
        description:
          "The account number. Required, except for cash_or_cheque accounts and Canadian cheque and other accounts. Spaces and hyphens are removed before validation. Must not duplicate another account of the same employee.",
      },
      {
        displayName: "Account Type",
        name: "updatebankaccount_b_account_type",
        type: "options",
        default: "electronic",
        options: [
          {
            name: "Bpay (AU)",
            value: "bpay (AU)",
          },
          {
            name: "Cash Or Cheque",
            value: "cash_or_cheque",
          },
          {
            name: "Electronic",
            value: "electronic",
          },
        ],
        description: "The account type, in snake case. Defaults to electronic.",
      },
      {
        displayName: "Bank Address",
        name: "updatebankaccount_b_bank_address",
        type: "string",
        default: "",
        description:
          "The address of the bank. Required for PH Global Teams employees, who are the only ones who can send it.",
      },
      {
        displayName: "Bank Name",
        name: "updatebankaccount_b_bank_name",
        type: "string",
        default: "",
        description:
          "The name of the bank. VN and PH Global Teams employees only.",
      },
      {
        displayName: "Bank SWIFT BIC",
        name: "updatebankaccount_b_bank_swift_bic",
        type: "string",
        default: "",
        description:
          "The SWIFT/BIC code of the bank, 8 to 11 characters. Required for PH Global Teams employees, who are the only ones who can send it.",
      },
      {
        displayName: "Branch Name",
        name: "updatebankaccount_b_branch_name",
        type: "string",
        default: "",
        description:
          "The name of the bank branch. VN and PH Global Teams employees only.",
      },
      {
        displayName: "BSB",
        name: "updatebankaccount_b_bsb",
        type: "string",
        default: "",
        description:
          "The bank identifier. Required, except for cash_or_cheque accounts.",
      },
      {
        displayName: "Currency",
        name: "updatebankaccount_b_currency",
        type: "string",
        default: "",
        description:
          "The ISO 4217 currency code of the account, for example PHP. Required for PH Global Teams employees, who are the only ones who can send it.",
      },
      {
        displayName: "Institute Number",
        name: "updatebankaccount_b_institute_number",
        type: "string",
        default: "",
        description:
          "The 3-digit institution number. Required for Canadian direct_deposit accounts. (Valid for Canada only).",
      },
      {
        displayName: "Lock Level",
        name: "updatebankaccount_b_lock_level",
        type: "options",
        default: "employee",
        options: [
          {
            name: "Employee",
            value: "employee",
          },
          {
            name: "Organisation",
            value: "organisation",
          },
          {
            name: "System",
            value: "system",
          },
        ],
        description:
          "Who can edit the account. Defaults to employee on create; omitting it on update keeps the current value. Employees can set employee. Owners and admins can set employee or organisation. system requires permission to change the bank account type.",
      },
      {
        displayName: "Payment Method",
        name: "updatebankaccount_b_payment_method",
        type: "options",
        default: "direct_deposit",
        options: [
          {
            name: "Cheque",
            value: "cheque",
          },
          {
            name: "Direct Deposit",
            value: "direct_deposit",
          },
          {
            name: "Other",
            value: "other",
          },
        ],
        description:
          "The payment method. Defaults to direct_deposit. A cheque account takes only account_name. An other account takes no account details. (Valid for Canada only).",
      },
      {
        displayName: "Roll Number",
        name: "updatebankaccount_b_roll_number",
        type: "string",
        default: "",
        description:
          "The roll number of the account. UK only. (Valid for United Kingdom only).",
      },
      {
        displayName: "Statement Text",
        name: "updatebankaccount_b_statement_text",
        type: "string",
        default: "",
        description:
          "The text that appears on bank statements. AU only. Required for Xero organisations, which allow letters, numbers and spaces only. For organisations not on Xero, the value is discarded. (Valid for Australia only).",
      },
      {
        displayName: "Transit Number",
        name: "updatebankaccount_b_transit_number",
        type: "string",
        default: "",
        description:
          "The 5-digit transit number. Required for Canadian direct_deposit accounts. (Valid for Canada only).",
      },
    ],
  },

  {
    displayName: "Organisation ID",
    name: "updatebanksplit_p_organisation_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["updatebanksplit"],
      },
    },
    description: "The ID of the organisation",
  },

  {
    displayName: "Employee ID",
    name: "updatebanksplit_p_employee_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["updatebanksplit"],
      },
    },
    description: "The ID of the employee",
  },

  {
    displayName: "Bank Split Type",
    name: "updatebanksplit_b_bank_split_type",
    type: "options",
    required: true,
    default: "percentage",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["updatebanksplit"],
      },
    },
    options: [
      {
        name: "Fixed Amount",
        value: "fixed_amount",
      },
      {
        name: "Percentage",
        value: "percentage",
      },
    ],
    description:
      "The split type. percentage gives each account a share of the pay. fixed_amount gives each account a fixed amount.",
  },

  {
    displayName: "Bank Accounts",
    name: "updatebanksplit_b_bank_accounts",
    type: "json",
    required: true,
    default: "{}",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["updatebanksplit"],
      },
    },
    description:
      "The amount for every non-primary bank account. List each non-primary account exactly once, and do not include the primary account.",
  },
];
