import type { INodeProperties } from "n8n-workflow";

import { description as asset } from "./asset";
import { description as assetCategory } from "./assetCategory";
import { description as assetCustomField } from "./assetCustomField";
import { description as awardClassification } from "./awardClassification";
import { description as bankAccount } from "./bankAccount";
import { description as benefit } from "./benefit";
import { description as benefitsAndPerksOrder } from "./benefitsAndPerksOrder";
import { description as certification } from "./certification";
import { description as clockEvent } from "./clockEvent";
import { description as complianceDocumentTag } from "./complianceDocumentTag";
import { description as contractorJobHistory } from "./contractorJobHistory";
import { description as contractorUnavailability } from "./contractorUnavailability";
import { description as costCentre } from "./costCentre";
import { description as customField } from "./customField";
import { description as customSurvey } from "./customSurvey";
import { description as department } from "./department";
import { description as disciplinarySummary } from "./disciplinarySummary";
import { description as document } from "./document";
import { description as emergencyContact } from "./emergencyContact";
import { description as employee } from "./employee";
import { description as employeeBenefit } from "./employeeBenefit";
import { description as employeeCertificationDetail } from "./employeeCertificationDetail";
import { description as employeeCustomField } from "./employeeCustomField";
import { description as employeeDisciplinary } from "./employeeDisciplinary";
import { description as employeePolicy } from "./employeePolicy";
import { description as employingEntity } from "./employingEntity";
import { description as employmentHistory } from "./employmentHistory";
import { description as exitInterview } from "./exitInterview";
import { description as form } from "./form";
import { description as formCategory } from "./formCategory";
import { description as formTemplate } from "./formTemplate";
import { description as goal } from "./goal";
import { description as happinessSurvey } from "./happinessSurvey";
import { description as inductionContent } from "./inductionContent";
import { description as kioskMember } from "./kioskMember";
import { description as labourRule } from "./labourRule";
import { description as leaveBalance } from "./leaveBalance";
import { description as leaveCategory } from "./leaveCategory";
import { description as leaveRequest } from "./leaveRequest";
import { description as organisation } from "./organisation";
import { description as payCategory } from "./payCategory";
import { description as payDetail } from "./payDetail";
import { description as payslip } from "./payslip";
import { description as performanceReview } from "./performanceReview";
import { description as policy } from "./policy";
import { description as position } from "./position";
import { description as primaryContacts } from "./primaryContacts";
import { description as publicHolidayCalendar } from "./publicHolidayCalendar";
import { description as rosterTemplate } from "./rosterTemplate";
import { description as rosteredShift } from "./rosteredShift";
import { description as salesData } from "./salesData";
import { description as superannuationDetail } from "./superannuationDetail";
import { description as surveyTemplate } from "./surveyTemplate";
import { description as talentAssessment } from "./talentAssessment";
import { description as taxDeclaration } from "./taxDeclaration";
import { description as team } from "./team";
import { description as timesheetEntry } from "./timesheetEntry";
import { description as unavailability } from "./unavailability";
import { description as userInfo } from "./userInfo";
import { description as workEligibility } from "./workEligibility";
import { description as workLocation } from "./workLocation";
import { description as workSite } from "./workSite";
import { description as workType } from "./workType";
import { description as workplaceIncident } from "./workplaceIncident";

export const descriptions: INodeProperties[] = [
  {
    displayName: "Resource",
    name: "resource",
    type: "options",
    noDataExpression: true,
    options: [
      {
        name: "Asset",
        value: "asset",
        description: "Company assets, assignments and disposal",
      },
      {
        name: "Asset Category",
        value: "assetCategory",
        description: "Asset categories",
      },
      {
        name: "Asset Custom Field",
        value: "assetCustomField",
        description: "Custom fields defined for assets",
      },
      {
        name: "Award & Classification",
        value: "awardClassification",
        description: "Award classifications",
      },
      {
        name: "Bank Account",
        value: "bankAccount",
        description: "Employee bank accounts and pay splits",
      },
      {
        name: "Benefit",
        value: "benefit",
        description: "Benefits available to the organisation",
      },
      {
        name: "Benefits and Perks Order",
        value: "benefitsAndPerksOrder",
        description: "Orders for benefits and perks",
      },
      {
        name: "Certification",
        value: "certification",
        description: "Certifications, assignees and approvals",
      },
      {
        name: "Clock Event",
        value: "clockEvent",
        description: "Clock in and clock out events",
      },
      {
        name: "Compliance Document Tag",
        value: "complianceDocumentTag",
        description: "Tags for compliance documents",
      },
      {
        name: "Contractor Job History",
        value: "contractorJobHistory",
        description: "Job history for contractors",
      },
      {
        name: "Contractor Unavailability",
        value: "contractorUnavailability",
        description: "Periods a contractor is unavailable",
      },
      {
        name: "Cost Centre",
        value: "costCentre",
        description: "Cost centres",
      },
      {
        name: "Custom Field",
        value: "customField",
        description: "Custom field definitions",
      },
      {
        name: "Custom Survey",
        value: "customSurvey",
        description: "Custom surveys, questions and participants",
      },
      {
        name: "Department",
        value: "department",
        description: "Departments and their members",
      },
      {
        name: "Disciplinary Summary",
        value: "disciplinarySummary",
        description: "Disciplinary records grouped by employee",
      },
      {
        name: "Document",
        value: "document",
        description: "Employee documents",
      },
      {
        name: "Emergency Contact",
        value: "emergencyContact",
        description: "Employee emergency contacts",
      },
      {
        name: "Employee",
        value: "employee",
        description: "Employee records, onboarding and offboarding",
      },
      {
        name: "Employee Benefit",
        value: "employeeBenefit",
        description: "Benefits assigned to employees",
      },
      {
        name: "Employee Certification Detail",
        value: "employeeCertificationDetail",
        description: "Certifications held by employees",
      },
      {
        name: "Employee Custom Field",
        value: "employeeCustomField",
        description: "Custom field values on employees",
      },
      {
        name: "Employee Disciplinary",
        value: "employeeDisciplinary",
        description: "Disciplinary records for an employee",
      },
      {
        name: "Employee Policy",
        value: "employeePolicy",
        description: "Policies accepted by employees",
      },
      {
        name: "Employing Entity",
        value: "employingEntity",
        description: "Employing entities",
      },
      {
        name: "Employment History",
        value: "employmentHistory",
        description: "Employment history records",
      },
      {
        name: "Exit Interview",
        value: "exitInterview",
        description: "Exit interviews",
      },
      {
        name: "Form",
        value: "form",
        description: "Forms, responses and approvals",
      },
      {
        name: "Form Category",
        value: "formCategory",
        description: "Form categories",
      },
      {
        name: "Form Template",
        value: "formTemplate",
        description: "Form templates",
      },
      {
        name: "Goal",
        value: "goal",
        description: "Goals and progress updates",
      },
      {
        name: "Happiness Survey",
        value: "happinessSurvey",
        description: "Happiness survey responses",
      },
      {
        name: "Induction Content",
        value: "inductionContent",
      },
      {
        name: "Kiosk Member",
        value: "kioskMember",
        description: "Kiosk access for members",
      },
      {
        name: "Labour Rule",
        value: "labourRule",
        description: "Labour rules and metrics",
      },
      {
        name: "Leave Balance",
        value: "leaveBalance",
        description: "Leave balances",
      },
      {
        name: "Leave Category",
        value: "leaveCategory",
        description: "Leave categories",
      },
      {
        name: "Leave Request",
        value: "leaveRequest",
        description: "Leave requests and approvals",
      },
      {
        name: "Organisation",
        value: "organisation",
        description: "Organisation details",
      },
      {
        name: "Pay Category",
        value: "payCategory",
        description: "Pay categories",
      },
      {
        name: "Pay Detail",
        value: "payDetail",
        description: "Pay details",
      },
      {
        name: "Payslip",
        value: "payslip",
        description: "Payslips and PDF generation",
      },
      {
        name: "Performance Review",
        value: "performanceReview",
        description: "Performance reviews",
      },
      {
        name: "Policy",
        value: "policy",
        description: "Company policies",
      },
      {
        name: "Position",
        value: "position",
        description: "Positions",
      },
      {
        name: "Primary Contact",
        value: "primaryContacts",
        description: "Primary contacts",
      },
      {
        name: "Public Holiday Calendar",
        value: "publicHolidayCalendar",
        description: "Public holiday calendars",
      },
      {
        name: "Roster Template",
        value: "rosterTemplate",
        description: "Roster templates",
      },
      {
        name: "Rostered Shift",
        value: "rosteredShift",
        description: "Rostered shifts and shift costs",
      },
      {
        name: "Sales Data",
        value: "salesData",
        description: "Sales data recorded against work sites",
      },
      {
        name: "Superannuation Detail",
        value: "superannuationDetail",
        description: "Superannuation details",
      },
      {
        name: "Survey Template",
        value: "surveyTemplate",
        description: "Survey templates",
      },
      {
        name: "Talent Assessment",
        value: "talentAssessment",
        description: "Talent assessments",
      },
      {
        name: "Tax Declaration",
        value: "taxDeclaration",
        description: "Tax declarations",
      },
      {
        name: "Team",
        value: "team",
        description: "Teams and their members",
      },
      {
        name: "Timesheet Entry",
        value: "timesheetEntry",
        description: "Timesheet entries and approvals",
      },
      {
        name: "Unavailability",
        value: "unavailability",
        description: "Member unavailability",
      },
      {
        name: "User Info",
        value: "userInfo",
        description: "The authenticated user",
      },
      {
        name: "Work Eligibility",
        value: "workEligibility",
        description: "Work eligibility records",
      },
      {
        name: "Work Location",
        value: "workLocation",
        description: "Work locations",
      },
      {
        name: "Work Site",
        value: "workSite",
        description: "Work sites",
      },
      {
        name: "Work Type",
        value: "workType",
        description: "Work types",
      },
      {
        name: "Workplace Incident",
        value: "workplaceIncident",
        description: "Workplace incidents and reviews",
      },
    ],
    default: "asset",
  },
  ...asset,
  ...assetCategory,
  ...assetCustomField,
  ...awardClassification,
  ...bankAccount,
  ...benefit,
  ...benefitsAndPerksOrder,
  ...certification,
  ...clockEvent,
  ...complianceDocumentTag,
  ...contractorJobHistory,
  ...contractorUnavailability,
  ...costCentre,
  ...customField,
  ...customSurvey,
  ...department,
  ...disciplinarySummary,
  ...document,
  ...emergencyContact,
  ...employee,
  ...employeeBenefit,
  ...employeeCertificationDetail,
  ...employeeCustomField,
  ...employeeDisciplinary,
  ...employeePolicy,
  ...employingEntity,
  ...employmentHistory,
  ...exitInterview,
  ...form,
  ...formCategory,
  ...formTemplate,
  ...goal,
  ...happinessSurvey,
  ...inductionContent,
  ...kioskMember,
  ...labourRule,
  ...leaveBalance,
  ...leaveCategory,
  ...leaveRequest,
  ...organisation,
  ...payCategory,
  ...payDetail,
  ...payslip,
  ...performanceReview,
  ...policy,
  ...position,
  ...primaryContacts,
  ...publicHolidayCalendar,
  ...rosterTemplate,
  ...rosteredShift,
  ...salesData,
  ...superannuationDetail,
  ...surveyTemplate,
  ...talentAssessment,
  ...taxDeclaration,
  ...team,
  ...timesheetEntry,
  ...unavailability,
  ...userInfo,
  ...workEligibility,
  ...workLocation,
  ...workSite,
  ...workType,
  ...workplaceIncident,
];
