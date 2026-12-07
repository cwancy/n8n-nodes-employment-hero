import type { INodeProperties } from "n8n-workflow";

const resource = "employee";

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
        name: "Delete Employee",
        value: "deleteemployee",
        action: "Delete employee",
      },
      {
        name: "Get Employee",
        value: "getemployee",
        action: "Get employee",
      },
      {
        name: "Get Employees",
        value: "getemployees",
        action: "Get employees",
      },
      {
        name: "Polling Onboard Employee",
        value: "pollingonboardemployee",
        action: "Polling onboard employee",
      },
      {
        name: "Polling Onboard Result",
        value: "pollingonboardresult",
        action: "Polling onboard result",
      },
      {
        name: "Quick Add A Contractor",
        value: "quickaddacontractor",
        action: "Quick add a contractor",
      },
      {
        name: "Quick Add An Employee",
        value: "quickaddanemployee",
        action: "Quick add an employee",
      },
      {
        name: "Update Contractor Details",
        value: "updatecontractordetails",
        action: "Update contractor details",
      },
      {
        name: "Update Employment Details",
        value: "updateemploymentdetails",
        action: "Update employment details",
      },
      {
        name: "Update Personal Details",
        value: "updatepersonaldetails",
        action: "Update personal details",
      },
    ],
    default: "deleteemployee",
  },

  {
    displayName: "Organisation ID",
    name: "deleteemployee_p_organisation_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["deleteemployee"],
      },
    },
    description: "The ID of the organisation to retrieve",
  },

  {
    displayName: "Employee ID",
    name: "deleteemployee_p_employee_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["deleteemployee"],
      },
    },
    description: "The ID of the employee to retrieve",
  },

  {
    displayName: "Organisation ID",
    name: "getemployee_p_organisation_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getemployee"],
      },
    },
    description: "The ID of the organisation to retrieve",
  },

  {
    displayName: "ID",
    name: "getemployee_p_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getemployee"],
      },
    },
    description: "The ID of the employee to retrieve",
  },

  {
    displayName: "Organisation ID",
    name: "getemployees_p_organisation_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getemployees"],
      },
    },
    description: "The ID of the organisation to get employees",
  },

  {
    displayName: "Filters",
    name: "filters_47",
    type: "collection",
    placeholder: "Add Filter",
    default: {},
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getemployees"],
      },
    },
    options: [
      {
        displayName: "Department IDs",
        name: "getemployees_q_department_ids",
        type: "json",
        default: "[]",
        description: "Filter by department UUIDs",
      },
      {
        displayName: "Employee Status",
        name: "getemployees_q_employee_status",
        type: "multiOptions",
        default: [],
        options: [
          {
            name: "Active",
            value: "active",
          },
          {
            name: "Expired",
            value: "expired",
          },
          {
            name: "Offboarding",
            value: "offboarding",
          },
          {
            name: "Pending",
            value: "pending",
          },
          {
            name: "Terminated",
            value: "terminated",
          },
        ],
        description:
          "Filter by employee status. Multiple values can be provided.",
      },
      {
        displayName: "Employing Entity IDs",
        name: "getemployees_q_employing_entity_ids",
        type: "json",
        default: "[]",
        description: "Filter by employing entity UUIDs",
      },
      {
        displayName: "Item Per Page",
        name: "getemployees_q_item_per_page",
        type: "number",
        default: 0,
        description: "Number of items per page (Default: 20, Max: 100)",
      },
      {
        displayName: "Member Type",
        name: "getemployees_q_member_type",
        type: "string",
        default: "",
        description:
          "Optional filter: employee or contractor; omit to get both",
      },
      {
        displayName: "Page Index",
        name: "getemployees_q_page_index",
        type: "number",
        default: 0,
        description: "Current page index (Default: 1, Min: 1)",
      },
      {
        displayName: "Team IDs",
        name: "getemployees_q_team_ids",
        type: "json",
        default: "[]",
        description: "Filter by team UUIDs",
      },
      {
        displayName: "Updated Since",
        name: "getemployees_q_updated_since",
        type: "string",
        default: "",
        description:
          "Only return employees whose record changed after this ISO 8601 datetime, for example 2026-10-20T10:30:00Z",
      },
      {
        displayName: "Work Location IDs",
        name: "getemployees_q_work_location_ids",
        type: "json",
        default: "[]",
        description: "Filter by work location UUIDs",
      },
    ],
  },

  {
    displayName: "Organisation ID",
    name: "pollingonboardemployee_p_organisation_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["pollingonboardemployee"],
      },
    },
    description: "The ID of the organisation",
  },

  {
    displayName: "User Attributes",
    name: "pollingonboardemployee_b_user_attributes",
    type: "json",
    required: true,
    default: "{}",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["pollingonboardemployee"],
      },
    },
    description: "User account attributes for the employee",
  },

  {
    displayName: "First Name",
    name: "pollingonboardemployee_b_first_name",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["pollingonboardemployee"],
      },
    },
    description: "Employee first name",
  },

  {
    displayName: "Last Name",
    name: "pollingonboardemployee_b_last_name",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["pollingonboardemployee"],
      },
    },
    description: "Employee last name",
  },

  {
    displayName: "Full Legal Name",
    name: "pollingonboardemployee_b_full_legal_name",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["pollingonboardemployee"],
      },
    },
    description:
      "Employee full legal name as it appears on official documents. (Valid for Singapore, Malaysia only).",
  },

  {
    displayName: "Employment Type",
    name: "pollingonboardemployee_b_employment_type",
    type: "options",
    required: true,
    default: "Full-time (AU, SG, NZ, UK, CA)",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["pollingonboardemployee"],
      },
    },
    options: [
      {
        name: "Casual (AU, SG, NZ, UK, CA)",
        value: "Casual (AU, SG, NZ, UK, CA)",
      },
      {
        name: "Consultant (CA)",
        value: "Consultant (CA)",
      },
      {
        name: "Contract (MY)",
        value: "Contract (MY)",
      },
      {
        name: "Full-Time (AU, SG, NZ, UK, CA)",
        value: "Full-time (AU, SG, NZ, UK, CA)",
      },
      {
        name: "Intern (CA)",
        value: "Intern (CA)",
      },
      {
        name: "Interns (MY)",
        value: "Interns (MY)",
      },
      {
        name: "Management (MY)",
        value: "Management (MY)",
      },
      {
        name: "Other (CA)",
        value: "Other (CA)",
      },
      {
        name: "Others (MY)",
        value: "Others (MY)",
      },
      {
        name: "Part-Time",
        value: "Part-time",
      },
      {
        name: "Permanent (MY)",
        value: "Permanent (MY)",
      },
      {
        name: "Seasonal (CA)",
        value: "Seasonal (CA)",
      },
      {
        name: "Volunteer (CA)",
        value: "Volunteer (CA)",
      },
    ],
    description: "Type of employment",
  },

  {
    displayName: "Start Date",
    name: "pollingonboardemployee_b_start_date",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["pollingonboardemployee"],
      },
    },
    description: "Start date in YYYY-MM-DD format",
  },

  {
    displayName: "Job Title",
    name: "pollingonboardemployee_b_job_title",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["pollingonboardemployee"],
      },
    },
    description: "Employee job title",
  },

  {
    displayName: "Current Salary Version Currency",
    name: "pollingonboardemployee_b_current_salary_version_currency",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["pollingonboardemployee"],
      },
    },
    description: "Currency for salary (e.g., AUD, NZD, GBP, CAD, SGD, MYR)",
  },

  {
    displayName: "Salary",
    name: "pollingonboardemployee_b_salary",
    type: "number",
    required: true,
    default: 0,
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["pollingonboardemployee"],
      },
    },
    description: "Employee salary amount",
  },

  {
    displayName: "Roster",
    name: "pollingonboardemployee_b_roster",
    type: "options",
    required: true,
    default: "Annum",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["pollingonboardemployee"],
      },
    },
    options: [
      {
        name: "Annum",
        value: "Annum",
      },
      {
        name: "Day",
        value: "Day",
      },
      {
        name: "Fortnight",
        value: "Fortnight",
      },
      {
        name: "Hour",
        value: "Hour",
      },
      {
        name: "Month",
        value: "Month",
      },
    ],
    description: "Salary roster period",
  },

  {
    displayName: "Vacation Pay Percentage",
    name: "pollingonboardemployee_b_vacation_pay_percentage",
    type: "number",
    required: true,
    default: 0,
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["pollingonboardemployee"],
      },
    },
    description:
      "Vacation pay percentage (0.01 to 100.00) (Valid for Canada only)",
  },

  {
    displayName: "Vacation Pay Method",
    name: "pollingonboardemployee_b_vacation_pay_method",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["pollingonboardemployee"],
      },
    },
    description: "Vacation pay method (Valid for Canada only)",
  },

  {
    displayName: "Kiwi Saver Attributes",
    name: "pollingonboardemployee_b_kiwi_saver_attributes",
    type: "json",
    required: true,
    default: "{}",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["pollingonboardemployee"],
      },
    },
    description:
      "KiwiSaver attributes (New Zealand only). (Valid for New Zealand only).",
  },

  {
    displayName: "My NRIC Details",
    name: "pollingonboardemployee_b_my_nric_details",
    type: "json",
    required: true,
    default: "{}",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["pollingonboardemployee"],
      },
    },
    description:
      "Malaysian NRIC details (Malaysia only) (Valid for Malaysia only)",
  },

  {
    displayName: "NRIC Details",
    name: "pollingonboardemployee_b_nric_details",
    type: "json",
    required: true,
    default: "{}",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["pollingonboardemployee"],
      },
    },
    description:
      "NRIC (National Registration Identity Card) details (Singapore only). Required for Singapore. (Valid for Singapore only).",
  },

  {
    displayName: "Additional Fields",
    name: "fields_48",
    type: "collection",
    placeholder: "Add Field",
    default: {},
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["pollingonboardemployee"],
      },
    },
    options: [
      {
        displayName: "Anniversary Date",
        name: "pollingonboardemployee_b_anniversary_date",
        type: "string",
        default: "",
        description: "Anniversary Date in YYYY-MM-DD format",
      },
      {
        displayName: "Apply Rolled Up Holiday Pay",
        name: "pollingonboardemployee_b_apply_rolled_up_holiday_pay",
        type: "boolean",
        default: false,
        description:
          "Whether to apply rolled up holiday pay (Valid for United Kingdom only)",
      },
      {
        displayName: "Apprentice",
        name: "pollingonboardemployee_b_apprentice",
        type: "options",
        default: "not_an_apprentice",
        options: [
          {
            name: "An Apprentice",
            value: "an_apprentice",
          },
          {
            name: "Not An Apprentice",
            value: "not_an_apprentice",
          },
        ],
        description: "Apprentice status (Valid for United Kingdom only)",
      },
      {
        displayName: "Automatically Pay Employee",
        name: "pollingonboardemployee_b_automatically_pay_employee",
        type: "boolean",
        default: false,
        description: "Whether to automatically pay the employee",
      },
      {
        displayName: "Award ID",
        name: "pollingonboardemployee_b_award_id",
        type: "string",
        default: "",
        description:
          "UUID of the award to assign to the employee. Must be provided together with classification_id. Use [Get Awards and Classifications](/award-classification/get-awards-and-classifications) to retrieve valid values. (Valid for Australia only).",
      },
      {
        displayName: "Classification ID",
        name: "pollingonboardemployee_b_classification_id",
        type: "string",
        default: "",
        description:
          "UUID of the classification to assign. Must be provided together with award_id. The classification must belong to the specified award. (Valid for Australia only).",
      },
      {
        displayName: "Clock Me In",
        name: "pollingonboardemployee_b_clock_me_in",
        type: "boolean",
        default: false,
        description: "Whether employee can clock in/out",
      },
      {
        displayName: "Code",
        name: "pollingonboardemployee_b_code",
        type: "string",
        default: "",
        description:
          "Employee code (Valid for United Kingdom, Singapore, Malaysia only)",
      },
      {
        displayName: "Contract Type",
        name: "pollingonboardemployee_b_contract_type",
        type: "options",
        default: "Fixed term",
        options: [
          {
            name: "Casual",
            value: "Casual",
          },
          {
            name: "Fixed Term",
            value: "Fixed term",
          },
          {
            name: "Maximum Term (AU)",
            value: "Maximum term (AU)",
          },
          {
            name: "Permanent",
            value: "Permanent",
          },
        ],
        description:
          "Type of employment contract (Valid for Australia, United Kingdom, New Zealand only)",
      },
      {
        displayName: "Cost Centre ID",
        name: "pollingonboardemployee_b_cost_centre_id",
        type: "string",
        default: "",
        description: "Primary cost centre ID",
      },
      {
        displayName: "Date Of Birth",
        name: "pollingonboardemployee_b_date_of_birth",
        type: "string",
        default: "",
        description: "Date of birth in YYYY-MM-DD format",
      },
      {
        displayName: "Days Per Week",
        name: "pollingonboardemployee_b_days_per_week",
        type: "number",
        default: 0,
        description: "Number of days worked per week",
      },
      {
        displayName: "Employee Paid Irregularly",
        name: "pollingonboardemployee_b_employee_paid_irregularly",
        type: "boolean",
        default: false,
        description:
          "Whether the employee is paid irregularly (Valid for United Kingdom only)",
      },
      {
        displayName: "Employee Portal Access Enabled",
        name: "pollingonboardemployee_b_employee_portal_access_enabled",
        type: "boolean",
        default: false,
        description: "Whether employee portal access is enabled",
      },
      {
        displayName: "Employing Entity ID",
        name: "pollingonboardemployee_b_employing_entity_id",
        type: "string",
        default: "",
        description: "ID of the employing entity",
      },
      {
        displayName: "Employment Detail",
        name: "pollingonboardemployee_b_employment_detail",
        type: "json",
        default: "{}",
        description: "Employment configuration details",
      },
      {
        displayName: "End Date",
        name: "pollingonboardemployee_b_end_date",
        type: "string",
        default: "",
        description:
          "End date in YYYY-MM-DD format. Required when contract_type is Fixed term or Maximum term (Australia only). (Valid for Australia, United Kingdom, New Zealand only).",
      },
      {
        displayName: "Full Time Equivalent Units",
        name: "pollingonboardemployee_b_full_time_equivalent_units",
        type: "number",
        default: 0,
        description: "Full-time equivalent units",
      },
      {
        displayName: "Hours Per Week",
        name: "pollingonboardemployee_b_hours_per_week",
        type: "number",
        default: 0,
        description: "Number of hours worked per week",
      },
      {
        displayName: "Industry Standard Job Title",
        name: "pollingonboardemployee_b_industry_standard_job_title",
        type: "string",
        default: "",
      },
      {
        displayName: "Leave Allowance Template ID",
        name: "pollingonboardemployee_b_leave_allowance_template_id",
        type: "string",
        default: "",
        description: "ID of the leave allowance template",
      },
      {
        displayName: "NWM NLW Eligibility",
        name: "pollingonboardemployee_b_nwm_nlw_eligibility",
        type: "options",
        default: "eligible_for_nwm",
        options: [
          {
            name: "Eligible For Nwm",
            value: "eligible_for_nwm",
          },
          {
            name: "Exempt From Nwm",
            value: "exempt_from_nwm",
          },
        ],
        description:
          "NWM (National Wage Minimum) / NLW (National Living Wage) eligibility (Valid for United Kingdom only)",
      },
      {
        displayName: "Override Template Rate",
        name: "pollingonboardemployee_b_override_template_rate",
        type: "boolean",
        default: false,
        description:
          "Whether the provided salary overrides the rate defined in the award template. Only applies when award_id and classification_id are set.",
      },
      {
        displayName: "Pay Category ID",
        name: "pollingonboardemployee_b_pay_category_id",
        type: "string",
        default: "",
        description:
          "Pay category ID. Required for Canada. Optional for United Kingdom. (Valid for United Kingdom, Canada only).",
      },
      {
        displayName: "Pay Schedule ID",
        name: "pollingonboardemployee_b_pay_schedule_id",
        type: "string",
        default: "",
        description:
          "Pay schedule ID. Required for Canada. Optional for United Kingdom. (Valid for United Kingdom, Canada only).",
      },
      {
        displayName: "Payroll Detail",
        name: "pollingonboardemployee_b_payroll_detail",
        type: "json",
        default: "{}",
        description: "Payroll detail information",
      },
      {
        displayName: "Primary Manager ID",
        name: "pollingonboardemployee_b_primary_manager_id",
        type: "string",
        default: "",
        description: "ID of the primary manager",
      },
      {
        displayName: "Probation Length",
        name: "pollingonboardemployee_b_probation_length",
        type: "number",
        default: 0,
        description: "Length of probation period",
      },
      {
        displayName: "Rolled Up Holiday Pay Percentage",
        name: "pollingonboardemployee_b_rolled_up_holiday_pay_percentage",
        type: "number",
        default: 0,
        description:
          "Rolled up holiday pay percentage (0.0 to 100.0) (Valid for United Kingdom only)",
      },
      {
        displayName: "Secondary Cost Centres List",
        name: "pollingonboardemployee_b_secondary_cost_centres_list",
        type: "string",
        default: "",
        description: "Secondary cost centres (comma-separated IDs)",
      },
      {
        displayName: "Secondary Manager ID",
        name: "pollingonboardemployee_b_secondary_manager_id",
        type: "string",
        default: "",
        description: "ID of the secondary manager",
      },
      {
        displayName: "Superannuation Amount",
        name: "pollingonboardemployee_b_superannuation_amount",
        type: "number",
        default: 0,
        description:
          "Superannuation contribution amount (Valid for Australia only)",
      },
      {
        displayName: "Sync With Payroll",
        name: "pollingonboardemployee_b_sync_with_payroll",
        type: "boolean",
        default: false,
        description: "Whether to sync with payroll system",
      },
      {
        displayName: "System Access Date",
        name: "pollingonboardemployee_b_system_access_date",
        type: "string",
        default: "",
        description: "System access date in YYYY-MM-DD format",
      },
      {
        displayName: "Teams",
        name: "pollingonboardemployee_b_teams",
        type: "json",
        default: "[]",
        description:
          "Array of team IDs the employee belongs to. Required for Singapore. Note: This field corresponds to 'Groups' in the Employment Hero UI.",
      },
      {
        displayName: "Termination Conditions",
        name: "pollingonboardemployee_b_termination_conditions",
        type: "string",
        default: "",
        description:
          "Free text describing the termination conditions of the contract. Only recorded when contract_type is Maximum term; ignored otherwise. Maximum 1000 characters. (Valid for Australia only).",
      },
      {
        displayName: "Timesheet Type",
        name: "pollingonboardemployee_b_timesheet_type",
        type: "number",
        default: 0,
        description: "Type of timesheet",
      },
      {
        displayName: "Trigger Onboarding Checklists",
        name: "pollingonboardemployee_b_trigger_onboarding_checklists",
        type: "boolean",
        default: false,
        description:
          "Whether to trigger onboarding checklists (Valid for Australia, United Kingdom, New Zealand only)",
      },
      {
        displayName: "Typical Work Day",
        name: "pollingonboardemployee_b_typical_work_day",
        type: "number",
        default: 0,
        description: "Typical work day duration",
      },
      {
        displayName: "Work Location",
        name: "pollingonboardemployee_b_work_location",
        type: "json",
        default: "{}",
        description: "Employee work location details",
      },
      {
        displayName: "Zero Hour Based",
        name: "pollingonboardemployee_b_zero_hour_based",
        type: "boolean",
        default: false,
        description: "Whether the employee is zero hour based",
      },
    ],
  },

  {
    displayName: "Organisation ID",
    name: "pollingonboardresult_p_organisation_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["pollingonboardresult"],
      },
    },
    description: "The ID of the organisation",
  },

  {
    displayName: "Filters",
    name: "filters_49",
    type: "collection",
    placeholder: "Add Filter",
    default: {},
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["pollingonboardresult"],
      },
    },
    options: [
      {
        displayName: "Polling Key",
        name: "pollingonboardresult_q_polling_key",
        type: "string",
        default: "",
        description:
          "Required. Polling key returned from the Polling Onboard Employee endpoint.",
      },
    ],
  },

  {
    displayName: "Organisation ID",
    name: "quickaddacontractor_p_organisation_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["quickaddacontractor"],
      },
    },
    description: "The ID of the organisation",
  },

  {
    displayName: "Trading Name",
    name: "quickaddacontractor_b_trading_name",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["quickaddacontractor"],
      },
    },
    description: "Trading name of the contractor's business. Cannot be blank.",
  },

  {
    displayName: "First Name",
    name: "quickaddacontractor_b_first_name",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["quickaddacontractor"],
      },
    },
    description: "Contractor's first name. Cannot be blank.",
  },

  {
    displayName: "Last Name",
    name: "quickaddacontractor_b_last_name",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["quickaddacontractor"],
      },
    },
    description: "Contractor's last name. Cannot be blank.",
  },

  {
    displayName: "Full Legal Name",
    name: "quickaddacontractor_b_full_legal_name",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["quickaddacontractor"],
      },
    },
    description:
      "Contractor's full legal name as it appears on official documents. (Valid for Singapore, Malaysia only).",
  },

  {
    displayName: "Email",
    name: "quickaddacontractor_b_email",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["quickaddacontractor"],
      },
    },
    description:
      "Contractor's email address. Must be a valid email format and unique within the organisation.",
  },

  {
    displayName: "Date Of Birth",
    name: "quickaddacontractor_b_date_of_birth",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["quickaddacontractor"],
      },
    },
    description: "Contractor's date of birth in YYYY-MM-DD format",
  },

  {
    displayName: "Additional Fields",
    name: "fields_50",
    type: "collection",
    placeholder: "Add Field",
    default: {},
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["quickaddacontractor"],
      },
    },
    options: [
      {
        displayName: "Business Detail",
        name: "quickaddacontractor_b_business_detail",
        type: "json",
        default: "{}",
        description: "Business registration details for the contractor",
      },
    ],
  },

  {
    displayName: "Organisation ID",
    name: "quickaddanemployee_p_organisation_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["quickaddanemployee"],
      },
    },
    description: "The ID of the organisation",
  },

  {
    displayName: "Employing Entity ID",
    name: "quickaddanemployee_b_employing_entity_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["quickaddanemployee"],
      },
    },
    description:
      "The ID of the employing entity. Must be a valid employing entity within the organisation.",
  },

  {
    displayName: "First Name",
    name: "quickaddanemployee_b_first_name",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["quickaddanemployee"],
      },
    },
    description: "Employee's first name. Cannot be blank.",
  },

  {
    displayName: "Last Name",
    name: "quickaddanemployee_b_last_name",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["quickaddanemployee"],
      },
    },
    description: "Employee's last name. Cannot be blank.",
  },

  {
    displayName: "Email",
    name: "quickaddanemployee_b_email",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["quickaddanemployee"],
      },
    },
    description:
      "Employee's email address. Must be a valid email format and unique within the organisation.",
  },

  {
    displayName: "Date Of Birth",
    name: "quickaddanemployee_b_date_of_birth",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["quickaddanemployee"],
      },
    },
    description: "Employee's date of birth in YYYY-MM-DD format",
  },

  {
    displayName: "Work Location",
    name: "quickaddanemployee_b_work_location",
    type: "json",
    required: true,
    default: "{}",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["quickaddanemployee"],
      },
    },
    description: "Work location details",
  },

  {
    displayName: "Additional Fields",
    name: "fields_51",
    type: "collection",
    placeholder: "Add Field",
    default: {},
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["quickaddanemployee"],
      },
    },
    options: [
      {
        displayName: "Full Legal Name",
        name: "quickaddanemployee_b_full_legal_name",
        type: "string",
        default: "",
        description:
          "Employee's full legal name as it appears on official documents. (Valid for Singapore, Malaysia only).",
      },
    ],
  },

  {
    displayName: "Organisation ID",
    name: "updatecontractordetails_p_organisation_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["updatecontractordetails"],
      },
    },
    description: "The ID of the organisation",
  },

  {
    displayName: "Employee ID",
    name: "updatecontractordetails_p_employee_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["updatecontractordetails"],
      },
    },
    description: "The ID of the contractor to update",
  },

  {
    displayName: "Update Fields",
    name: "fields_52",
    type: "collection",
    placeholder: "Add Field",
    default: {},
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["updatecontractordetails"],
      },
    },
    options: [
      {
        displayName: "ABN",
        name: "updatecontractordetails_b_abn",
        type: "string",
        default: "",
        description:
          "Australian Business Number. Must be a valid 11-digit ABN.",
      },
      {
        displayName: "Business Detail",
        name: "updatecontractordetails_b_business_detail",
        type: "json",
        default: "{}",
        description: "Business registration details",
      },
      {
        displayName: "Trading Name",
        name: "updatecontractordetails_b_trading_name",
        type: "string",
        default: "",
        description:
          "Contractor trading name. Required when provided but cannot be blank.",
      },
    ],
  },

  {
    displayName: "Organisation ID",
    name: "updateemploymentdetails_p_organisation_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["updateemploymentdetails"],
      },
    },
    description: "The ID of the organisation",
  },

  {
    displayName: "Employee ID",
    name: "updateemploymentdetails_p_employee_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["updateemploymentdetails"],
      },
    },
    description: "The ID of the employee to update",
  },

  {
    displayName: "Update Fields",
    name: "fields_53",
    type: "collection",
    placeholder: "Add Field",
    default: {},
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["updateemploymentdetails"],
      },
    },
    options: [
      {
        displayName: "Additional Cost Centre IDs",
        name: "updateemploymentdetails_b_additional_cost_centre_ids",
        type: "json",
        default: "{}",
        description: "Array of additional cost centre IDs",
      },
      {
        displayName: "Code",
        name: "updateemploymentdetails_b_code",
        type: "string",
        default: "",
        description: "Employee code/identifier",
      },
      {
        displayName: "Company Email",
        name: "updateemploymentdetails_b_company_email",
        type: "string",
        default: "",
        description: "Company email address",
      },
      {
        displayName: "Company Landline",
        name: "updateemploymentdetails_b_company_landline",
        type: "string",
        default: "",
        description: "Company landline number",
      },
      {
        displayName: "Company Mobile",
        name: "updateemploymentdetails_b_company_mobile",
        type: "string",
        default: "",
        description: "Company mobile number",
      },
      {
        displayName: "Cost Centre ID",
        name: "updateemploymentdetails_b_cost_centre_id",
        type: "string",
        default: "",
        description: "Primary cost centre ID",
      },
      {
        displayName: "Primary Manager ID",
        name: "updateemploymentdetails_b_primary_manager_id",
        type: "string",
        default: "",
        description: "Primary manager ID (updated asynchronously)",
      },
      {
        displayName: "Probation Length",
        name: "updateemploymentdetails_b_probation_length",
        type: "number",
        default: 0,
        description: "Probation period length in months",
      },
      {
        displayName: "Secondary Manager ID",
        name: "updateemploymentdetails_b_secondary_manager_id",
        type: "string",
        default: "",
        description: "Secondary manager ID (updated asynchronously)",
      },
      {
        displayName: "Start Date",
        name: "updateemploymentdetails_b_start_date",
        type: "string",
        default: "",
        description: "Employment start date (YYYY-MM-DD format)",
      },
      {
        displayName: "System Access Date",
        name: "updateemploymentdetails_b_system_access_date",
        type: "string",
        default: "",
        description: "System access start date (YYYY-MM-DD format)",
      },
      {
        displayName: "Team IDs",
        name: "updateemploymentdetails_b_team_ids",
        type: "json",
        default: "{}",
        description:
          "Array of team IDs Note: This field corresponds to 'Groups' in the Employment Hero UI",
      },
    ],
  },

  {
    displayName: "Organisation ID",
    name: "updatepersonaldetails_p_organisation_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["updatepersonaldetails"],
      },
    },
    description: "The ID of the organisation",
  },

  {
    displayName: "Employee ID",
    name: "updatepersonaldetails_p_employee_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["updatepersonaldetails"],
      },
    },
    description: "The ID of the employee to update",
  },

  {
    displayName: "Update Fields",
    name: "fields_54",
    type: "collection",
    placeholder: "Add Field",
    default: {},
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["updatepersonaldetails"],
      },
    },
    options: [
      {
        displayName: "Address Attributes",
        name: "updatepersonaldetails_b_address_attributes",
        type: "json",
        default: "{}",
        description: "Address information object",
      },
      {
        displayName: "Biography",
        name: "updatepersonaldetails_b_biography",
        type: "string",
        default: "",
        description: "Employee biography or description",
      },
      {
        displayName: "Date Of Birth",
        name: "updatepersonaldetails_b_date_of_birth",
        type: "string",
        default: "",
        description: "Date of birth in YYYY-MM-DD format",
      },
      {
        displayName: "Display Mobile In Staff Directory",
        name: "updatepersonaldetails_b_display_mobile_in_staff_directory",
        type: "boolean",
        default: false,
        description: "Whether to display mobile number in staff directory",
      },
      {
        displayName: "First Name",
        name: "updatepersonaldetails_b_first_name",
        type: "string",
        default: "",
        description: "Employee's first name",
      },
      {
        displayName: "Full Legal Name",
        name: "updatepersonaldetails_b_full_legal_name",
        type: "string",
        default: "",
        description: "Complete legal name (Valid for Singapore, Malaysia only)",
      },
      {
        displayName: "Gender",
        name: "updatepersonaldetails_b_gender",
        type: "options",
        default: "Male",
        options: [
          {
            name: "Female",
            value: "Female",
          },
          {
            name: "Male",
            value: "Male",
          },
          {
            name: "Non-Binary",
            value: "Non-binary",
          },
          {
            name: "Prefer Not to Say",
            value: "Prefer not to say",
          },
        ],
        description: "Employee's gender",
      },
      {
        displayName: "Home Phone",
        name: "updatepersonaldetails_b_home_phone",
        type: "string",
        default: "",
        description: "Home phone number",
      },
      {
        displayName: "Known As",
        name: "updatepersonaldetails_b_known_as",
        type: "string",
        default: "",
        description: "Preferred name or nickname",
      },
      {
        displayName: "Last Name",
        name: "updatepersonaldetails_b_last_name",
        type: "string",
        default: "",
        description: "Employee's last name",
      },
      {
        displayName: "Marital Status",
        name: "updatepersonaldetails_b_marital_status",
        type: "options",
        default: "Single",
        options: [
          {
            name: "Domestic Partnership",
            value: "Domestic Partnership",
          },
          {
            name: "In a Relationship",
            value: "In a Relationship",
          },
          {
            name: "Married",
            value: "Married",
          },
          {
            name: "Prefer Not to Say",
            value: "Prefer not to say",
          },
          {
            name: "Single",
            value: "Single",
          },
        ],
      },
      {
        displayName: "Middle Name",
        name: "updatepersonaldetails_b_middle_name",
        type: "string",
        default: "",
        description: "Employee's middle name",
      },
      {
        displayName: "Nationality",
        name: "updatepersonaldetails_b_nationality",
        type: "string",
        default: "",
        description: "Employee's nationality",
      },
      {
        displayName: "Personal Email",
        name: "updatepersonaldetails_b_personal_email",
        type: "string",
        default: "",
        description: "Personal email address",
      },
      {
        displayName: "Personal Mobile Number",
        name: "updatepersonaldetails_b_personal_mobile_number",
        type: "string",
        default: "",
        description: "Personal mobile phone number",
      },
      {
        displayName: "Pronouns",
        name: "updatepersonaldetails_b_pronouns",
        type: "options",
        default: "He/Him",
        options: [
          {
            name: "He/Him",
            value: "He/Him",
          },
          {
            name: "Other",
            value: "Other",
          },
          {
            name: "She/Her",
            value: "She/Her",
          },
          {
            name: "They/Them",
            value: "They/Them",
          },
        ],
        description: "Employee's preferred pronouns",
      },
      {
        displayName: "Title",
        name: "updatepersonaldetails_b_title",
        type: "options",
        default: "Mr",
        options: [
          {
            name: "Dr",
            value: "Dr",
          },
          {
            name: "Miss",
            value: "Miss",
          },
          {
            name: "Mr",
            value: "Mr",
          },
          {
            name: "Mrs",
            value: "Mrs",
          },
          {
            name: "Ms",
            value: "Ms",
          },
          {
            name: "Mx",
            value: "Mx",
          },
        ],
        description: "Employee's title",
      },
    ],
  },
];
