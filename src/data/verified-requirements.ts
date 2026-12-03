import type { LicenseSlug } from "./license-types";

export interface SourceLink {
  label: string;
  url: string;
}

/** An empty value is an unverified cell. Do not fill it from memory. */
export interface CitedCell {
  value: string;
  sources: SourceLink[];
}

export interface PageSection {
  heading: string;
  paragraphs: string[];
}

export interface QaItem {
  q: string;
  a: string;
}

export interface HowStep {
  name: string;
  text: string;
}

export interface InternalLink {
  href: string;
  anchor: string;
}

export interface VerifiedRequirement {
  /** ISO date the regulator or NMLS page was checked. */
  lastVerified: string;
  fee: CitedCell;
  bond: CitedCell;
  timeline: CitedCell;
  sections: PageSection[];
  faqs: QaItem[];
  steps: HowStep[];
  title?: string;
  description?: string;
  h1?: string;
  related?: InternalLink[];
}

const empty: CitedCell = { value: "", sources: [] };

const NMLS_CHART: SourceLink = {
  label: "NMLS License Requirements and Fees Chart",
  url: "https://mortgage.nationwidelicensingsystem.org/knowledge/Products/nmls/stateresourcecenter/SitePages/Checklist-Compiler.aspx",
};
const MT_DIVISION: SourceLink = {
  label: "Montana Division of Banking and Financial Institutions",
  url: "https://doa.mt.gov/BFID/",
};
const MT_CODE: SourceLink = {
  label: "Montana Code Annotated Title 32",
  url: "https://leg.mt.gov/bills/mca/title_0320/chapters_index.html",
};
const FINCEN: SourceLink = {
  label: "FinCEN MSB registration",
  url: "https://www.fincen.gov/money-services-business-msb-registration",
};
const WA_FEE: SourceLink = {
  label: "Washington DFI money services fee clarification",
  url: "https://dfi.wa.gov/money-services/money-services-fee-clarification",
};
const WA_FAQ: SourceLink = {
  label: "Washington DFI money transmitter licensing FAQ",
  url: "https://dfi.wa.gov/money-services/licensing-frequently-asked-questions",
};
const WA_BOND: SourceLink = {
  label: "RCW 19.230.050",
  url: "https://app.leg.wa.gov/RCW/default.aspx?cite=19.230.050",
};
const MD_FEE: SourceLink = {
  label: "Maryland Financial Institutions Article section 12-407",
  url: "https://mgaleg.maryland.gov/2026RS/Statute_Web/gfi/12-407.pdf",
};
const MD_BOND: SourceLink = {
  label: "Maryland Financial Institutions Article section 12-412",
  url: "https://mgaleg.maryland.gov/2026RS/Statute_Web/gfi/12-412.pdf",
};
const MD_TIME: SourceLink = {
  label: "COMAR 09.03.14.05",
  url: "https://regs.maryland.gov/us/md/exec/comar/09.03.14.05",
};
const CO_LIC: SourceLink = {
  label: "Colorado Attorney General, collection agency licensing",
  url: "https://coag.gov/licensing/collection-agency-regulation/",
};
const CO_CHECKLIST: SourceLink = {
  label: "Colorado collection agency application checklist, March 2026",
  url: "https://coag.gov/app/uploads/2026/03/CAR-Initial-Application-Information-Checklist-3.26.pdf",
};
const CO_BOND: SourceLink = {
  label: "Colorado Revised Statutes section 5-16-124",
  url: "https://law.justia.com/codes/colorado/title-5/debt-management/article-16/section-5-16-124/",
};
const WY_APP: SourceLink = {
  label: "Wyoming Collection Agency Board, license application",
  url: "https://wyomingcollectionagencyboard.wyo.gov/home/collection-license-application",
};
const WY_RULES: SourceLink = {
  label: "Wyoming Collection Agency Board licensing rules, Chapter 2",
  url: "https://rules.wyo.gov/AjaxHandler.ashx?RULE_VERSION_ID=22962&handler=GetRuleVersionHTML",
};
const WY_BOND: SourceLink = {
  label: "Wyoming Statute 33-11-108",
  url: "https://law.justia.com/codes/wyoming/title-33/chapter-11/section-33-11-108/",
};
const TN_FEE: SourceLink = {
  label: "Tennessee Department of Financial Institutions, fiscal year 2026-2027 supervision fee",
  url: "https://www.tn.gov/tdfi/news/2026/11/2/commissioner-gonzales-announces-non-depository-financial-institution-annual-supervision-fee-for-fiscal-year-2026-2027.html",
};
const TN_TILT: SourceLink = {
  label: "Tennessee Department of Financial Institutions, industrial loan and thrift",
  url: "https://www.tn.gov/tdfi/mortgage-consumer-lending/tilt.html",
};
const TN_FLEX: SourceLink = {
  label: "Tennessee Department of Financial Institutions, flexible credit lenders",
  url: "https://www.tn.gov/tdfi/mortgage-consumer-lending/flexible-credit.html",
};
const TN_LIST: SourceLink = {
  label: "Tennessee Department of Financial Institutions, mortgage and consumer lending",
  url: "https://www.tn.gov/tdfi/mortgage-consumer-lending.html",
};
const TN_BOND: SourceLink = {
  label: "Tennessee Code Annotated section 45-5-202",
  url: "https://law.justia.com/codes/tennessee/title-45/chapter-5/part-2/section-45-5-202/",
};
const TN_RES: SourceLink = {
  label: "Tennessee Code Annotated section 45-13-105",
  url: "https://law.justia.com/codes/tennessee/title-45/chapter-13/part-1/section-45-13-105/",
};
const TN_CH13: SourceLink = {
  label: "Tennessee Code Annotated section 45-13-201",
  url: "https://law.justia.com/codes/tennessee/title-45/chapter-13/part-2/section-45-13-201/",
};
const TN_SCOPE: SourceLink = {
  label: "Tennessee Code Annotated section 45-5-104",
  url: "https://law.justia.com/codes/tennessee/title-45/chapter-5/part-1/section-45-5-104/",
};
const OH_DFI: SourceLink = {
  label: "Ohio Division of Financial Institutions, money transmitter resources",
  url: "https://com.ohio.gov/divisions-and-programs/financial-institutions/money-transmitters/guides-and-resources/money-transmitter-resources",
};
const OH_APP: SourceLink = {
  label: "Ohio Division of Financial Institutions, new money transmitter application",
  url: "https://com.ohio.gov/divisions-and-programs/financial-institutions/money-transmitters/applications-and-forms/new-application",
};
const NMLS_PROCESSING: SourceLink = {
  label: "NMLS processing fees",
  url: "https://mortgage.nationwidelicensingsystem.org/knowledge/products/nmls/pubs/aboutNMLS/reference/aboutNMLS/maps/topics/aboutNMLS_processingFees-1.html",
};
const TX_FIN_392: SourceLink = {
  label: "Texas Finance Code section 392.101",
  url: "https://statutes.capitol.texas.gov/Docs/FI/htm/FI.392.htm",
};
const TX_SOS_FAQ: SourceLink = {
  label: "Texas Secretary of State, third-party debt collector bond FAQ",
  url: "https://www.sos.texas.gov/statdoc/faqs2900.shtml",
};
const TX_SOS_FORM: SourceLink = {
  label: "Texas Secretary of State Form 2901",
  url: "https://www.sos.texas.gov/statdoc/forms/2901.pdf",
};
const FL_CCA: SourceLink = {
  label: "Florida Office of Financial Regulation, consumer collection agencies",
  url: "https://flofr.gov/divisions-offices/division-of-consumer-finance/consumer-collection-agencies",
};
const FL_555: SourceLink = {
  label: "2026 Florida Statutes section 559.555",
  url: "https://www.flsenate.gov/Laws/Statutes/2026/0559.555",
};
const FL_553: SourceLink = {
  label: "2026 Florida Statutes section 559.553",
  url: "https://www.flsenate.gov/Laws/Statutes/2026/0559.553",
};
const FL_VERIFY: SourceLink = {
  label: "Florida Office of Financial Regulation, verify a license",
  url: "https://flofr.gov/education/verify-a-license",
};
const FL_FORM: SourceLink = {
  label: "Florida Form OFR-559-101, consumer collection agency registration",
  url: "https://flofr.gov/docs/default-source/documents/forms/ofr-559-101---registration-of-consumer-collection-agency.pdf?sfvrsn=49e69c43_1",
};
const GA_DBF: SourceLink = {
  label: "Georgia Department of Banking and Finance, debt collection",
  url: "https://dbf.georgia.gov/debt-collection",
};
const AR_BOARD: SourceLink = {
  label: "Arkansas State Board of Collection Agencies",
  url: "https://labor.arkansas.gov/licensing/arkansas-state-board-of-collection-agencies/",
};
const AR_FORMS: SourceLink = {
  label: "Arkansas State Board of Collection Agencies, licensing forms",
  url: "https://labor.arkansas.gov/licensing/arkansas-state-board-of-collection-agencies/licensing-forms-for-collection-agencies/",
};
const AR_RULE: SourceLink = {
  label: "17 CAR section 280-201, collection agency licensure",
  url: "https://codeofarrules.arkansas.gov/Rules/Rule?chapterID=178&levelType=section&partID=776&sectionID=27855&subChapterID=221&subPartID=4426&titleID=17",
};
const WY_103: SourceLink = {
  label: "Wyoming Statute 40-22-103",
  url: "https://law.justia.com/codes/wyoming/title-40/chapter-22/section-40-22-103/",
};
const WY_104: SourceLink = {
  label: "Wyoming Statute 40-22-104",
  url: "https://law.justia.com/codes/wyoming/title-40/chapter-22/section-40-22-104/",
};
const WY_106: SourceLink = {
  label: "Wyoming Statute 40-22-106",
  url: "https://law.justia.com/codes/wyoming/title-40/chapter-22/section-40-22-106/",
};
const WY_109: SourceLink = {
  label: "Wyoming Statute 40-22-109",
  url: "https://law.justia.com/codes/wyoming/title-40/chapter-22/section-40-22-109/",
};
const WY_MT_APP: SourceLink = {
  label: "Wyoming Division of Banking, money transmitter applications",
  url: "https://wyomingbankingdivision.wyo.gov/money-transmitters/application-forms",
};
const ND_FAQ: SourceLink = {
  label: "North Dakota Department of Financial Institutions, non-depository FAQ",
  url: "https://www.nd.gov/dfi/about-dfi/non-depository/frequently-asked-questions-non-depository",
};
const ND_CODE: SourceLink = {
  label: "North Dakota Century Code chapter 13-04.1",
  url: "https://ndlegis.gov/cencode/t13c04-1.pdf",
};
const LA_FAQ: SourceLink = {
  label: "Louisiana Office of Financial Institutions, licensed lender FAQs",
  url: "https://ofi.la.gov/non-depository/licensed-lenders/faqs/",
};
const LA_FEE: SourceLink = {
  label: "Louisiana Revised Statutes section 9:3561.1",
  url: "https://legis.la.gov/legis/Law.aspx?d=107678",
};

export const verifiedRequirements: Partial<Record<`${string}/${LicenseSlug}`, VerifiedRequirement>> = {
  "montana/money-transmitters": {
    lastVerified: "2026-11-03",
    title: "Montana money service business license",
    description:
      "Montana does not issue a money service business license. MSB registration is the federal FinCEN filing. The Division does not regulate money transmitters.",
    h1: "Montana money service business license",
    related: [
      { href: "/directory/money-transmitters", anchor: "Money transmitter license requirements by state" },
      { href: "/states/ohio/money-transmitters", anchor: "Who needs an Ohio money transmitter license" },
      { href: "/states/montana/lending", anchor: "Consumer lending in Montana" },
      { href: "/guides/nmls", anchor: "How NMLS filings work" },
    ],
    fee: {
      value: "No Montana money service business license fee and no state money transmitter license fee. The NMLS License Requirements and Fees Chart lists Montana company licenses and does not include a money transmitter license. Montana Code Annotated Title 32 has no money transmitter chapter. The Division of Banking and Financial Institutions states that it does not regulate money transmitters.",
      sources: [NMLS_CHART, MT_CODE, MT_DIVISION],
    },
    bond: {
      value: "No state money transmitter surety bond. The NMLS chart has no Montana money transmitter row, and Title 32 has no money transmitter chapter.",
      sources: [NMLS_CHART, MT_CODE, MT_DIVISION],
    },
    timeline: {
      value: "No state money transmitter application timeline. There is no Montana money transmitter application to process.",
      sources: [NMLS_CHART, MT_CODE, MT_DIVISION],
    },
    sections: [
      {
        heading: "What the Division publishes",
        paragraphs: [
          "Montana does not issue a money service business license. Three current sources agree. The NMLS License Requirements and Fees Chart lists Montana company licenses and has no money transmitter row. Montana Code Annotated Title 32 has chapters for banks, consumer loans, electronic funds transfer, escrow, and residential mortgage, and no money transmitter chapter. Chapter 6 is the Electronic Funds Transfer Act. It is not a money transmitter license. The Division of Banking and Financial Institutions states that it does not regulate money transmitters and that Montana law does not define money transmission. Checked November 3, 2026.",
          "The same page says a money transmitter may still need a different Montana license. The Division licenses consumer finance companies, anyone who collects on a consumer loan, escrow companies, retail sales finance companies, and mortgage entities. A model that lends, collects a consumer loan, or handles a mortgage is a different license.",
          "The Division has said it asked money transmitters for business plans and money flow charts, then withdrew that request because it does not have authority to require those materials from a company it does not license.",
        ],
      },
      {
        heading: "What still applies",
        paragraphs: [
          "FinCEN money services business registration is the federal MSB registration. It is not a Montana license. A Montana decision not to license transmission does not cancel it when the federal definition is met.",
          "NMLS is the system the Division tells companies to use for the licenses Montana does issue. Open the consumer lending and mortgage pages for those desks.",
        ],
      },
    ],
    faqs: [
      {
        q: "Does Montana require a money service business license?",
        a: "No. Montana does not issue a money service business license or a money transmitter license. The Division of Banking and Financial Institutions states that it does not regulate money transmitters, the NMLS chart has no Montana money transmitter row, and Title 32 has no money transmitter chapter.",
      },
      {
        q: "What is MSB registration in Montana?",
        a: "MSB registration here means the federal FinCEN money services business registration. It applies when the business meets the federal definition. It is not a license issued by Montana, and it does not authorize transmission to customers in other states.",
      },
      {
        q: "Is there a Montana MSB license fee or surety bond?",
        a: "No state MSB fee and no state MSB surety bond. There is no Montana money transmitter application to price. The cells cite the NMLS chart, Title 32, and the Division page, checked on November 3, 2026.",
      },
      {
        q: "How long does Montana MSB licensing take?",
        a: "There is no Montana MSB or money transmitter application, so there is no state review clock for that license. FinCEN registration follows the federal form, not a Montana calendar.",
      },
      {
        q: "Can a payments company still need a Montana license?",
        a: "Yes, when the activity is something Montana does license. The Division licenses consumer finance companies, collection on a consumer loan, escrow companies, retail sales finance companies, and mortgage entities. Those licenses are filed on NMLS.",
      },
    ],
    steps: [
      {
        name: "Read the Division statement",
        text: "Open the NMLS License Requirements and Fees Chart, Montana Code Annotated Title 32, and the Division page. None of them creates a money transmitter license.",
      },
      {
        name: "Separate transmission from other licenses",
        text: "Check whether the model is consumer lending, collection on a consumer loan, escrow, or mortgage. Those are licensed in Montana and use different pages.",
      },
      {
        name: "Skip a money transmitter filing that does not exist",
        text: "If the activity is only money transmission, there is no Montana application, fee, or surety bond for that license.",
      },
      {
        name: "Handle the federal MSB registration",
        text: "File FinCEN MSB registration when the federal money services business definition applies. That filing is the MSB registration. It does not create a Montana money service business license.",
      },
      {
        name: "Use NMLS for licenses Montana does issue",
        text: "If a consumer loan or mortgage license applies, follow the NMLS path named on that Montana license page.",
      },
    ],
  },
  "washington/money-transmitters": {
    lastVerified: "2026-10-13",
    fee: {
      value: "$1,000 license fee, plus $100 per additional location (maximum $5,000 for locations). Those Washington fees together are capped at $6,000. The NMLS License Requirements and Fees Chart lists a $120 NMLS processing fee for this license.",
      sources: [WA_FEE, NMLS_CHART],
    },
    bond: {
      value: "At least $10,000 and not more than $550,000, based on the previous year's Washington money transmission dollar volume and payment instrument dollar volume. The director may increase the bond up to $1,000,000. The NMLS chart lists the same $10,000 minimum.",
      sources: [WA_BOND, WA_FAQ, NMLS_CHART],
    },
    timeline: {
      value: "Varies, see regulator",
      sources: [WA_FAQ, WA_FEE],
    },
    sections: [
      {
        heading: "Washington license fee",
        paragraphs: [
          "The Department of Financial Institutions fee page lists a new application at a $1,000 license fee plus $100 per additional location, with the location piece capped at $5,000. The same row caps the combined Washington total at $6,000.",
          "That page also lists later charges that are not the initial license fee: $50 per authorized delegate added on a quarterly roster (maximum $5,000 per quarterly submission), no fee to remove a delegate, and $30 for several company amendments. Read the fee page before you pay an amendment.",
          "The NMLS License Requirements and Fees Chart lists a $120 processing fee for the Washington money transmitter license. Credit report and background check charges are separate from that chart line.",
        ],
      },
      {
        heading: "Surety bond",
        paragraphs: [
          "RCW 19.230.050 requires a surety bond based on the previous year's money transmission dollar volume and payment instrument dollar volume. The statute sets a floor of at least $10,000 and a cap of $550,000. The DFI licensing FAQ states the same floor and cap.",
          "Subsection (6) allows the director to increase the bond up to a maximum of $1,000,000 based on the nature and volume of the business, the financial health of the company, and other criteria in rule. The $550,000 figure is the statutory cap in subsection (1). It is not the highest figure the director can set.",
          "The bond runs to the State of Washington. The DFI FAQ does not publish a premium. A surety prices the premium. This page does not.",
        ],
      },
      {
        heading: "Timeline cell",
        paragraphs: [
          "The timeline cell says Varies, see regulator. The DFI licensing FAQ, the money services fee page, and the NMLS chart were checked on October 13, 2026. None of them states a number of days for review.",
          "The same FAQ states that money transmitter licenses are perpetual, that the company completes an annual assessment to keep the license in good standing, and that the NMLS system fee is paid in NMLS between November 1 and December 31.",
        ],
      },
      {
        heading: "Other figures the FAQ states",
        paragraphs: [
          "Tangible net worth on the DFI FAQ is $10,000 for every $1,000,000 of total company-wide money transmission and payment instrument dollar volume over the previous twelve months, with a minimum of $10,000 and a maximum of $3,000,000. If the company stores virtual currency in a wallet for others, the FAQ sets a $100,000 minimum tangible net worth.",
          "A company formed outside the United States may not apply directly. The FAQ says it must create a U.S. subsidiary to apply.",
        ],
      },
    ],
    faqs: [
      {
        q: "What is the Washington money transmitter application fee?",
        a: "The DFI fee page lists a $1,000 license fee plus $100 per additional location, with locations capped at $5,000 and the combined Washington total capped at $6,000. The NMLS chart lists a $120 processing fee for this license.",
      },
      {
        q: "What surety bond does Washington require?",
        a: "RCW 19.230.050 requires a bond of at least $10,000 and not more than $550,000, based on the previous year's Washington money transmission and payment instrument volume. The director may increase it up to $1,000,000. The DFI licensing FAQ states the $10,000 floor and $550,000 cap.",
      },
      {
        q: "How long does Washington take to review a money transmitter application?",
        a: "Varies, see regulator. The DFI fee page, the licensing FAQ, and the NMLS chart checked on October 13, 2026 do not state a review-day count.",
      },
      {
        q: "Does the Washington money transmitter license expire?",
        a: "The DFI FAQ says money transmitter licenses are perpetual. The company still completes an annual assessment, and it pays the NMLS system fee in NMLS between November 1 and December 31.",
      },
      {
        q: "Where is the application filed?",
        a: "Request the Washington money transmitter license on NMLS with the Department of Financial Institutions. FinCEN MSB registration is a separate federal filing.",
      },
    ],
    steps: [
      {
        name: "Confirm the activity is money transmission",
        text: "Read the Washington definition and the exclusions in chapter 19.230 RCW. The DFI FAQ points applicants who want an exclusion to RCW 19.230.020.",
      },
      {
        name: "Open an NMLS company record",
        text: "Complete the company Form MU1 and request the Washington money transmitter license through NMLS.",
      },
      {
        name: "Pay the Washington license fee",
        text: "Pay the $1,000 license fee plus any additional-location fee on the DFI fee page, within the published caps, and pay the NMLS processing fee shown at submission.",
      },
      {
        name: "File the surety bond",
        text: "Maintain a surety bond under RCW 19.230.050: at least $10,000, not more than $550,000 based on the previous year's Washington volume, unless the director increases it up to $1,000,000.",
      },
      {
        name: "Treat the timeline as unset",
        text: "The DFI pages and the NMLS chart checked for this entry do not publish a review-day count. The cell says Varies, see regulator until DFI states a clock for this file.",
      },
    ],
  },
  "maryland/money-transmitters": {
    lastVerified: "2026-10-13",
    fee: {
      value: "$1,000 nonrefundable investigation fee and $2,000 nonrefundable license fee, paid to the Commissioner. The NMLS License Requirements and Fees Chart lists a $120 NMLS processing fee for this license.",
      sources: [MD_FEE, NMLS_CHART],
    },
    bond: {
      value: "The greater of $150,000 or 100 percent of average daily money transmission liability in Maryland for the most recently completed quarter, up to a maximum of $2,000,000. A deposit of equal market value may be filed instead of a bond. The NMLS chart lists the same $150,000 minimum.",
      sources: [MD_BOND, NMLS_CHART],
    },
    timeline: {
      value: "The Commissioner must approve or deny an initial license within 60 days after receiving a completed application, including the surety bond and required fees when they apply.",
      sources: [MD_TIME],
    },
    sections: [
      {
        heading: "Application fee",
        paragraphs: [
          "Financial Institutions Article section 12-407(e) requires two payments to the Commissioner with the application: a nonrefundable investigation fee of $1,000 and a nonrefundable license fee of $2,000.",
          "Section 12-407(f) also requires an initial applicant to pay NMLS the fee NMLS imposes to process the application. The statute does not print that dollar amount. The NMLS License Requirements and Fees Chart lists $120 for this license.",
        ],
      },
      {
        heading: "Surety bond",
        paragraphs: [
          "Section 12-412(d) sets the bond, or a deposit in lieu of a bond, at the greater of $150,000 or 100 percent of the applicant's average daily money transmission liability in Maryland. The percentage piece is calculated for the most recently completed quarter and stops at $2,000,000.",
          "The statute defines average daily money transmission liability as the outstanding money transmission obligations in Maryland at the end of each day in the quarter, added together and divided by the number of days in that quarter. The quarters end March 31, June 30, September 30, and December 31.",
          "The bond runs to the Commissioner. The surety must be authorized in Maryland and hold a certificate of authority from the Maryland Insurance Commissioner. A deposit in lieu of a bond must have a market value equal to the required amount.",
        ],
      },
      {
        heading: "Decision window",
        paragraphs: [
          "COMAR 09.03.14.05 says the Commissioner shall approve or deny an application for an initial license, a renewal license, or a license amendment within 60 days after receiving a completed application, including the surety bond and required fees when they apply.",
          "That 60-day rule is a decision window that starts when the application is complete. It is not a count of how long an incomplete file sits in a queue. This page does not add a separate observed average.",
        ],
      },
    ],
    faqs: [
      {
        q: "What does a Maryland money transmitter application cost?",
        a: "Section 12-407 requires a $1,000 nonrefundable investigation fee and a $2,000 nonrefundable license fee, paid to the Commissioner. The NMLS chart lists a $120 processing fee for this license.",
      },
      {
        q: "What surety bond does Maryland require?",
        a: "Section 12-412 sets the bond at the greater of $150,000 or 100 percent of average daily money transmission liability in Maryland for the most recently completed quarter, with a maximum of $2,000,000. A deposit of equal market value may be used instead of a bond.",
      },
      {
        q: "How long does Maryland have to decide the application?",
        a: "COMAR 09.03.14.05 gives the Commissioner 60 days after a completed application, including the surety bond and required fees when they apply, to approve or deny an initial license, a renewal, or an amendment.",
      },
      {
        q: "Where is the Maryland money transmitter license filed?",
        a: "File on NMLS with the Office of the Commissioner of Financial Regulation. FinCEN MSB registration remains a separate federal filing.",
      },
      {
        q: "What if the bond amount changes after a claim?",
        a: "Section 12-412 requires a new or additional bond if a claim or judgment reduces the penal amount. If the Commissioner demands a new bond or deposit in writing, the licensee has 30 days to file evidence of it.",
      },
    ],
    steps: [
      {
        name: "Read the Maryland money transmitter statute",
        text: "Read Financial Institutions Article sections 12-407 and 12-412 before you assemble the file.",
      },
      {
        name: "File on NMLS",
        text: "Submit the company application through NMLS to the Office of the Commissioner of Financial Regulation.",
      },
      {
        name: "Pay the investigation and license fees",
        text: "Pay the $1,000 investigation fee and the $2,000 license fee to the Commissioner, and pay the NMLS processing fee shown at submission.",
      },
      {
        name: "File the surety bond or deposit",
        text: "File a bond, or a deposit of equal market value, for the greater of $150,000 or 100 percent of average daily Maryland money transmission liability for the latest completed quarter, capped at $2,000,000.",
      },
      {
        name: "Track the 60-day decision window",
        text: "COMAR 09.03.14.05 starts a 60-day approve-or-deny clock when the Commissioner has a completed application, including the bond and required fees when they apply.",
      },
    ],
  },
  "colorado/collection": {
    lastVerified: "2026-11-03",
    title: "Colorado collection agency license application",
    description:
      "Colorado collection agency license application, fees, and surety bond. File with the Collection Agency Board in the Attorney General's office.",
    h1: "Colorado collection agency license application",
    related: [
      { href: "/directory/collection", anchor: "Licensed debt collectors by state" },
      { href: "/states/wyoming/collection", anchor: "Wyoming collection agency license" },
      { href: "/guides/multi-state", anchor: "Multi-state collection filings" },
      { href: "/states/colorado/mortgage", anchor: "Mortgage licenses in Colorado" },
    ],
    fee: {
      value: "Investigation fee $500, due with the completed application and nonrefundable. Initial license application fee $1,500. Renewal license application fee $1,500.",
      sources: [CO_LIC, CO_CHECKLIST],
    },
    bond: {
      value: "C.R.S. 5-16-124 requires a bond of $12,000 plus $2,000 for each $10,000, or part of $10,000, by which the average monthly sums remitted or owed to all clients during the previous year exceed $15,000. The total cannot exceed $20,000. A savings account, deposit, or certificate of deposit of the same sum may be used instead. The section does not apply to a person collecting a debt that person owns.",
      sources: [CO_BOND, CO_LIC],
    },
    timeline: {
      value: "A collection agency license is valid from issuance to the following July 1. The completed renewal and fee are due on or before July 1, or the license expires. Renewals open early to mid-May.",
      sources: [CO_LIC],
    },
    sections: [
      {
        heading: "Colorado collection agency license application",
        paragraphs: [
          "File the application in the Colorado Department of Law licensing portal. The Attorney General's licensing page says the application is emailed to the signatory and is not submitted until that electronic signature comes back.",
          "The Collection Agency Board sits in the Attorney General's office. A Division of Banking or Division of Real Estate filing does not replace this license.",
        ],
      },
      {
        heading: "Who the license covers",
        paragraphs: [
          "The licensing page says the Colorado Fair Debt Collection Practices Act covers agencies located in Colorado, agencies outside Colorado that collect from Colorado consumers, agencies that solicit Colorado creditors, debt buyers who own debts that were in default when acquired, and creditors that collect their own debts under another name.",
          "Attorneys engaged in debt collection do not need the collection agency license and still must follow the Act. Agencies that collect only commercial, business, investment, and agricultural debts are outside the Act. Creditors that collect their own debts in their own name do not need the license.",
        ],
      },
    ],
    faqs: [
      {
        q: "How do I file a Colorado collection agency license application?",
        a: "File it in the Colorado Department of Law licensing portal with the Collection Agency Board. The investigation fee is $500 and the initial license fee is $1,500. Both are due with the completed application. The investigation fee is nonrefundable.",
      },
      {
        q: "What bond does a Colorado collection agency need?",
        a: "C.R.S. 5-16-124 sets the bond at $12,000 plus $2,000 for each $10,000, or part, by which average monthly sums remitted or owed to all clients during the previous year exceed $15,000. The bond cannot exceed $20,000. The section does not apply to a person collecting a debt that person owns.",
      },
      {
        q: "When does a Colorado collection agency license expire?",
        a: "It is valid until the following July 1. The renewal fee is $1,500, and the completed renewal is due on or before July 1.",
      },
      {
        q: "Where do I check a Colorado collection agency's licensing status?",
        a: "Start with the Collection Agency Board in the Colorado Attorney General's office. Look up the company's legal name in that office's records. A trade name is not a license.",
      },
    ],
    steps: [
      {
        name: "Confirm the activity is covered",
        text: "Read the Colorado Attorney General licensing page for who the Fair Debt Collection Practices Act covers, including debt buyers and out-of-state agencies that collect from Colorado consumers.",
      },
      {
        name: "Open the licensing portal",
        text: "Create an account, choose the collection agency application, and return the electronic signature. Use the March 2026 application checklist with the form.",
      },
      {
        name: "Pay the investigation and license fees",
        text: "Pay the $500 investigation fee and the $1,500 initial license fee with the completed application.",
      },
      {
        name: "File the bond when it applies",
        text: "File the bond under C.R.S. 5-16-124, or a deposit of the same amount. The floor is $12,000 and the cap is $20,000. A person collecting a debt that person owns is outside that section.",
      },
      {
        name: "Renew before July 1",
        text: "The license runs to the following July 1. File the completed renewal and the $1,500 renewal fee on or before that date.",
      },
    ],
  },
  "wyoming/collection": {
    lastVerified: "2026-11-03",
    title: "Wyoming collection agency license",
    description:
      "Wyoming collection agency license application on NMLS, the Board fee, the $10,000 surety bond, and the November 1 to December 1 renewal.",
    h1: "Wyoming collection agency license",
    related: [
      { href: "/directory/collection", anchor: "Licensed debt collectors by state" },
      { href: "/states/colorado/collection", anchor: "Colorado collection agency license application" },
      { href: "/guides/multi-state", anchor: "Multi-state collection filings" },
      { href: "/states/wyoming/money-transmitters", anchor: "Money transmitter license in Wyoming" },
    ],
    fee: {
      value: "New agency license $500. New branch license $500. Agency renewal $150. Branch renewal $150. These Collection Agency Board fees are not refunded. They are in addition to any fees the registry charges. The rules do not print the registry fee.",
      sources: [WY_RULES, WY_APP],
    },
    bond: {
      value: "Wyoming Statute 33-11-108 requires a $10,000 surety bond from a surety licensed in Wyoming, or a $10,000 cash deposit with the State Treasurer. The applicant files it within 20 days after the Board approves the application. The license is issued after the Board and the Attorney General approve the bond.",
      sources: [WY_BOND, WY_RULES],
    },
    timeline: {
      value: "New applications and renewals are filed on NMLS. The renewal window is November 1 through December 1. A renewal submitted December 2 through December 15 is sanctioned $250. A renewal submitted December 16 through December 31 is sanctioned $750. The sanction is paid through NMLS before the renewal is processed.",
      sources: [WY_RULES, WY_APP],
    },
    sections: [
      {
        heading: "Wyoming collection agency license application",
        paragraphs: [
          "The Collection Agency Board application page says that beginning August 1, 2018, collection agency licenses are applied for, renewed, and managed on NMLS. The Board, not the Division of Banking's lender or money transmitter desk, takes this filing.",
          "Chapter 2 of the Board's licensing rules, effective November 1, 2023 and still the current rule, sets the Board fees and says each new or renewal application goes through the registry.",
        ],
      },
      {
        heading: "Office and resident manager",
        paragraphs: [
          "Every applicant needs an established office with a physical address in Wyoming and a bona fide Wyoming resident as the qualified resident manager.",
          "A new resident manager needs at least three years of experience in the third-party collection business and must pass the Board exam. The exam fee is $100 each time the exam is taken. Background investigation reimbursement cannot exceed $50. One person may be resident manager for no more than 15 collection agencies in the state.",
        ],
      },
    ],
    faqs: [
      {
        q: "Does Wyoming require a collection agency license?",
        a: "Yes, for a collection agency that collects in Wyoming. File the application on NMLS with the Wyoming Collection Agency Board. A billing service whose only operation is billing in the client's name does not need the license under Chapter 2, Section 9.",
      },
      {
        q: "How do I file a Wyoming collection agency license application?",
        a: "Submit it on NMLS. The Board fee for a new agency license is $500, and a new branch license is also $500. Those fees are not refunded. Any registry fee is additional. The rules do not print that registry amount.",
      },
      {
        q: "What bond does Wyoming require?",
        a: "Wyoming Statute 33-11-108 requires a $10,000 surety bond, or a $10,000 cash deposit with the State Treasurer. File it within 20 days after the Board approves the application.",
      },
      {
        q: "When do I renew a Wyoming collection agency license?",
        a: "Renew on NMLS from November 1 through December 1. The agency renewal fee is $150. A filing from December 2 through December 15 is sanctioned $250, and a filing from December 16 through December 31 is sanctioned $750.",
      },
    ],
    steps: [
      {
        name: "Confirm the Board is the desk",
        text: "Open the Wyoming Collection Agency Board application page. The license is on NMLS. A Division of Banking money transmitter or lender license does not replace it.",
      },
      {
        name: "Set the Wyoming office and resident manager",
        text: "The rules require a physical Wyoming office and a resident manager with at least three years of third-party collection experience who passes the Board exam.",
      },
      {
        name: "Pay the Board fee on the application",
        text: "Pay $500 for a new agency license or a new branch license. The fee is not refunded. Budget any separate registry fee NMLS shows at submission.",
      },
      {
        name: "File the $10,000 bond",
        text: "File the surety bond, or deposit $10,000 cash with the State Treasurer, within 20 days after the Board approves the application.",
      },
      {
        name: "Renew from November 1 through December 1",
        text: "Submit the renewal on NMLS in that window. The agency renewal fee is $150. Late renewals in December carry the sanctions in Chapter 2.",
      },
    ],
  },
  "tennessee/lending": {
    lastVerified: "2026-12-03",
    title: "Tennessee consumer finance license",
    description:
      "Tennessee consumer finance and consumer lending licenses: industrial loan and thrift registration, flex loans, and commercial or business lending.",
    h1: "Tennessee consumer finance license",
    related: [
      { href: "/directory/lending", anchor: "Consumer lending licenses by state" },
      { href: "/states/tennessee/mortgage", anchor: "Mortgage license in Tennessee" },
      { href: "/states/tennessee/money-transmitters", anchor: "Money transmitter license in Tennessee" },
      { href: "/guides/multi-state", anchor: "Multi-state lending filings" },
    ],
    fee: {
      value: "As of December 2026, for fiscal year 2026-2027, effective November 1, 2026, the annual supervision fee is $795 for industrial loan and thrift registrants and $1,195 for flexible credit licensees. The fee includes the annual licensing or registration fee and the cost of a routine examination. It is paid with a new or renewal application, and payment is a condition of issuance or renewal. Tenn. Code Ann. section 45-1-118(i).",
      sources: [TN_FEE, TN_TILT, TN_FLEX],
    },
    bond: {
      value: "Tenn. Code Ann. section 45-5-202(d) requires other industrial loan and thrift applicants to file a $50,000 surety bond or letter of credit. One bond or letter of credit covers the registrant regardless of the number of offices. An applicant that makes or proposes to make residential mortgage loans files a surety bond under section 45-5-202(c). For the first registration period in which the company makes or proposes to make those loans, that bond is $200,000. After that first period, the statute sets coverage for each mortgage loan originator in an amount that reflects residential mortgage loan volume, as determined by the commissioner.",
      sources: [TN_BOND, TN_TILT],
    },
    timeline: {
      value: "Varies, see regulator. The Department's industrial loan and thrift page and the November 2, 2026 supervision-fee announcement do not state an application review-day count. The supervision fee is paid with the new or renewal application.",
      sources: [TN_TILT, TN_FEE],
    },
    sections: [
      {
        heading: "Consumer finance license and consumer lending license",
        paragraphs: [
          "Tennessee does not use the label consumer finance license for a separate product. The Department of Financial Institutions registers industrial loan and thrift companies under Tenn. Code Ann. section 45-5-103 and licenses flexible credit lenders under section 45-12-103. Both applications are filed on NMLS.",
          "A flex loan, under the Department's flexible credit page, is a loan under a written open-end plan for repeated noncommercial loans for personal, family, or household purposes. A separate flexible credit license is required for each location.",
        ],
      },
      {
        heading: "Industrial loan and thrift bond",
        paragraphs: [
          "Section 45-5-202(d) sets a $50,000 surety bond or letter of credit for applicants other than those making residential mortgage loans. Only one bond or letter of credit is required, regardless of the number of offices. It stays in place for at least 24 months after the registration ends.",
          "Section 45-5-202(c) is the residential mortgage piece of the same registration. The first registration period in which the company makes or proposes to make residential mortgage loans uses a $200,000 surety bond. Later bond coverage is an amount the commissioner sets from residential mortgage volume, for each mortgage loan originator. Mortgage loan originators of that registrant must be licensed under the residential mortgage chapter.",
        ],
      },
      {
        heading: "Marketplace lending, business lending, and commercial mortgage",
        paragraphs: [
          "The Department's mortgage and consumer lending page lists check cashing, deferred presentment, flexible credit, industrial loan and thrift, money transmitters, mortgage brokers, lenders and servicers, premium finance, and title pledge. It does not list a license named marketplace lending or business lending.",
          "Section 45-5-104 says the industrial loan chapter, including the registration requirement, does not apply to a state or national bank, a state or federal savings and loan, a state or federal credit union, an insurance company, or another person already supervised by a state or federal agency while making loans.",
          "A commercial mortgage is outside the Chapter 13 mortgage lender license when it is not a residential mortgage loan. Section 45-13-105(25) defines a residential mortgage loan as a loan primarily for personal, family, or household use that is secured by a dwelling or by residential real estate where a dwelling is or will be built. Section 45-13-201 requires a license to act as a mortgage lender, broker, or servicer for that residential activity. The Tennessee mortgage page is the Chapter 13 filing.",
        ],
      },
    ],
    faqs: [
      {
        q: "What is the Tennessee consumer finance license?",
        a: "It is the industrial loan and thrift registration, filed on NMLS with the Department of Financial Institutions. For fiscal year 2026-2027 the annual supervision fee for that registration is $795, effective November 1, 2026.",
      },
      {
        q: "What is the Tennessee consumer lending license for a flex loan?",
        a: "A flex loan plan needs a flexible credit license under Tenn. Code Ann. section 45-12-103. The Department says a flex loan is a noncommercial loan for personal, family, or household purposes. The fiscal year 2026-2027 supervision fee for a flexible credit licensee is $1,195.",
      },
      {
        q: "What is the Tennessee industrial loan and thrift bond?",
        a: "Section 45-5-202(d) requires a $50,000 surety bond or letter of credit, one for the registrant regardless of how many offices it has. A registrant that makes residential mortgage loans uses section 45-5-202(c) instead, including a $200,000 surety bond for the first period of that residential mortgage activity.",
      },
      {
        q: "Does Tennessee have a marketplace lending license or a business lending license?",
        a: "The Department's consumer lending list does not name either license. Marketplace or business lending that is done as an industrial loan and thrift company uses that registration. A bank or another lender already supervised by a state or federal agency is outside the chapter under section 45-5-104.",
      },
      {
        q: "Does a Tennessee commercial mortgage need this license?",
        a: "A commercial mortgage that is not a residential mortgage loan is outside the Chapter 13 mortgage lender license. Section 45-13-105(25) limits that license to loans primarily for personal, family, or household use secured by a dwelling. Residential mortgage lending is the Tennessee mortgage page, not this registration, unless the lender is an industrial loan and thrift registrant making those residential loans.",
      },
      {
        q: "What is a Tennessee consumer lender license?",
        a: "It is the industrial loan and thrift registration, or a flexible credit license when the product is a flex loan. As of December 2026 the fiscal year 2026-2027 supervision fee is $795 for the registration and $1,195 for a flexible credit license. The Department does not publish another license under the consumer lender name.",
      },
      {
        q: "Does Tennessee issue a commercial lending license?",
        a: "No license by that name is on the Department's consumer lending list. A company making loans as an industrial loan and thrift registrant uses that registration. A commercial mortgage that is not a residential mortgage loan is outside the Chapter 13 mortgage lender license.",
      },
      {
        q: "Does Tennessee issue a business lending license?",
        a: "No. The Department's consumer lending list does not name a business lending license. Business lending done as an industrial loan and thrift company uses that registration. A bank or another lender already supervised by a state or federal agency is outside the chapter under section 45-5-104.",
      },
    ],
    steps: [
      {
        name: "Pick the Tennessee lending authority",
        text: "Use the industrial loan and thrift registration for that business. Use a flexible credit license for a flex loan plan. The Department does not publish a marketplace lending license or a business lending license.",
      },
      {
        name: "File on NMLS",
        text: "The Department's industrial loan and thrift page and flexible credit page both say applications, amendments, and renewals are filed on NMLS.",
      },
      {
        name: "Pay the fiscal year 2026-2027 supervision fee",
        text: "Pay $795 for an industrial loan and thrift registration or $1,195 for a flexible credit license. The fee is effective November 1, 2026 and is paid with the new or renewal application.",
      },
      {
        name: "File the industrial loan and thrift bond",
        text: "File the $50,000 bond or letter of credit under section 45-5-202(d), or the residential mortgage bond under section 45-5-202(c) if the company makes those loans. The first residential mortgage period uses a $200,000 surety bond.",
      },
      {
        name: "Separate commercial mortgage from this registration",
        text: "Read section 45-13-105(25) before treating a commercial mortgage as a Chapter 13 mortgage license. Residential mortgage filings are on the Tennessee mortgage page.",
      },
    ],
  },
  "ohio/money-transmitters": {
    lastVerified: "2026-11-03",
    title: "Who needs an Ohio money transmitter license",
    description:
      "Who needs an Ohio money transmitter or money service business license, how to tell if a company needs one, and which states require the license.",
    h1: "Who needs an Ohio money transmitter license",
    related: [
      { href: "/directory/money-transmitters", anchor: "Which states require a money transmitter license" },
      { href: "/states/montana/money-transmitters", anchor: "Montana money service business license" },
      { href: "/guides/nmls", anchor: "How NMLS filings work" },
      { href: "/states/ohio/lending", anchor: "Consumer lending in Ohio" },
    ],
    fee: {
      value: "Ohio application fee $5,000 for a new money transmitter license. The NMLS License Requirements and Fees Chart lists a license registration fee of $0 and an NMLS processing fee of $120 for this license. The NMLS company initial setup fee is $120.",
      sources: [OH_DFI, OH_APP, NMLS_CHART, NMLS_PROCESSING],
    },
    bond: {
      value: "Minimum security device $300,000. The Division's money transmitter resources page states that minimum and points to Revised Code section 1315. The NMLS chart lists the same $300,000 minimum surety bond and allows an alternate security device upload in place of an electronic surety bond.",
      sources: [OH_DFI, NMLS_CHART],
    },
    timeline: {
      value: "The Division's resources page does not state an application review-day count. Annual assessment bills are sent June 1 and are due July 1. Quarterly call reports are due within 45 days after quarter end.",
      sources: [OH_DFI],
    },
    sections: [
      {
        heading: "Who needs a money transmitter license",
        paragraphs: [
          "You need an Ohio money transmitter license when the business receives money or its equivalent from a person and delivers, pays, or makes it accessible to the same person or another person, for customers in Ohio. The Division's resources page states that definition and cites Revised Code section 1315.01(G). The new-application page says any person who receives money or its equivalent for transmission from a person in Ohio must be licensed before doing that business, unless an exemption applies.",
          "The same page treats cryptocurrency as money or its equivalent. Buying or selling cryptocurrency as a business, running a cryptocurrency kiosk, operating an exchange, or holding a hosted wallet that controls customer value generally needs the license. A developer that only writes wallet software and does not control the funds generally does not.",
        ],
      },
      {
        heading: "Money service business license",
        paragraphs: [
          "For Ohio, the money service business license is this money transmitter license, issued by the Division of Financial Institutions and filed on NMLS. Companies that transmit money, sell or issue payment instruments, or hold customer funds for later payment are the companies the license covers.",
          "FinCEN money services business registration is a separate federal filing. The Division says money services businesses generally must register with FinCEN. That registration does not replace the Ohio license. A change of control application filed with the Division costs $2,500.",
        ],
      },
      {
        heading: "Which states require a money transmitter license",
        paragraphs: [
          "Ohio requires one. The national page on this site lists the states. Montana does not issue a money transmitter license or a money service business license. A company that serves customers in more than one licensing state files in each of those states. One NMLS record is the filing system, not a national license.",
          "Net worth must stay at least $500,000, calculated under GAAP. The Division cites Revised Code section 1315.05. Licensees also hold permissible investments at least equal to outstanding money transmission obligations from persons in the United States, and they file audited financial statements within 120 days after fiscal year end.",
        ],
      },
    ],
    faqs: [
      {
        q: "Who needs a money transmitter license in Ohio?",
        a: "A company that receives money or its equivalent from a person in Ohio and delivers, pays, or makes it accessible to that person or someone else. The Division of Financial Institutions issues the license. File it on NMLS before serving those customers, unless a statutory exemption applies.",
      },
      {
        q: "How do I know if I need a money transmitter license?",
        a: "Ask whether the business receives money or its equivalent and then moves it or makes it accessible. The Division treats cryptocurrency as money or its equivalent. Crypto kiosks, exchanges, and hosted wallets that control customer value generally need the license. FinCEN registration does not answer the Ohio question.",
      },
      {
        q: "Is an Ohio money service business license the same license?",
        a: "Yes. Ohio's money service business license for this activity is the money transmitter license. FinCEN MSB registration is an additional federal filing, not a substitute.",
      },
      {
        q: "What states require a money transmitter license?",
        a: "Ohio does. The money transmitter directory on this site is the state-by-state list. Montana does not issue the license. File in each licensing state where the customers are.",
      },
      {
        q: "What do the Ohio application, bond, and net worth cost?",
        a: "The Division states a $5,000 application fee and a minimum security device of $300,000. Net worth must stay at least $500,000. The NMLS chart lists a $120 processing fee and a $0 license registration fee for this license. A change of control filing is $2,500.",
      },
    ],
    steps: [
      {
        name: "Test the Ohio activity",
        text: "Read the Division's money transmitter resources page. The license applies when the business receives money or its equivalent from a person in Ohio and delivers, pays, or makes it accessible.",
      },
      {
        name: "Separate FinCEN from the state license",
        text: "Register with FinCEN when the federal money services business definition is met. That registration never replaces the Ohio money transmitter license.",
      },
      {
        name: "File on NMLS and pay $5,000",
        text: "Request the Ohio money transmitter license on NMLS and pay the $5,000 application fee. The NMLS company processing fee is $120.",
      },
      {
        name: "File the security device and show net worth",
        text: "Maintain a security device of at least $300,000 and net worth of at least $500,000. The NMLS chart allows an alternate security device in place of an electronic surety bond.",
      },
      {
        name: "Plan the assessment calendar",
        text: "The resources page does not state a review-day count. Assessment bills go out June 1 and are due July 1. Quarterly call reports are due within 45 days after quarter end.",
      },
    ],
  },
  "texas/collection": {
    lastVerified: "2026-11-09",
    title: "Texas collection agency license",
    description:
      "No Texas collection agency license. Third-party collectors file a $10,000 surety bond with the Secretary of State. Finance Code section 392.101.",
    h1: "Texas collection agency license",
    related: [
      { href: "/directory/collection", anchor: "Licensed debt collectors by state" },
      { href: "/states/oklahoma/collection", anchor: "Collection agency rules in Oklahoma" },
      { href: "/states/texas/lending", anchor: "Consumer lending in Texas" },
    ],
    fee: {
      value: "No Secretary of State filing fee for the bond. The surety company sets the premium. Checked November 9, 2026.",
      sources: [TX_SOS_FAQ],
    },
    bond: {
      value:
        "$10,000. Finance Code section 392.101 says a third-party debt collector or credit bureau may not engage in debt collection unless it has obtained a surety bond in that amount, issued by a surety company authorized to do business in this state, and filed a copy with the secretary of state. The Secretary of State FAQ states the same bond amount and states that these businesses are not required to register. Checked November 9, 2026.",
      sources: [TX_FIN_392, TX_SOS_FAQ, TX_SOS_FORM],
    },
    timeline: {
      value: "Varies, see regulator",
      sources: [TX_FIN_392, TX_SOS_FAQ],
    },
    sections: [
      {
        heading: "What Finance Code section 392.101 requires",
        paragraphs: [
          "Texas does not issue a statewide collection agency license. Finance Code section 392.101 says a third-party debt collector or credit bureau may not engage in debt collection unless it has obtained a surety bond issued by a surety company authorized to do business in this state. A copy of the bond must be filed with the secretary of state. The bond must be in the amount of $10,000. It must be in favor of any person damaged by a violation of Chapter 392 and in favor of this state for the benefit of any person damaged by a violation of that chapter. Checked on the Texas Legislature statute site on November 9, 2026.",
          "The requirement is Finance Code section 392.101. It is not Occupations Code Chapter 396.",
        ],
      },
      {
        heading: "What the Secretary of State says",
        paragraphs: [
          "The Secretary of State FAQ, checked November 9, 2026, states that third-party debt collectors and credit bureaus are not required to register. They are required to file a $10,000 surety bond with the secretary of state before engaging in debt collection. The FAQ states there is no filing fee. The surety company sets the premium. The office describes itself as the filing office for the bond and states that it does not regulate collection practices.",
          "Form 2901, revised April 2026, says the bond and the form are submitted electronically through the SOS Portal. The form cites Finance Code section 392.101 and states the bond amount as ten thousand dollars.",
        ],
      },
    ],
    faqs: [
      {
        q: "Does Texas require a state collection agency license?",
        a: "No. Texas does not issue a statewide collection agency license. A third-party debt collector or credit bureau files a $10,000 surety bond with the Texas Secretary of State under Finance Code section 392.101. The Secretary of State states that these businesses are not required to register. Checked November 9, 2026.",
      },
      {
        q: "What surety bond does Finance Code section 392.101 require?",
        a: "A surety bond of $10,000 issued by a surety company authorized to do business in Texas. A copy of the bond must be filed with the secretary of state. The bond is in favor of any person damaged by a violation of Finance Code Chapter 392 and in favor of the state for the benefit of any person damaged by a violation of that chapter.",
      },
      {
        q: "Is there a filing fee for the Texas debt collector bond?",
        a: "The Secretary of State FAQ states there is no filing fee for the bond. The surety company sets the premium. Checked November 9, 2026.",
      },
      {
        q: "Where is the Texas third-party debt collector bond filed?",
        a: "File a copy of the bond with the Texas Secretary of State. Form 2901, revised April 2026, says to submit the bond and the form electronically through the SOS Portal.",
      },
      {
        q: "Does section 392.101 cover credit bureaus and attorneys?",
        a: "Section 392.101 applies to a third-party debt collector or a credit bureau. Section 392.001(7) leaves out an attorney collecting a debt as an attorney on behalf of and in the name of a client, unless the attorney has nonattorney employees who regularly solicit debts for collection or regularly contact debtors to collect or adjust debts.",
      },
    ],
    steps: [
      {
        name: "Read the statute and the Secretary of State FAQ",
        text: "Open Finance Code section 392.101 and the Secretary of State third-party debt collector FAQ. Both were checked on November 9, 2026.",
      },
      {
        name: "Obtain the surety bond",
        text: "Obtain a $10,000 surety bond from a surety company authorized to do business in Texas. The surety company sets the premium.",
      },
      {
        name: "File the bond with the Secretary of State",
        text: "File a copy of the bond and Form 2901 electronically through the SOS Portal. The Secretary of State FAQ states there is no filing fee.",
      },
      {
        name: "Keep other Texas licenses separate",
        text: "This bond is not an Office of Consumer Credit Commissioner, Department of Savings and Mortgage Lending, or Department of Banking license. Buying debt, making loans, or transmitting money can still require one of those authorities.",
      },
    ],
  },
  "florida/collection": {
    lastVerified: "2026-12-03",
    title: "Florida collection agency license",
    description:
      "Florida collection agency license: the consumer collection agency registration, a $200 fee, and where to check a company's licensing status.",
    h1: "Florida collection agency license",
    related: [
      { href: "/directory/collection", anchor: "Licensed debt collectors by state" },
      { href: "/states/georgia/collection", anchor: "Georgia collection agency license" },
      { href: "/states/arkansas/collection", anchor: "Arkansas collection agency license" },
      { href: "/guides/multi-state", anchor: "Multi-state collection filings" },
    ],
    fee: {
      value: "As of December 2026, Florida Statutes section 559.555(2)(b) sets a nonrefundable application fee of $200. Application fees may not be prorated for partial years of registration. The renewal fee is equal to that registration fee, so it is also $200. Fingerprint processing costs are paid by each control person. The statute does not set a dollar amount for those fingerprint costs.",
      sources: [FL_555, FL_CCA, FL_FORM],
    },
    bond: {
      value: "Florida Statutes section 559.555 does not require a surety bond for the consumer collection agency registration. As of December 2026 the items that section requires are the application, the $200 fee, and fingerprints for each control person.",
      sources: [FL_555],
    },
    timeline: {
      value: "As of December 2026, renewal is made between October 1 and December 31. Form OFR-559-101, effective September 9, 2015 and still the Office application form, says the registration period is January 1 to December 31 and that a registration not renewed by December 31 expires. The $200 fee on that form matches section 559.555.",
      sources: [FL_555, FL_FORM],
    },
    sections: [
      {
        heading: "Florida collection agency license",
        paragraphs: [
          "Florida calls this credential a consumer collection agency registration, not a separate license title. Section 559.553 says a person may not act as a consumer collection agency in Florida without registering and keeping that registration. The Office of Financial Regulation, Division of Consumer Finance, takes the filing. As of December 2026 the registration is filed in the Office REAL system, not on NMLS.",
          "The Office page says the registration covers collecting consumer debts asserted to be owed to another person, including a third-party collector. A registered consumer collection agency may also collect third-party commercial debts when less than half of its collection revenue comes from commercial claims.",
        ],
      },
      {
        heading: "Who is outside the registration",
        paragraphs: [
          "Section 559.553(3) lists who the registration does not cover: an original creditor, a member of The Florida Bar, a financial institution authorized to do business in Florida and any wholly owned subsidiary and affiliate, a licensed real estate broker, an insurance company authorized to do business in Florida, a consumer finance company and any wholly owned subsidiary and affiliate, a person licensed under chapter 520, an out-of-state consumer debt collector who does not solicit consumer debt accounts from credit grantors with a business presence in Florida, and an FDIC-insured institution or its subsidiary or affiliate.",
        ],
      },
    ],
    faqs: [
      {
        q: "What is a Florida collection agency license?",
        a: "It is the consumer collection agency registration under Florida Statutes section 559.555. As of December 2026 a person who acts as a consumer collection agency must register with the Office of Financial Regulation. The nonrefundable application fee is $200.",
      },
      {
        q: "How much does a Florida collection agency registration cost?",
        a: "The application fee is $200 and is not prorated. The renewal fee equals the registration fee, so it is also $200. Fingerprint costs for each control person are extra, and section 559.555 does not print that dollar amount.",
      },
      {
        q: "When do I renew a Florida consumer collection agency registration?",
        a: "Renew between October 1 and December 31. The Office form says the registration period runs from January 1 to December 31, and a registration that is not renewed by December 31 expires.",
      },
      {
        q: "Does Florida require a collection agency bond?",
        a: "Section 559.555 does not require a surety bond for the consumer collection agency registration. The section requires the application, the $200 fee, and fingerprints.",
      },
      {
        q: "Where do I check the licensing status of a collection company in Florida?",
        a: "Use the Office of Financial Regulation license search and look up the legal name. Collection agencies are one of the types on that search. A trade name is not the registration. This page does not state whether a named company, including Financial Recovery Services, is registered.",
      },
    ],
    steps: [
      {
        name: "Confirm the registration applies",
        text: "Read Florida Statutes sections 559.553 and 559.555. A consumer collection agency must register. The exemptions are in section 559.553(3).",
      },
      {
        name: "File in the REAL system",
        text: "Submit Form OFR-559-101 and the fees through the Office of Financial Regulation REAL system. This registration is not an NMLS filing.",
      },
      {
        name: "Pay $200 and complete fingerprints",
        text: "Pay the nonrefundable $200 application fee. Each control person submits fingerprints. The person being checked pays the fingerprint processing cost.",
      },
      {
        name: "Renew from October 1 to December 31",
        text: "The registration runs through December 31. File the renewal and the $200 renewal fee in that window.",
      },
    ],
  },
  "georgia/collection": {
    lastVerified: "2026-12-03",
    title: "Georgia collection agency license",
    description:
      "Georgia collection agency license: the Department of Banking and Finance does not regulate collection agencies or debt collectors. The FDCPA still applies.",
    h1: "Georgia collection agency license",
    related: [
      { href: "/directory/collection", anchor: "Licensed debt collectors by state" },
      { href: "/states/florida/collection", anchor: "Florida collection agency license" },
      { href: "/states/arkansas/collection", anchor: "Arkansas collection agency license" },
      { href: "/guides/multi-state", anchor: "Multi-state collection filings" },
    ],
    fee: {
      value: "As of December 2026, there is no collection agency registration fee. The Department of Banking and Finance states that it does not regulate collection agencies, debt collectors, or other entities or individuals collecting debts.",
      sources: [GA_DBF],
    },
    bond: {
      value: "No collection agency surety bond is published for this activity. The Department of Banking and Finance states that it does not regulate collection agencies or debt collectors.",
      sources: [GA_DBF],
    },
    timeline: {
      value: "There is no statewide collection agency application, so there is no review-day count. As of December 2026 the Department of Banking and Finance still says it does not regulate collection agencies.",
      sources: [GA_DBF],
    },
    sections: [
      {
        heading: "Georgia collection agency license",
        paragraphs: [
          "Georgia does not issue a collection agency license. As of December 2026 the Department of Banking and Finance debt collection page says the Department does not regulate collection agencies, debt collectors, or other entities or individuals collecting debts. Collectors who contact Georgia consumers still follow the FDCPA.",
          "A complaint about a collector who is not an attorney can go to the Georgia Attorney General. This page does not state whether a named company is licensed, because the state does not keep a collection agency license record.",
        ],
      },
    ],
    faqs: [],
    steps: [
      {
        name: "Read the Department of Banking and Finance page",
        text: "Open the debt collection page. It states that the Department does not regulate collection agencies or debt collectors.",
      },
      {
        name: "Do not file a collection application with the Department",
        text: "There is no statewide collection agency application. A lending license is a different filing.",
      },
      {
        name: "Follow the FDCPA",
        text: "Collectors who contact Georgia consumers still follow the Fair Debt Collection Practices Act.",
      },
    ],
  },
  "arkansas/collection": {
    lastVerified: "2026-12-03",
    title: "Arkansas collection agency license",
    description:
      "Arkansas collection agency license from the State Board of Collection Agencies. The license fee is $125, and the surety bond starts at $10,000.",
    h1: "Arkansas collection agency license",
    related: [
      { href: "/directory/collection", anchor: "Licensed debt collectors by state" },
      { href: "/states/florida/collection", anchor: "Florida collection agency license" },
      { href: "/states/georgia/collection", anchor: "Georgia collection agency license" },
      { href: "/guides/multi-state", anchor: "Multi-state collection filings" },
    ],
    fee: {
      value: "As of December 2026, the Board licensing forms charge a license fee of $125, a manager registration fee of $20, and a collector registration fee of $20 per collector. Renewal is $125 plus $20 per collector. 17 CAR section 280-201 cites the $125 license fee and the $20 employee registration fee in Arkansas Code section 17-24-305(a).",
      sources: [AR_FORMS, AR_RULE, AR_BOARD],
    },
    bond: {
      value: "As of December 2026, the surety bond is at least $10,000 for up to five collectors, at least $20,000 for six to 12 collectors, and at least $25,000 for more than 12 collectors. Each office location needs its own license and bond. The bond must show the agency's current physical address.",
      sources: [AR_FORMS, AR_RULE],
    },
    timeline: {
      value: "Licenses expire June 30. The Board accepts renewal applications from April 1 until June 30 and no longer accepts late renewals. A new license issued on or after March 1 remains active until June 30 of the following year. Collecting without a valid license after June 30 can bring a penalty of $50 to $500 per day.",
      sources: [AR_FORMS, AR_RULE],
    },
    sections: [
      {
        heading: "Arkansas collection agency license",
        paragraphs: [
          "The State Board of Collection Agencies says a collection agency must be licensed if it is located in Arkansas or if it contacts debtors in Arkansas. As of December 2026 the Board is part of the Arkansas Department of Labor and Licensing, and applications go through the Enterprise Licensing and Permitting portal. This is not an NMLS filing.",
          "The licensing period in 17 CAR section 280-201 runs from July 1 to June 30. Collectors, solicitors, and managers are registered for that period. A license is not transferable.",
        ],
      },
    ],
    faqs: [
      {
        q: "What is an Arkansas collection agency license?",
        a: "It is the license from the Arkansas State Board of Collection Agencies for an agency located in Arkansas or one that contacts debtors in Arkansas. As of December 2026 the license fee is $125. The surety bond is at least $10,000, $20,000, or $25,000 based on the number of collectors.",
      },
      {
        q: "Where do I file an Arkansas collection agency license?",
        a: "File with the State Board of Collection Agencies through its Enterprise Licensing and Permitting portal. The Board, not the banking department, issues the license.",
      },
      {
        q: "When does an Arkansas collection agency license expire?",
        a: "It expires June 30. Renewal applications are accepted from April 1 until June 30. A new license issued on or after March 1 remains active until June 30 of the following year. The renewal fee is $125 plus $20 per collector.",
      },
      {
        q: "Where do I check the licensing status of a collection company in Arkansas?",
        a: "Ask the Arkansas State Board of Collection Agencies and search the legal name. A trade name is not the license. This page does not state whether a named company, including Financial Recovery Services, is licensed.",
      },
    ],
    steps: [
      {
        name: "Confirm the Board is the desk",
        text: "The State Board of Collection Agencies licenses an agency located in Arkansas or one that contacts debtors in Arkansas.",
      },
      {
        name: "File the $125 license fee and the bond",
        text: "Pay the $125 license fee, register the manager for $20, and register each collector for $20. File a bond of at least $10,000, $20,000, or $25,000 based on collector count.",
      },
      {
        name: "Use a separate license for each location",
        text: "17 CAR section 280-201 requires a separate license and surety bond for each office.",
      },
      {
        name: "Renew by June 30",
        text: "Submit the renewal from April 1 through June 30. The Board does not accept late renewals.",
      },
    ],
  },
  "wyoming/money-transmitters": {
    lastVerified: "2026-12-03",
    title: "Wyoming money transmitter license",
    description:
      "Wyoming money transmitter license for services to Wyoming residents, the statutory security device, and the Division of Banking filing on NMLS.",
    h1: "Wyoming money transmitter license",
    related: [
      { href: "/directory/money-transmitters", anchor: "Money transmitter license requirements by state" },
      { href: "/states/wyoming/collection", anchor: "Wyoming collection agency license" },
      { href: "/states/wyoming/lending", anchor: "Consumer lending in Wyoming" },
      { href: "/guides/nmls", anchor: "How NMLS filings work" },
    ],
    fee: {
      value: "As of December 2026, Wyoming Statute 40-22-109 sets a nonrefundable application fee not to exceed $3,000 for each license, in the amount the commissioner sets by rule. The NMLS License Requirements and Fees Chart checked October 13, 2026 lists an application fee of $2,500, a license registration fee of $0, and an NMLS processing fee of $120 for the Money Transmitter License. The Division of Banking application page checked December 3, 2026 requires the filing on NMLS and does not restate those chart amounts.",
      sources: [WY_109, NMLS_CHART, WY_MT_APP],
    },
    bond: {
      value: "As of December 2026, Wyoming Statute 40-22-106 requires a surety bond, irrevocable letter of credit, or similar security device of $10,000 or two and one-half times the outstanding payment instruments, whichever is greater, not to exceed $500,000. The licensee may deposit approved cash or securities in place of that device. The NMLS chart checked October 13, 2026 lists a minimum surety bond of $10,000 and allows an alternate security device upload.",
      sources: [WY_106, NMLS_CHART],
    },
    timeline: {
      value: "The Division of Banking application page does not state a review-day count. Applications and later license activity are filed on NMLS.",
      sources: [WY_MT_APP],
    },
    sections: [
      {
        heading: "Who needs a Wyoming money transmitter license",
        paragraphs: [
          "Wyoming Statute 40-22-103 says no person shall engage in the business of money transmission without a license, except a person exempt under section 40-22-104. A person is engaged in that business if the person advertises, offers, or provides services to Wyoming residents for personal, family, or household use, including over the internet. The statute has applied since October 1, 2003. The Division of Banking regulates money transmitters.",
          "An authorized delegate or subdelegate acting within a written contract described in section 40-22-118 does not need a separate license. A separate license is required for each business name. Section 40-22-104 lists exemptions, including specified banks and credit unions and certain virtual-currency activity.",
        ],
      },
    ],
    faqs: [
      {
        q: "Who needs a Wyoming money transmitter license?",
        a: "A person who advertises, offers, or provides money transmission to Wyoming residents for personal, family, or household use, unless section 40-22-104 exempts that person. File with the Division of Banking on NMLS. As of December 2026 the security device starts at $10,000.",
      },
      {
        q: "What is the Wyoming money transmitter application fee?",
        a: "Section 40-22-109 caps the nonrefundable application fee at $3,000, in the amount the commissioner sets by rule. The NMLS chart checked October 13, 2026 lists $2,500, a $0 license registration fee, and a $120 NMLS processing fee. The Division page checked December 3, 2026 does not restate those chart amounts.",
      },
      {
        q: "What bond does a Wyoming money transmitter need?",
        a: "Section 40-22-106 sets the security device at $10,000 or two and one-half times outstanding payment instruments, whichever is greater, and not more than $500,000. Approved cash or securities can stand in for the device.",
      },
      {
        q: "Does an authorized delegate need a separate Wyoming license?",
        a: "No, when the delegate acts within the written contract described in section 40-22-118. Each business name still needs its own license under section 40-22-103.",
      },
    ],
    steps: [
      {
        name: "Test section 40-22-103",
        text: "The license applies when money transmission is advertised, offered, or provided to Wyoming residents for personal, family, or household use, unless section 40-22-104 exempts the person.",
      },
      {
        name: "File on NMLS",
        text: "The Division of Banking requires money transmitter applications and license activity on NMLS.",
      },
      {
        name: "Budget the application fee",
        text: "The statute caps the fee at $3,000. The October 13, 2026 NMLS chart lists $2,500 plus a $120 processing fee and a $0 registration fee.",
      },
      {
        name: "File the security device",
        text: "Provide at least $10,000, or two and one-half times outstanding payment instruments if that amount is greater, and not more than $500,000.",
      },
    ],
  },
  "north-dakota/lending": {
    lastVerified: "2026-12-03",
    title: "North Dakota consumer lending license",
    description:
      "North Dakota consumer lending license: the money broker license covers consumer and commercial lending, with the fee, bond, and renewal on this page.",
    h1: "North Dakota consumer lending license",
    related: [
      { href: "/directory/lending", anchor: "Consumer lending licenses by state" },
      { href: "/states/tennessee/lending", anchor: "Tennessee consumer finance license" },
      { href: "/states/louisiana/lending", anchor: "Louisiana consumer lending license" },
      { href: "/states/north-dakota/money-transmitters", anchor: "Money transmitter license in North Dakota" },
    ],
    fee: {
      value: "As of December 2026, NDCC 13-04.1-04 requires a $400 investigation fee, which is not refundable, and a $400 annual license fee, plus a $50 annual fee for each branch registered to engage in money brokering. The Department's non-depository FAQ states the same $400, $400, and $50 amounts and says NMLS processing, background, and credit-report charges are additional. The FAQ does not print the NMLS processing dollar amount.",
      sources: [ND_CODE, ND_FAQ],
    },
    bond: {
      value: "As of December 2026, NDCC 13-04.1-04.1 requires each licensee to maintain a surety bond of not less than $50,000 in a form the commissioner prescribes. NDCC 13-04.1-04.2 requires continuous minimum net worth of $25,000.",
      sources: [ND_CODE],
    },
    timeline: {
      value: "The Department says the renewal period begins November 1 and closes December 31. NDCC 13-04.1-05 says the license expires December 31, and the renewal application must be submitted 30 days before expiration, with the annual fees. A delinquent renewal can add a $50 fee. The FAQ does not state an application review-day count.",
      sources: [ND_FAQ, ND_CODE],
    },
    sections: [
      {
        heading: "North Dakota consumer lending license",
        paragraphs: [
          "The consumer lending license in North Dakota is the money broker license. NDCC 13-04.1-02 requires it for money brokering when the borrower lives in North Dakota. The Department defines money brokering as arranging or providing loans or leases, or soliciting the right to find lenders or provide loans, for persons or businesses that want funds for any purpose. The Department says that definition includes both consumer and commercial lending.",
          "There is no separate license named consumer finance license. Deferred presentment is a different Department license. The Department does not require a physical office in the state for the money broker license. Banks, credit unions, and the other entities listed in NDCC 13-04.1-02.1 are outside the chapter.",
        ],
      },
    ],
    faqs: [
      {
        q: "What is the North Dakota consumer lending license?",
        a: "It is the money broker license issued by the Department of Financial Institutions and filed on NMLS. It applies when the borrower lives in North Dakota. As of December 2026 the investigation fee is $400, and the annual license fee is $400.",
      },
      {
        q: "Does North Dakota have a consumer finance license?",
        a: "Not as a separate license. Consumer lending uses the money broker license. The Department's money broker FAQ does not list a consumer finance license beside it.",
      },
      {
        q: "Does commercial lending need a North Dakota license?",
        a: "Yes. The Department says the money broker definition includes both consumer and commercial lending. File the money broker license when the borrower lives in North Dakota, unless an exemption in NDCC 13-04.1-02.1 applies.",
      },
      {
        q: "What bond and net worth does a North Dakota money broker need?",
        a: "A surety bond of not less than $50,000, and continuous net worth of at least $25,000. Each registered branch adds a $50 annual fee.",
      },
      {
        q: "How do I check whether a company holds a North Dakota money broker license?",
        a: "The Department says non-bank and credit union money brokers are on NMLS, and the lookup is NMLS Consumer Access. Search the legal name. This page does not state whether a named company is licensed.",
      },
    ],
    steps: [
      {
        name: "Use the money broker license",
        text: "Consumer and commercial lending to a North Dakota borrower use the money broker license, unless NDCC 13-04.1-02.1 exempts the lender.",
      },
      {
        name: "File on NMLS and pay $400 plus $400",
        text: "Pay the $400 investigation fee and the $400 annual license fee. Add $50 for each registered branch. NMLS charges are extra.",
      },
      {
        name: "File the $50,000 bond and show $25,000 net worth",
        text: "Maintain a surety bond of at least $50,000 and net worth of at least $25,000.",
      },
      {
        name: "Renew before the license expires",
        text: "The Department's renewal window is November 1 through December 31. The statute says the license expires December 31, and the renewal is due 30 days before that date.",
      },
    ],
  },
  "louisiana/lending": {
    lastVerified: "2026-12-03",
    title: "Louisiana consumer lending license",
    description:
      "Louisiana consumer finance and consumer lending use the licensed lender consumer loan license. Commercial lending does not. Installment loans use it.",
    h1: "Louisiana consumer lending license",
    related: [
      { href: "/directory/lending", anchor: "Consumer lending licenses by state" },
      { href: "/states/tennessee/lending", anchor: "Tennessee consumer finance license" },
      { href: "/states/north-dakota/lending", anchor: "North Dakota consumer lending license" },
      { href: "/states/louisiana/money-transmitters", anchor: "Money transmitter license in Louisiana" },
    ],
    fee: {
      value: "As of December 2026, the Office of Financial Institutions says the licensed lender application fee is $650, payable through NMLS, and the annual renewal fee is $500 per location, due by December 31. A renewal received after December 31 is assessed a $100 late fee per location. Louisiana Revised Statutes section 9:3561.1 sets the initial application, survey, and license fee at $650 and the annual renewal fee at $500, payable on or before December 31. The Office does not print an NMLS processing dollar amount.",
      sources: [LA_FAQ, LA_FEE],
    },
    bond: {
      value: "The Office says a licensed lender does not file a surety bond and does not have a minimum net worth requirement. It does require a bank letter showing $25,000 of unencumbered cash on deposit at application. That cash balance does not have to be maintained after the license is issued.",
      sources: [LA_FAQ],
    },
    timeline: {
      value: "If the application is complete at the start, the Office says normal licensure time is about 4 to 6 weeks. The applicant may not make consumer loans until the license is issued. Renewal is due by December 31. The Office says renewal applications are due no later than February 28. Section 9:3561.1 says the license lapses if the renewal fee and the late fee are not received before March 1.",
      sources: [LA_FAQ, LA_FEE],
    },
    sections: [
      {
        heading: "Louisiana consumer lending license",
        paragraphs: [
          "The Office of Financial Institutions calls this a licensed lender license for a company or sole proprietorship that makes consumer loans from a location in Louisiana or from a location outside Louisiana. A consumer loan company uses this license. As of December 2026 the application fee is $650. Each location pays its own license fee.",
          "An installment loan to a consumer for personal, family, or household purposes is a consumer loan under this license. The licensed lender FAQ does not list a separate installment loan license or a separate consumer finance license. Commercial, business, and agricultural credit is excluded from the Louisiana Consumer Credit Law, and the Office says that lending does not need this license.",
        ],
      },
    ],
    faqs: [
      {
        q: "What is a Louisiana consumer lending license?",
        a: "It is the licensed lender consumer loan license from the Office of Financial Institutions, filed on NMLS. As of December 2026 the application fee is $650, and the annual renewal is $500 per location.",
      },
      {
        q: "Is there a Louisiana consumer finance license?",
        a: "The Office does not publish a separate consumer finance license on the licensed lender page. Consumer finance lending to consumers uses the licensed lender consumer loan license.",
      },
      {
        q: "What license does a Louisiana consumer loan company need?",
        a: "The licensed lender consumer loan license. It is required for consumer lending from a Louisiana location or from an out-of-state location. Each location pays a separate license fee.",
      },
      {
        q: "Is an installment loan a separate Louisiana license?",
        a: "No. An installment loan for personal, family, or household purposes is a consumer loan under the licensed lender license. The licensed lender FAQ does not list a separate installment loan license.",
      },
      {
        q: "Does commercial lending need a Louisiana consumer loan license?",
        a: "No. The Office says credit for business, commercial, or agricultural purposes is excluded from the Louisiana Consumer Credit Law, and licensure is not required.",
      },
      {
        q: "Where is the consumer lender license listed by state?",
        a: "This page is Louisiana. The consumer lending directory lists the license name and the agency for the other states. Louisiana's consumer lender license is the licensed lender consumer loan license.",
      },
    ],
    steps: [
      {
        name: "Confirm the loan is a consumer loan",
        text: "Consumer loans need the licensed lender license. Business, commercial, and agricultural credit does not.",
      },
      {
        name: "File on NMLS and pay $650",
        text: "Pay the $650 application fee through NMLS. Show a bank letter for $25,000 of unencumbered cash. There is no surety bond.",
      },
      {
        name: "Wait for the license",
        text: "The Office says a complete application normally takes about 4 to 6 weeks. Do not make consumer loans before the license is issued.",
      },
      {
        name: "Renew by December 31",
        text: "Pay $500 per location by December 31. A late renewal adds $100 per location. The statute says the license lapses if the renewal fee and late fee are not received before March 1.",
      },
    ],
  },
};

const SEO_KEYS = [
  "colorado/collection",
  "wyoming/collection",
  "tennessee/lending",
  "ohio/money-transmitters",
  "montana/money-transmitters",
  "texas/collection",
  "florida/collection",
  "georgia/collection",
  "arkansas/collection",
  "wyoming/money-transmitters",
  "north-dakota/lending",
  "louisiana/lending",
] as const;

function assertRefreshCopy(key: string, item: VerifiedRequirement) {
  if (!item.title || item.title.length > 60) throw new Error(`${key} title length ${item.title?.length ?? 0}`);
  if (!item.description || item.description.length < 120 || item.description.length > 155) {
    throw new Error(`${key} description length ${item.description?.length ?? 0}`);
  }
  if (!item.h1) throw new Error(`${key} is missing an h1`);
  if (!item.related || item.related.length < 2 || item.related.length > 4) {
    throw new Error(`${key} related link count ${item.related?.length ?? 0}`);
  }
  const blob = JSON.stringify(item);
  if (blob.includes("\u2014") || blob.includes("\u2013")) throw new Error(`${key} contains an em dash or en dash`);
  if (/cornerstone/i.test(blob)) throw new Error(`${key} mentions Cornerstone`);
  if (/jeff/i.test(blob)) throw new Error(`${key} names the owner`);
  for (const link of item.related) {
    if (!link.href.startsWith("/")) throw new Error(`${key} related link is not internal`);
  }
  for (const faq of item.faqs) {
    if (!faq.q.endsWith("?")) throw new Error(`${key} question is missing punctuation`);
  }
}

for (const key of SEO_KEYS) {
  const item = verifiedRequirements[key];
  if (!item) throw new Error(`Missing verified requirement for ${key}`);
  assertRefreshCopy(key, item);
}

export function getVerifiedRequirement(stateSlug: string, licenseSlug: string): VerifiedRequirement | undefined {
  return verifiedRequirements[`${stateSlug}/${licenseSlug}`];
}

export function emptyCell(): CitedCell {
  return empty;
}
