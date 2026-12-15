// Static option lists for the pricing estimator (/pricing/estimator).
// Ported from the original Base44 app so the estimator can live on this
// site and email submissions instead of writing to the Base44 database.
import { Building2, Stethoscope, FlaskConical, Microscope, Landmark, Shield, Home, BedDouble, Heart, Briefcase, Ribbon } from "lucide-react";

export const estimatorSolutions = [
  { slug: "hospitals", name: "Hospitals & Health Systems", shortName: "Hospitals", icon: Building2, includedPlatforms: ["Passport", "Nexus", "CHIP", "LifeLab", "LifeData", "VIMA"] },
  { slug: "clinics", name: "Clinics & Primary Care", shortName: "Clinics", icon: Stethoscope, includedPlatforms: ["Passport", "Nexus", "CHIP", "LifeData"] },
  { slug: "laboratories", name: "Laboratories & Diagnostics", shortName: "Laboratories", icon: FlaskConical, includedPlatforms: ["LifeLab", "Nexus", "LifeData"] },
  { slug: "clinical-research", name: "Clinical Research", shortName: "Research", icon: Microscope, includedPlatforms: ["LifeResearch", "Passport", "Nexus", "LifeData", "VIMA"] },
  { slug: "ministry-of-health", name: "Ministry of Health", shortName: "Government", icon: Landmark, includedPlatforms: ["Passport", "Nexus", "CHIP", "LifeLab", "LifeData", "VIMA", "LifeResearch"] },
  { slug: "insurance", name: "Insurance Companies & Payers", shortName: "Payers", icon: Shield, includedPlatforms: ["Passport", "Nexus", "LifeData", "LifeCommerce", "VIMA"] },
  { slug: "home-healthcare", name: "Home Healthcare", shortName: "Home Care", icon: Home, includedPlatforms: ["Passport", "Nexus", "LifeData", "VIMA"] },
  { slug: "nursing-homes", name: "Nursing Homes", shortName: "Nursing Homes", icon: BedDouble, includedPlatforms: ["Passport", "Nexus", "LifeData", "VIMA"] },
  { slug: "community-health", name: "Community Health", shortName: "Community", icon: Heart, includedPlatforms: ["Passport", "Nexus", "LifeData", "VIMA"] },
  { slug: "disease-care", name: "Disease Care & Health Associations", shortName: "Associations", icon: Ribbon, includedPlatforms: ["Passport", "Nexus", "LifeData", "LifeResearch", "VIMA"] },
  { slug: "employers", name: "Employers", shortName: "Employers", icon: Briefcase, includedPlatforms: ["Passport", "Nexus", "LifeData", "VIMA"] },
];

export const capabilitiesList = [
  "Telemedicine", "VIMA AI", "Dynamic Consent", "LifeHealth Connect",
  "Laboratory Integration", "Advanced Analytics", "X-Validator",
  "Device Integration", "Payments", "Research & Registries", "Genomics", "Document Management",
];

export const deploymentOptions = [
  "Public Cloud", "Dedicated Private Cloud", "Hybrid", "On-Premises", "Sovereign Cloud", "Not Sure",
];

export const currencyOptions = [
  { value: "USD", label: "USD — US Dollar" },
  { value: "UGX", label: "UGX — Ugandan Shilling" },
  { value: "EUR", label: "EUR — Euro" },
  { value: "GBP", label: "GBP — British Pound" },
  { value: "NGN", label: "NGN — Nigerian Naira" },
  { value: "KES", label: "KES — Kenyan Shilling" },
  { value: "ZAR", label: "ZAR — South African Rand" },
];

export const scaleFields = {
  hospitals: [
    { key: "hospitals", label: "Number of Hospitals" },
    { key: "beds", label: "Number of Beds" },
    { key: "clinicians", label: "Number of Clinicians" },
    { key: "patients", label: "Annual Patient Volume" },
  ],
  clinics: [
    { key: "clinics", label: "Number of Clinics" },
    { key: "clinicians", label: "Number of Clinicians" },
    { key: "visits", label: "Monthly Patient Visits" },
  ],
  laboratories: [
    { key: "labs", label: "Number of Laboratories" },
    { key: "analyzers", label: "Number of Analyzers" },
    { key: "tests", label: "Annual Test Volume" },
    { key: "users", label: "Number of Users" },
  ],
  "clinical-research": [
    { key: "studies", label: "Number of Studies" },
    { key: "sites", label: "Number of Sites" },
    { key: "participants", label: "Number of Participants" },
    { key: "researchUsers", label: "Number of Research Users" },
  ],
  "ministry-of-health": [
    { key: "population", label: "Population Covered" },
    { key: "facilities", label: "Number of Facilities" },
    { key: "workers", label: "Number of Health Workers" },
  ],
  insurance: [
    { key: "lives", label: "Covered Lives" },
    { key: "partners", label: "Number of Care Partners" },
    { key: "internalUsers", label: "Number of Internal Users" },
  ],
  "home-healthcare": [
    { key: "caregivers", label: "Number of Caregivers" },
    { key: "patients", label: "Number of Active Patients" },
    { key: "branches", label: "Number of Branches" },
    { key: "visits", label: "Monthly Visits" },
  ],
  "nursing-homes": [
    { key: "facilities", label: "Number of Facilities" },
    { key: "beds", label: "Number of Beds/Residents" },
    { key: "clinicalUsers", label: "Number of Clinical Users" },
  ],
  "community-health": [
    { key: "workers", label: "Number of Health Workers" },
    { key: "population", label: "Population Covered" },
    { key: "facilities", label: "Number of Facilities" },
  ],
  "disease-care": [
    { key: "registeredPatients", label: "Number of Registered Patients" },
    { key: "programmes", label: "Number of Care Programmes" },
    { key: "partnerFacilities", label: "Number of Partner Facilities" },
    { key: "researchStudies", label: "Number of Research Studies" },
  ],
  employers: [
    { key: "employees", label: "Number of Employees" },
    { key: "locations", label: "Number of Locations" },
  ],
};
