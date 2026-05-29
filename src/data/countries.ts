export interface CountryData {
  name: string;
  code: string;
  prefix: string;
  smsRate: number; // USD per SMS
  voiceRate: number; // USD per minute
  latency: number; // ms
  reliability: number; // percentage
  mnoCount: number; // connected carrier partners
}

export const countriesData: CountryData[] = [
  { name: "United States", code: "US", prefix: "+1", smsRate: 0.0045, voiceRate: 0.0120, latency: 45, reliability: 99.98, mnoCount: 4 },
  { name: "United Kingdom", code: "GB", prefix: "+44", smsRate: 0.0055, voiceRate: 0.0140, latency: 50, reliability: 99.95, mnoCount: 5 },
  { name: "India", code: "IN", prefix: "+91", smsRate: 0.0022, voiceRate: 0.0090, latency: 120, reliability: 99.92, mnoCount: 6 },
  { name: "Singapore", code: "SG", prefix: "+65", smsRate: 0.0060, voiceRate: 0.0150, latency: 42, reliability: 99.99, mnoCount: 3 },
  { name: "Australia", code: "AU", prefix: "+61", smsRate: 0.0065, voiceRate: 0.0180, latency: 85, reliability: 99.96, mnoCount: 4 },
  { name: "Germany", code: "DE", prefix: "+49", smsRate: 0.0072, voiceRate: 0.0160, latency: 52, reliability: 99.97, mnoCount: 4 },
  { name: "Japan", code: "JP", prefix: "+81", smsRate: 0.0080, voiceRate: 0.0220, latency: 95, reliability: 99.98, mnoCount: 4 },
  { name: "Brazil", code: "BR", prefix: "+55", smsRate: 0.0038, voiceRate: 0.0110, latency: 140, reliability: 99.78, mnoCount: 3 },
  { name: "Canada", code: "CA", prefix: "+1", smsRate: 0.0045, voiceRate: 0.0120, latency: 45, reliability: 99.98, mnoCount: 3 },
  { name: "United Arab Emirates", code: "AE", prefix: "+971", smsRate: 0.0085, voiceRate: 0.0240, latency: 78, reliability: 99.94, mnoCount: 3 },
  { name: "South Africa", code: "ZA", prefix: "+27", smsRate: 0.0042, voiceRate: 0.0130, latency: 135, reliability: 99.81, mnoCount: 4 },
  { name: "France", code: "FR", prefix: "+33", smsRate: 0.0068, voiceRate: 0.0145, latency: 48, reliability: 99.95, mnoCount: 4 },
  { name: "Indonesia", code: "ID", prefix: "+62", smsRate: 0.0031, voiceRate: 0.0105, latency: 160, reliability: 99.82, mnoCount: 5 },
  { name: "Malaysia", code: "MY", prefix: "+60", smsRate: 0.0040, voiceRate: 0.0115, latency: 88, reliability: 99.91, mnoCount: 3 },
  { name: "Vietnam", code: "VN", prefix: "+84", smsRate: 0.0028, voiceRate: 0.0095, latency: 115, reliability: 99.85, mnoCount: 3 },
  { name: "Mexico", code: "MX", prefix: "+52", smsRate: 0.0035, voiceRate: 0.0110, latency: 98, reliability: 99.88, mnoCount: 4 },
  { name: "Spain", code: "ES", prefix: "+34", smsRate: 0.0059, voiceRate: 0.0135, latency: 54, reliability: 99.96, mnoCount: 3 },
  { name: "Netherlands", code: "NL", prefix: "+31", smsRate: 0.0052, voiceRate: 0.0125, latency: 44, reliability: 99.99, mnoCount: 3 },
  { name: "Switzerland", code: "CH", prefix: "+41", smsRate: 0.0078, voiceRate: 0.0205, latency: 46, reliability: 99.98, mnoCount: 3 },
  { name: "Turkey", code: "TR", prefix: "+90", smsRate: 0.0049, voiceRate: 0.0128, latency: 72, reliability: 99.90, mnoCount: 3 },
  { name: "Colombia", code: "CO", prefix: "+57", smsRate: 0.0039, voiceRate: 0.0118, latency: 118, reliability: 99.83, mnoCount: 3 },
  { name: "Bangladesh", code: "BD", prefix: "+880", smsRate: 0.0020, voiceRate: 0.0085, latency: 145, reliability: 99.68, mnoCount: 4 },
  { name: "Egypt", code: "EG", prefix: "+20", smsRate: 0.0033, voiceRate: 0.0100, latency: 110, reliability: 99.80, mnoCount: 3 },
  { name: "Nigeria", code: "NG", prefix: "+234", smsRate: 0.0029, voiceRate: 0.0098, latency: 155, reliability: 99.70, mnoCount: 4 },
  { name: "Afghanistan", code: "AF", prefix: "+93", smsRate: 0.0050, voiceRate: 0.0190, latency: 195, reliability: 99.10, mnoCount: 2 },
  { name: "Argentina", code: "AR", prefix: "+54", smsRate: 0.0041, voiceRate: 0.0122, latency: 130, reliability: 99.84, mnoCount: 3 },
  { name: "Denmark", code: "DK", prefix: "+45", smsRate: 0.0062, voiceRate: 0.0142, latency: 48, reliability: 99.98, mnoCount: 3 },
  { name: "Finland", code: "FI", prefix: "+358", smsRate: 0.0064, voiceRate: 0.0148, latency: 55, reliability: 99.99, mnoCount: 3 },
  { name: "Sweden", code: "SE", prefix: "+46", smsRate: 0.0060, voiceRate: 0.0140, latency: 50, reliability: 99.99, mnoCount: 3 },
  { name: "Hong Kong SAR China", code: "HK", prefix: "+852", smsRate: 0.0058, voiceRate: 0.0138, latency: 56, reliability: 99.98, mnoCount: 3 },
  { name: "Thailand", code: "TH", prefix: "+66", smsRate: 0.0033, voiceRate: 0.0102, latency: 102, reliability: 99.89, mnoCount: 4 },
  { name: "Philippines", code: "PH", prefix: "+63", smsRate: 0.0034, voiceRate: 0.0110, latency: 138, reliability: 99.85, mnoCount: 3 },
  { name: "New Zealand", code: "NZ", prefix: "+64", smsRate: 0.0068, voiceRate: 0.0178, latency: 110, reliability: 99.96, mnoCount: 3 },
  { name: "Saudi Arabia", code: "SA", prefix: "+966", smsRate: 0.0082, voiceRate: 0.0210, latency: 82, reliability: 99.93, mnoCount: 3 },
  { name: "Italy", code: "IT", prefix: "+39", smsRate: 0.0061, voiceRate: 0.0139, latency: 58, reliability: 99.96, mnoCount: 4 }
];
