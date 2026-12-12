import { states } from "./states";

/** Date the statute and regulator pages in this table were read. */
export const MONEY_TRANSMITTER_CHECKED = "2026-12-07";
export const MONEY_TRANSMITTER_CHECKED_LABEL = "December 7, 2026";

export interface StatuteCite {
  citation: string;
  url: string;
}

export interface RegulatorLink {
  name: string;
  url: string;
}

export interface MoneyTransmitterLicenseRow {
  stateSlug: string;
  required?: "Yes" | "No";
  statute?: StatuteCite;
  regulator?: RegulatorLink;
  checked?: string;
}

const checked = MONEY_TRANSMITTER_CHECKED;

function yes(
  stateSlug: string,
  statute: StatuteCite,
  regulator?: RegulatorLink,
): MoneyTransmitterLicenseRow {
  return { stateSlug, required: "Yes", statute, regulator, checked };
}

/**
 * Each filled cell comes from a state statute or regulator page fetched on the checked date.
 * A missing cell was not verified, so it is omitted.
 */
export const moneyTransmitterLicenseRows: MoneyTransmitterLicenseRow[] = [
  { stateSlug: "alabama" },
  { stateSlug: "alaska" },
  yes("arizona", {
    citation: "Ariz. Rev. Stat. § 6-1207",
    url: "https://www.azleg.gov/ars/6/01207.htm",
  }),
  { stateSlug: "arkansas" },
  yes("california", {
    citation: "Cal. Fin. Code § 2030",
    url: "https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=FIN&sectionNum=2030.",
  }),
  { stateSlug: "colorado" },
  yes(
    "connecticut",
    {
      citation: "Conn. Gen. Stat. § 36a-597",
      url: "https://www.cga.ct.gov/current/pub/chap_668.htm#sec_36a-597",
    },
    {
      name: "Connecticut Department of Banking",
      url: "https://portal.ct.gov/dob",
    },
  ),
  { stateSlug: "delaware" },
  yes(
    "district-of-columbia",
    {
      citation: "D.C. Code § 26-1002",
      url: "https://code.dccouncil.gov/us/dc/council/code/sections/26-1002",
    },
    {
      name: "Department of Insurance, Securities and Banking",
      url: "https://disb.dc.gov/",
    },
  ),
  yes(
    "florida",
    {
      citation: "Fla. Stat. § 560.204",
      url: "https://www.flsenate.gov/Laws/Statutes/2026/560.204",
    },
    {
      name: "Office of Financial Regulation",
      url: "https://flofr.gov/",
    },
  ),
  { stateSlug: "georgia" },
  yes(
    "hawaii",
    {
      citation: "Haw. Rev. Stat. § 489D-3",
      url: "https://data.capitol.hawaii.gov/hrscurrent/Vol11_Ch0476-0490/HRS0489D/HRS_0489D-0003.htm",
    },
    {
      name: "Division of Financial Institutions",
      url: "https://cca.hawaii.gov/dfi/",
    },
  ),
  yes(
    "idaho",
    {
      citation: "Idaho Code § 26-2903",
      url: "https://legislature.idaho.gov/statutesrules/idstat/Title26/T26CH29/SECT26-2903/",
    },
    {
      name: "Department of Finance",
      url: "https://www.finance.idaho.gov/",
    },
  ),
  yes(
    "illinois",
    {
      citation: "205 ILCS 658/5-1",
      url: "https://www.ilga.gov/documents/legislation/ilcs/documents/020506580K5-1.htm",
    },
    {
      name: "Illinois Department of Financial and Professional Regulation",
      url: "https://idfpr.illinois.gov/",
    },
  ),
  { stateSlug: "indiana" },
  yes("iowa", {
    citation: "Iowa Code § 533C.301",
    url: "https://www.legis.iowa.gov/docs/code/533C.301.pdf",
  }),
  yes(
    "kansas",
    {
      citation: "K.S.A. 9-562",
      url: "https://osbckansas.gov/legal/kmta_2026.pdf",
    },
    {
      name: "Office of the State Bank Commissioner",
      url: "https://osbckansas.gov/legal/kmta_2026.pdf",
    },
  ),
  yes(
    "kentucky",
    {
      citation: "Ky. Rev. Stat. § 286.11-005",
      url: "https://apps.legislature.ky.gov/law/statutes/statute.aspx?id=14946",
    },
    {
      name: "Department of Financial Institutions",
      url: "https://kfi.ky.gov/",
    },
  ),
  yes("louisiana", {
    citation: "La. Rev. Stat. § 6:1039",
    url: "https://www.legis.la.gov/legis/Law.aspx?d=105668",
  }),
  yes(
    "maine",
    {
      citation: "32 M.R.S. § 6087",
      url: "https://www.mainelegislature.org/legis/statutes/32/title32sec6087.html",
    },
    {
      name: "Bureau of Financial Institutions",
      url: "https://www.maine.gov/pfr/financialinstitutions/",
    },
  ),
  yes(
    "maryland",
    {
      citation: "Md. Code, Fin. Inst. § 12-405",
      url: "https://mgaleg.maryland.gov/mgawebsite/Laws/StatuteText?article=gfi&section=12-405&enactments=false",
    },
    {
      name: "Office of Financial Regulation",
      url: "https://www.labor.maryland.gov/finance/",
    },
  ),
  yes("massachusetts", {
    citation: "Mass. Gen. Laws ch. 169B, § 4",
    url: "https://malegislature.gov/Laws/GeneralLaws/PartI/TitleXXII/Chapter169B/Section4",
  }),
  yes(
    "michigan",
    {
      citation: "Mich. Comp. Laws § 487.1011",
      url: "https://www.legislature.mi.gov/Laws/MCL?objectName=mcl-487-1011",
    },
    {
      name: "Department of Insurance and Financial Services",
      url: "https://www.michigan.gov/difs",
    },
  ),
  yes("minnesota", {
    citation: "Minn. Stat. § 53B.36",
    url: "https://www.revisor.mn.gov/statutes/cite/53B.36",
  }),
  { stateSlug: "mississippi" },
  { stateSlug: "missouri" },
  {
    stateSlug: "montana",
    required: "No",
    statute: {
      citation: "Montana Code Annotated Title 32",
      url: "https://mca.legmt.gov/bills/mca/title_0320/chapters_index.html",
    },
    regulator: {
      name: "Banking and Financial Institutions Division",
      url: "https://banking.mt.gov/BFID/",
    },
    checked,
  },
  yes(
    "nebraska",
    {
      citation: "Neb. Rev. Stat. § 8-2709",
      url: "https://nebraskalegislature.gov/laws/statutes.php?statute=8-2709",
    },
    {
      name: "Nebraska Department of Banking and Finance",
      url: "https://ndbf.nebraska.gov/",
    },
  ),
  yes(
    "nevada",
    {
      citation: "Nev. Rev. Stat. § 671.040",
      url: "https://www.leg.state.nv.us/NRS/NRS-671.html",
    },
    {
      name: "Financial Institutions Division",
      url: "https://www.fid.nv.gov/",
    },
  ),
  { stateSlug: "new-hampshire" },
  { stateSlug: "new-jersey" },
  { stateSlug: "new-mexico" },
  { stateSlug: "new-york" },
  yes("north-carolina", {
    citation: "N.C. Gen. Stat. § 53-208.43",
    url: "https://www.ncleg.gov/EnactedLegislation/Statutes/HTML/ByArticle/Chapter_53/Article_16B.html",
  }),
  yes(
    "north-dakota",
    {
      citation: "N.D. Cent. Code § 13-09.1-09",
      url: "https://ndlegis.gov/cencode/t13c09-1.pdf",
    },
    {
      name: "North Dakota Department of Financial Institutions",
      url: "https://www.nd.gov/dfi/",
    },
  ),
  yes(
    "ohio",
    {
      citation: "Ohio Rev. Code § 1315.02",
      url: "https://codes.ohio.gov/ohio-revised-code/section-1315.02",
    },
    {
      name: "Ohio Division of Financial Institutions",
      url: "https://com.ohio.gov/divisions-and-programs/financial-institutions/money-transmitters/guides-and-resources/money-transmitter-resources",
    },
  ),
  { stateSlug: "oklahoma" },
  yes(
    "oregon",
    {
      citation: "Or. Rev. Stat. § 717.205",
      url: "https://www.oregonlegislature.gov/bills_laws/ors/ors717.html",
    },
    {
      name: "Oregon Division of Financial Regulation",
      url: "https://dfr.oregon.gov/Pages/index.aspx",
    },
  ),
  { stateSlug: "pennsylvania" },
  yes("rhode-island", {
    citation: "R.I. Gen. Laws § 19-14-2",
    url: "https://webserver.rilegislature.gov/Statutes/TITLE19/19-14/19-14-2.HTM",
  }),
  yes(
    "south-carolina",
    {
      citation: "S.C. Code Ann. § 35-11-200",
      url: "https://www.scstatehouse.gov/code/t35c011",
    },
    {
      name: "South Carolina Attorney General",
      url: "https://www.scag.gov/",
    },
  ),
  yes(
    "south-dakota",
    {
      citation: "S.D. Codified Laws § 51A-17-59",
      url: "https://sdlegislature.gov/api/Statutes/Statute/51A-17-59",
    },
    {
      name: "Division of Banking",
      url: "https://dlr.sd.gov/banking/",
    },
  ),
  { stateSlug: "tennessee" },
  { stateSlug: "texas" },
  { stateSlug: "utah" },
  yes(
    "vermont",
    {
      citation: "Vt. Stat. Ann. tit. 8, § 2505",
      url: "https://legislature.vermont.gov/statutes/section/08/079/02505",
    },
    {
      name: "Department of Financial Regulation",
      url: "https://dfr.vermont.gov/",
    },
  ),
  yes(
    "virginia",
    {
      citation: "Va. Code Ann. § 6.2-1929",
      url: "https://law.lis.virginia.gov/vacode/6.2-1929/",
    },
    {
      name: "Bureau of Financial Institutions",
      url: "https://www.scc.virginia.gov/regulated-industries/bureau-of-financial-institutions/",
    },
  ),
  yes(
    "washington",
    {
      citation: "Wash. Rev. Code § 19.230.030",
      url: "https://app.leg.wa.gov/RCW/default.aspx?cite=19.230.030",
    },
    {
      name: "Washington State Department of Financial Institutions",
      url: "https://dfi.wa.gov/money-services",
    },
  ),
  yes(
    "west-virginia",
    {
      citation: "W. Va. Code § 32A-2-2",
      url: "https://code.wvlegislature.gov/32A-2-2/",
    },
    {
      name: "WV Division of Financial Institutions",
      url: "https://dfi.wv.gov/",
    },
  ),
  yes(
    "wisconsin",
    {
      citation: "Wis. Stat. § 217.05",
      url: "https://docs.legis.wisconsin.gov/document/statutes/217.05",
    },
    {
      name: "Department of Financial Institutions",
      url: "https://dfi.wi.gov/Pages/Home.aspx",
    },
  ),
  { stateSlug: "wyoming" },
];

function assertLicenseTable() {
  if (moneyTransmitterLicenseRows.length !== states.length) {
    throw new Error("Money transmitter license table is not 51 jurisdictions");
  }
  moneyTransmitterLicenseRows.forEach((row, index) => {
    const state = states[index];
    if (!state || row.stateSlug !== state.slug) {
      throw new Error(`License table row ${index} is not ${state?.slug ?? "missing"}`);
    }
    const blob = JSON.stringify(row);
    if (blob.includes("\u2014") || blob.includes("\u2013")) {
      throw new Error(`${row.stateSlug} license row contains an em dash or en dash`);
    }
    if (/\bhonest(ly)?\b/i.test(blob)) throw new Error(`${row.stateSlug} license row uses a forbidden word`);
    if (/cornerstone/i.test(blob)) throw new Error(`${row.stateSlug} license row mentions Cornerstone`);
    if (/\bN\/A\b/.test(blob)) throw new Error(`${row.stateSlug} license row uses an N/A placeholder`);
    const filled = Boolean(row.required || row.statute || row.regulator);
    if (filled && row.checked !== MONEY_TRANSMITTER_CHECKED) {
      throw new Error(`${row.stateSlug} checked date is missing`);
    }
    if (!filled && row.checked) throw new Error(`${row.stateSlug} has a checked date without a verified cell`);
    if (row.required && row.required !== "Yes" && row.required !== "No") {
      throw new Error(`${row.stateSlug} license answer is not yes or no`);
    }
    for (const url of [row.statute?.url, row.regulator?.url]) {
      if (url && !url.startsWith("https://")) throw new Error(`${row.stateSlug} link is not https`);
    }
  });
  const montana = moneyTransmitterLicenseRows.find((row) => row.stateSlug === "montana");
  if (montana?.required !== "No") throw new Error("Montana license row is not No");
  if (!montana.statute?.citation.includes("Title 32")) {
    throw new Error("Montana statute citation dropped Title 32");
  }
}

assertLicenseTable();

export function verifiedMoneyTransmitterRowCount(): number {
  return moneyTransmitterLicenseRows.filter((row) => row.required).length;
}
