import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function seedMarkets(prisma: PrismaClient) {
  const marketsData = [
  { marketCode: 'AF', description: 'Afghanistan', market: 'AF - Afghanistan' },
  { marketCode: 'AX', description: 'Åland Islands', market: 'AX - Åland Islands' },
  { marketCode: 'AL', description: 'Albania', market: 'AL - Albania' },
  { marketCode: 'DZ', description: 'Algeria', market: 'DZ - Algeria' },
  { marketCode: 'AS', description: 'American Samoa', market: 'AS - American Samoa' },
  { marketCode: 'AD', description: 'Andorra', market: 'AD - Andorra' },
  { marketCode: 'AO', description: 'Angola', market: 'AO - Angola' },
  { marketCode: 'AI', description: 'Anguilla', market: 'AI - Anguilla' },
  { marketCode: 'AQ', description: 'Antarctica', market: 'AQ - Antarctica' },
  { marketCode: 'AG', description: 'Antigua and Barbuda', market: 'AG - Antigua and Barbuda' },
  { marketCode: 'AR', description: 'Argentina', market: 'AR - Argentina' },
  { marketCode: 'AM', description: 'Armenia', market: 'AM - Armenia' },
  { marketCode: 'AW', description: 'Aruba', market: 'AW - Aruba' },
  { marketCode: 'AU', description: 'Australia', market: 'AU - Australia' },
  { marketCode: 'AT', description: 'Austria', market: 'AT - Austria' },
  { marketCode: 'AZ', description: 'Azerbaijan', market: 'AZ - Azerbaijan' },
  { marketCode: 'BH', description: 'Bahrain', market: 'BH - Bahrain' },
  { marketCode: 'BS', description: 'Bahamas', market: 'BS - Bahamas' },
  { marketCode: 'BD', description: 'Bangladesh', market: 'BD - Bangladesh' },
  { marketCode: 'BB', description: 'Barbados', market: 'BB - Barbados' },
  { marketCode: 'BY', description: 'Belarus', market: 'BY - Belarus' },
  { marketCode: 'BE', description: 'Belgium', market: 'BE - Belgium' },
  { marketCode: 'BZ', description: 'Belize', market: 'BZ - Belize' },
  { marketCode: 'BJ', description: 'Benin', market: 'BJ - Benin' },
  { marketCode: 'BM', description: 'Bermuda', market: 'BM - Bermuda' },
  { marketCode: 'BT', description: 'Bhutan', market: 'BT - Bhutan' },
  { marketCode: 'BO', description: 'Bolivia', market: 'BO - Bolivia' },
  { marketCode: 'BQ', description: 'Bonaire', market: 'BQ - Bonaire' },
  { marketCode: 'BA', description: 'Bosnia and Herzegovina', market: 'BosBA - Bosnia and Herzegovina' },
  { marketCode: 'BW', description: 'Botswana', market: 'BW - Botswana' },
  { marketCode: 'BV', description: 'Bouvet Island', market: 'BV - Bouvet Island' },
  { marketCode: 'BR', description: 'Brazil', market: 'BR - Brazil' },
  { marketCode: 'IO', description: 'British Indian Ocean Territory', market: 'IO - British Indian Ocean Territory' },
  { marketCode: 'BN', description: 'Brunei Darussalam', market: 'BN - Brunei Darussalam' },
  { marketCode: 'BG', description: 'Bulgaria', market: 'BG - Bulgaria' },
  { marketCode: 'BF', description: 'Burkina Faso', market: 'BF - Burkina Faso' },
  { marketCode: 'BI', description: 'Burundi', market: 'BI - Burundi' },
  { marketCode: 'KH', description: 'Cambodia', market: 'KH - Cambodia' },
  { marketCode: 'CM', description: 'Cameroon', market: 'CM - Cameroon' },
  { marketCode: 'CA', description: 'Canada', market: 'CA - Canada' },
  { marketCode: 'CV', description: 'Cape Verde', market: 'CV - Cape Verde' },
  { marketCode: 'KY', description: 'Cayman Islands', market: 'KY - Cayman Islands' },
  { marketCode: 'CF', description: 'Central African Republic', market: 'CF - Central African Republic' },
  { marketCode: 'TD', description: 'Chad', market: 'TD - Chad' },
  { marketCode: 'CL', description: 'Chile', market: 'CL - Chile' },
  { marketCode: 'CN', description: 'China', market: 'CN - China' },
  { marketCode: 'CX', description: 'Christmas Island', market: 'CX - Christmas Island' },
  { marketCode: 'CC', description: 'Cocos - Keeling Islands', market: 'CC - Cocos - Keeling Islands' },
  { marketCode: 'CO', description: 'Colombia', market: 'CO - Colombia' },
  { marketCode: 'KM', description: 'Comoros', market: 'KM - Comoros' },
  { marketCode: 'CG', description: 'Congo, Congo-Brazzaville', market: 'CG - Congo, Congo-Brazzaville' },
  { marketCode: 'CD', description: 'Democratic Republic of the Congo, DRC', market: 'CD - Democratic Republic of the Congo, DRC' },
  { marketCode: 'CK', description: 'Cook Islands', market: 'CK - Cook Islands' },
  { marketCode: 'CR', description: 'Costa Rica', market: 'CR - Costa Rica' },
  { marketCode: 'CI', description: "Côte d'Ivoire", market: "CI - Côte d'Ivoire" },
  { marketCode: 'HR', description: 'Croatia', market: 'HR - Croatia' },
  { marketCode: 'CU', description: 'Cuba', market: 'CU - Cuba' },
  { marketCode: 'CW', description: 'Curaçao', market: 'CW - Curaçao' },
  { marketCode: 'CY', description: 'Cyprus', market: 'CY - Cyprus' },
  { marketCode: 'CZ', description: 'Czech Republic', market: 'CZ - Czech Republic' },
  { marketCode: 'DK', description: 'Denmark', market: 'DK - Denmark' },
  { marketCode: 'DJ', description: 'Djibouti', market: 'DJ - Djibouti' },
  { marketCode: 'DM', description: 'Dominica', market: 'DM - Dominica' },
  { marketCode: 'DO', description: 'Dominican Republic', market: 'DO - Dominican Republic' },
  { marketCode: 'EC', description: 'Ecuador', market: 'EC - Ecuador' },
  { marketCode: 'EG', description: 'Egypt', market: 'EG - Egypt' },
  { marketCode: 'SV', description: 'El Salvador', market: 'SV - El Salvador' },
  { marketCode: 'GQ', description: 'Equatorial Guinea', market: 'GQ - Equatorial Guinea' },
  { marketCode: 'ER', description: 'Eritrea', market: 'ER - Eritrea' },
  { marketCode: 'EE', description: 'Estonia', market: 'EE - Estonia' },
  { marketCode: 'ET', description: 'Ethiopia', market: 'ET - Ethiopia' },
  { marketCode: 'FK',description: 'Falkland Islands - Malvinas', market: 'FK - Falkland Islands - Malvinas' },
  { marketCode: 'FO',description: 'Faroe Islands', market: 'FO - Faroe Islands' },
  { marketCode: 'FJ',description: 'Fiji', market: 'FJ - Fiji' },
  { marketCode: 'FI', description: 'Finland', market: 'FI - Finland' },
  { marketCode: 'FR', description: 'France', market: 'FR - France' },
  { marketCode: 'GF', description: 'French Guiana', market: 'GF - French Guiana' },
  { marketCode: 'PF', description: 'French Polynesia', market: 'PF - French Polynesia' },
  { marketCode: 'TF', description: 'French Southern Territories', market: 'TF - French Southern Territories' },
  { marketCode: 'GA', description: 'Gabon', market: 'GA - Gabon' },
  { marketCode: 'GM', description: 'Gambia', market: 'GM - Gambia' },
  { marketCode: 'GE', description: 'Georgia', market: 'GE - Georgia' },
  { marketCode: 'DE', description: 'Germany', market: 'DE - Germany' },
  { marketCode: 'GH', description: 'Ghana', market: 'GH - Ghana' },
  { marketCode: 'GI', description: 'Gibraltar', market: 'GI - Gibraltar' },
  { marketCode: 'GR', description: 'Greece', market: 'GR - Greece' },
  { marketCode: 'GL', description: 'Greenland', market: 'GL - Greenland' },
  { marketCode: 'GD', description: 'Grenada', market: 'GD - Grenada' },
  { marketCode: 'GP', description: 'Guadeloupe', market: 'GP - Guadeloupe' },
  { marketCode: 'GU', description: 'Guam', market: 'GU - Guam' },
  { marketCode: 'GT', description: 'Guatemala', market: 'GT - Guatemala' },
  { marketCode: 'GG', description: 'Guernsey', market: 'GG - Guernsey' },
  { marketCode: 'GN', description: 'Guinea', market: 'GN - Guinea' },
  { marketCode: 'GW', description: 'Guinea-Bissau', market: 'GW - Guinea-Bissau' },
  { marketCode: 'GY', description: 'Guyana', market: 'GY - Guyana' },
  { marketCode: 'HT', description: 'Haiti', market: 'HT - Haiti' },
  { marketCode: 'HM', description: 'Heard Island and McDonald Islands', market: 'HM - Heard Island and McDonald Islands' },
  { marketCode: 'VA', description: 'Vatican City', market: 'VA - Vatican City' },
  { marketCode: 'HN', description: 'Honduras', market: 'HN - Honduras' },
  { marketCode: 'HK', description: 'Hong Kong', market: 'HK - Hong Kong' },
  { marketCode: 'HU', description: 'Hungary', market: 'HU - Hungary' },
  { marketCode: 'IS', description: 'Iceland', market: 'IS - Iceland' },
  { marketCode: 'IN', description: 'India', market: 'IN - India' },
  { marketCode: 'ID', description: 'Indonesia', market: 'ID - Indonesia' },
  { marketCode: 'IR', description: 'Iran', market: 'IR - Iran' },
  { marketCode: 'IQ', description: 'Iraq', market: 'IQ - Iraq' },
  { marketCode: 'IE', description: 'Ireland', market: 'IE - Ireland' },
  { marketCode: 'IM', description: 'Isle of Man', market: 'IM - Isle of Man' },
  { marketCode: 'IL', description: 'Israel', market: 'IL - Israel' },
  { marketCode: 'IT', description: 'Italy', market: 'IT - Italy' },
  { marketCode: 'JM', description: 'Jamaica', market: 'JM - Jamaica' },
  { marketCode: 'JP', description: 'Japan', market: 'JP - Japan' },
  { marketCode: 'JE', description: 'Jersey', market: 'JE - Jersey' },
  { marketCode: 'JO', description: 'Jordan', market: 'JO - Jordan' },
  { marketCode: 'KZ', description: 'Kazakhstan', market: 'KZ - Kazakhstan' },
  { marketCode: 'KE', description: 'Kenya', market: 'KE - Kenya' },
  { marketCode: 'KI', description: 'Kiribati', market: 'KI - Kiribati' },
  { marketCode: 'KP', description: 'North Korea', market: 'KP - North Korea' },
  { marketCode: 'KR', description: 'South Korea', market: 'KR - South Korea' },
  { marketCode: 'KW', description: 'Kuwait', market: 'KW - Kuwait' },
  { marketCode: 'KG', description: 'Kyrgyzstan', market: 'KG - Kyrgyzstan' },
  { marketCode: 'LA', description: "Lao People's Democratic Republic", market: "LA - Lao People's Democratic Republic" },
  { marketCode: 'LV', description: 'Latvia', market: 'LV - Latvia' },
  { marketCode: 'LB', description: 'Lebanon', market: 'LB - Lebanon' },
  { marketCode: 'LS', description: 'Lesotho', market: 'LS - Lesotho' },
  { marketCode: 'LR', description: 'Liberia', market: 'LR - Liberia' },
  { marketCode: 'LY', description: 'Libya', market: 'LY - Libya' },
  { marketCode: 'LI', description: 'Liechtenstein', market: 'LI - Liechtenstein' },
  { marketCode: 'LT', description: 'Lithuania', market: 'LT - Lithuania' },
  { marketCode: 'LU', description: 'Luxembourg', market: 'LU - Luxembourg' },
  { marketCode: 'MO', description: 'Macao', market: 'MO - Macao' },
  { marketCode: 'MG', description: 'Madagascar', market: 'MG - Madagascar' },
  { marketCode: 'MW', description: 'Malawi', market: 'MW - Malawi' },
  { marketCode: 'MY', description: 'Malaysia', market: 'MY - Malaysia' },
  { marketCode: 'MV', description: 'Maldives', market: 'MV - Maldives' },
  { marketCode: 'ML', description: 'Mali', market: 'ML - Mali' },
  { marketCode: 'MT', description: 'Malta', market: 'MT - Malta' },
  { marketCode: 'MH', description: 'Marshall Islands', market: 'MH - Marshall Islands' },
  { marketCode: 'MQ', description: 'Martinique', market: 'MQ - Martinique' },
  { marketCode: 'MR', description: 'Mauritania', market: 'MR - Mauritania' },
  { marketCode: 'MU', description: 'Mauritius', market: 'MU - Mauritius' },
  { marketCode: 'YT', description: 'Mayotte', market: 'YT - Mayotte' },
  { marketCode: 'MX', description: 'Mexico', market: 'MX - Mexico' },
  { marketCode: 'FM', description: 'Micronesia', market: 'FM - Micronesia' },
  { marketCode: 'MD', description: 'Moldova', market: 'MD - Moldova' },
  { marketCode: 'MC', description: 'Monaco', market: 'MC - Monaco' },
  { marketCode: 'MN', description: 'Mongolia', market: 'MN - Mongolia' },
  { marketCode: 'ME', description: 'Montenegro', market: 'ME - Montenegro' },
  { marketCode: 'MS', description: 'Montserrat', market: 'MS - Montserrat' },
  { marketCode: 'MA', description: 'Morocco', market: 'MA - Morocco' },
  { marketCode: 'MZ', description: 'Mozambique', market: 'MZ - Mozambique' },
  { marketCode: 'MM', description: 'Myanmar', market: 'MM - Myanmar' },
  { marketCode: 'NA', description: 'Namibia', market: 'NA - Namibia' },
  { marketCode: 'NR', description: 'Nauru', market: 'NR - Nauru' },
  { marketCode: 'NP', description: 'Nepal', market: 'NP - Nepal' },
  { marketCode: 'NL', description: 'Netherlands', market: 'NL - Netherlands' },
  { marketCode: 'NC', description: 'New Caledonia', market: 'NC - New Caledonia' },
  { marketCode: 'NZ', description: 'New Zealand', market: 'NZ - New Zealand' },
  { marketCode: 'NI', description: 'Nicaragua', market: 'NI - Nicaragua' },
  { marketCode: 'NE', description: 'Niger', market: 'NE - Niger' },
  { marketCode: 'NG', description: 'Nigeria', market: 'NG - Nigeria' },
  { marketCode: 'NU', description: 'Niue', market: 'NU - Niue' },
  { marketCode: 'NF', description: 'Norfolk Island', market: 'NF - Norfolk Island' },
  { marketCode: 'MP', description: 'Northern Mariana Islands', market: 'MP - Northern Mariana Islands' },
  { marketCode: 'NO', description: 'Norway', market: 'NO - Norway' },
  { marketCode: 'OM', description: 'Oman', market: 'OM - Oman' },
  { marketCode: 'PK', description: 'Pakistan', market: 'PK - Pakistan' },
  { marketCode: 'PW', description: 'Palau', market: 'PW - Palau' },
  { marketCode: 'PS', description: 'Palestine', market: 'PS - Palestine' },
  { marketCode: 'PA', description: 'Panama', market: 'PA - Panama' },
  { marketCode: 'PG', description: 'Papua New Guinea', market: 'PG - Papua New Guinea' },
  { marketCode: 'PY', description: 'Paraguay', market: 'PY - Paraguay' },
  { marketCode: 'PE', description: 'Peru', market: 'PE - Peru' },
  { marketCode: 'PH', description: 'Philippines', market: 'PH - Philippines' },
  { marketCode: 'PN', description: 'Pitcairn', market: 'PN - Pitcairn' },
  { marketCode: 'PL', description: 'Poland', market: 'PL - Poland' },
  { marketCode: 'PT', description: 'Portugal', market: 'PT - Portugal' },
  { marketCode: 'PR', description: 'Puerto Rico', market: 'PR - Puerto Rico' },
  { marketCode: 'QA', description: 'Qatar', market: 'QA - Qatar' },
  { marketCode: 'RE', description: 'Réunion', market: 'RE - ' },
  { marketCode: 'RO', description: 'Romania', market: 'RO - Romania' },
  { marketCode: 'RU', description: 'Russian Federation', market: 'RU - Russian Federation' },
  { marketCode: 'RW', description: 'Rwanda', market: 'RW - Rwanda' },
  { marketCode: 'BL', description: 'Saint Barthélemy', market: 'BL - Saint Barthélemy' },
  { marketCode: 'SH', description: 'Saint Helena', market: 'SH - Saint Helena' },
  { marketCode: 'KN', description: 'Saint Kitts and Nevis', market: 'KN - Saint Kitts and Nevis' },
  { marketCode: 'LC', description: 'Saint Lucia', market: 'LC - Saint Lucia' },
  { marketCode: 'MF', description: 'Saint Martin - French part', market: 'MF - Saint Martin - French part' },
  { marketCode: 'PM', description: 'Saint Pierre and Miquelon', market: 'PM - Saint Pierre and Miquelon' },
  { marketCode: 'VC', description: 'Saint Vincent and the Grenadines', market: 'VC - Saint Vincent and the Grenadines' },
  { marketCode: 'WS', description: 'Samoa', market: 'WS - Samoa' },
  { marketCode: 'SM', description: 'San Marino', market: 'SM - San Marino' },
  { marketCode: 'ST', description: 'Sao Tome and Principe', market: 'ST - Sao Tome and Principe' },
  { marketCode: 'SA', description: 'Saudi Arabia', market: 'SA - Saudi Arabia' },
  { marketCode: 'SN', description: 'Senegal', market: 'SN - Senegal' },
  { marketCode: 'RS', description: 'Serbia', market: 'RS - Serbia' },
  { marketCode: 'SC', description: 'Seychelles', market: 'SC - Seychelles' },
  { marketCode: 'SL', description: 'Sierra Leone', market: 'SL - Sierra Leone' },
  { marketCode: 'SG', description: 'Singapore', market: 'SG - Singapore' },
  { marketCode: 'SX', description: 'Sint Maarten - Dutch part', market: 'SX - Sint Maarten - Dutch part' },
  { marketCode: 'SK', description: 'Slovakia', market: 'SK - Slovakia' },
  { marketCode: 'SI', description: 'Slovenia', market: 'SI - Slovenia' },
  { marketCode: 'SB', description: 'Solomon Islands', market: 'SB - Solomon Islands' },
  { marketCode: 'SO', description: 'Somalia', market: 'SO - Somalia' },
  { marketCode: 'ZA', description: 'South Africa', market: 'ZA - South Africa' },
  { marketCode: 'GS', description: 'South Georgia and the South Sandwich Islands', market: 'GS - South Georgia and the South Sandwich Islands' },
  { marketCode: 'SS', description: 'South Sudan', market: 'SS - South Sudan' },
  { marketCode: 'ES', description: 'Spain', market: 'ES - Spain' },
  { marketCode: 'LK', description: 'Sri Lanka', market: 'LK - Sri Lanka' },
  { marketCode: 'SD', description: 'Sudan', market: 'SD - Sudan' },
  { marketCode: 'SR', description: 'Suriname', market: 'SR - Suriname' },
  { marketCode: 'SJ', description: 'Svalbard and Jan Mayen', market: 'SJ - Svalbard and Jan Mayen' },
  { marketCode: 'SZ', description: 'Swaziland', market: 'SZ - Swaziland' },
  { marketCode: 'SE', description: 'Sweden', market: 'SE - Sweden' },
  { marketCode: 'CH', description: 'Switzerland', market: 'CH - Switzerland' },
  { marketCode: 'SY', description: 'Syrian Arab Republic', market: 'SY - Syrian Arab Republic' },
  { marketCode: 'TW', description: 'Taiwan', market: 'TW - Taiwan' },
  { marketCode: 'TJ', description: 'Tajikistan', market: 'TJ - Tajikistan' },
  { marketCode: 'TZ', description: 'Tanzania', market: 'TZ - Tanzania' },
  { marketCode: 'TH', description: 'Thailand', market: 'TH - Thailand' },
  { marketCode: 'TL', description: 'Timor-Leste', market: 'TL - Timor-Leste' },
  { marketCode: 'TG', description: 'Togo', market: 'TG - Togo' },
  { marketCode: 'TK', description: 'Tokelau', market: 'TK - Tokelau' },
  { marketCode: 'TT', description: 'Trinidad and Tobago', market: 'TT - Trinidad and Tobago' },
  { marketCode: 'TN', description: 'Tunisia', market: 'TN - Tunisia' },
  { marketCode: 'TR', description: 'Turkey', market: 'TR - Turkey' },
  { marketCode: 'TM', description: 'Turkmenistan', market: 'TM - Turkmenistan' },
  { marketCode: 'TC', description: 'Turks and Caicos Islands', market: 'TC - Turks and Caicos Islands' },
  { marketCode: 'TV', description: 'Tuvalu', market: 'TV - Tuvalu' },
  { marketCode: 'UG', description: 'Uganda', market: 'UG - Uganda' },
  { marketCode: 'UA', description: 'Ukraine', market: 'UA - Ukraine' },
  { marketCode: 'AE', description: 'United Arab Emirates', market: 'AE - United Arab Emirates' },
  { marketCode: 'GB', description: 'United Kingdom', market: 'GB - United Kingdom' },
  { marketCode: 'US', description: 'United States', market: 'US - United States' },
  { marketCode: 'UM', description: 'United States Minor Outlying Islands', market: 'UM - United States Minor Outlying Islands' },
  { marketCode: 'UY', description: 'Uruguay', market: 'UY - Uruguay' },
  { marketCode: 'UZ', description: 'Uzbekistan', market: 'UZ - Uzbekistan'},
  { marketCode: 'VU', description: 'Vanuatu', market: 'VU - Vanuatu'},
  { marketCode: 'VE', description: 'Venezuela', market: 'VE - Venezuela'},
  { marketCode: 'VN', description: 'Vietnam', market: 'VN - Vietnam'},
  { marketCode: 'VG', description: 'Virgin Islands, British', market: 'VG - Virgin Islands, British'},
  { marketCode: 'VI', description: 'Virgin Islands, U.S.', market: 'VI - Virgin Islands, U.S.'},
  { marketCode: 'WF', description: 'Wallis and Futuna', market: 'WF - Wallis and Futuna'},
  { marketCode: 'EH', description: 'Western Sahara', market: 'EH - Western Sahara'},
  { marketCode: 'YE', description: 'Yemen', market: 'YE - Yemen'},
  { marketCode: 'ZM', description: 'Zambia', market: 'ZM - Zambia'},
  { marketCode: 'ZW', description: 'Zimbabwe', market: 'ZW - Zimbabwe'}
];
  console.log('Seeding markets...');
  
  for (const item of marketsData) {
    await prisma.market.create({
      data: {
        marketCode: item.marketCode,
        description: item.description,
        market: item.market,
        createdAt: new Date(),
      },
    });
  }
}

async function seedBidStatuses(prisma: PrismaClient) {
  const statuses = [
    { statusName: 'Pending' },
    { statusName: 'Bid-sent' },
    { statusName: 'Won' },
    { statusName: 'Lost' },
    { statusName: 'Closed' },
  ];

  console.log('Seeding Bid Statuses...');
  for (const status of statuses) {
    await prisma.bidStatus.upsert({
      where: { id: 0 }, 
      update: {},
      create: status,
    });
  }
}

async function seedInvoiceStaus(prisma: PrismaClient) {
  const statuses = [
    { id: 1, invoiceStatus: 'Pending' },
    { id: 2, invoiceStatus: 'Shared' },
    { id: 3, invoiceStatus: 'Payment Received' },
  ];

  for (const status of statuses) {
    await prisma.invoiceStatus.upsert({
      where: { id: status.id },
      update: {},
      create: status,
    });
  }
  console.log('Invoice statuses seeded!');
}

async function main() {
const permissions = [
  // Team
  { key: 'TEAM_ADD', name: 'Add Team' },
  { key: 'TEAM_GET_ALL', name: 'Get All Teams' },
  { key: 'TEAM_GET_BY_ID', name: 'Get Team By ID' },
  { key: 'TEAM_UPDATE', name: 'Update Team' },
  { key: 'TEAM_DELETE', name: 'Delete Team' },

  // Role
  { key: 'ROLE_ADD', name: 'Add Role' },
  { key: 'ROLE_GET_ALL', name: 'Get All Roles' },
  { key: 'ROLE_UPDATE', name: 'Update Role' },
  { key: 'ROLE_DELETE', name: 'Delete Role' },

  // User
  { key: 'USER_ADD', name: 'Add User' },
  { key: 'USER_GET_ALL', name: 'Get All Users' },
  { key: 'USER_GET_BY_ID', name: 'Get User By ID' },
  { key: 'USER_UPDATE', name: 'Update User' },
  { key: 'USER_DELETE', name: 'Delete User' },

  // Bid Type
  { key: 'BID_TYPE_ADD', name: 'Add Bid Type' },
  { key: 'BID_TYPE_VIEW', name: 'View Bid Types' },
  { key: 'BID_TYPE_UPDATE', name: 'Update Bid Type' },
  { key: 'BID_TYPE_DELETE', name: 'Delete Bid Type' },

  // ✅ NEW: Bid
  { key: 'BID_ADD', name: 'Add Bid' },
  { key: 'BID_GET_ALL', name: 'Get All Bids' },
  { key: 'BID_UPDATE', name: 'Update Bid' },
  { key: 'BID_DELETE', name: 'Delete Bid' },

  // ✅ NEW: Client
  { key: 'CLIENT_ADD', name: 'Add Client' },
  { key: 'CLIENT_UPDATE', name: 'Update Client' },
  { key: 'CLIENT_DELETE', name: 'Delete Client' },

  // ✅ NEW: Company
  { key: 'COMPANY_ADD', name: 'Add Company' },
  { key: 'COMPANY_UPDATE', name: 'Update Company' },
  { key: 'COMPANY_DELETE', name: 'Delete Company' },

  // ✅ NEW: Invoice
  { key: 'CREATE_INVOICE', name: 'Create Invoice' },
  { key: 'UPDATE_INVOICE', name: 'Update Invoice' },
  { key: 'DELETE_INVOICE', name: 'Delete Invoice' },

  // Market
  { key: 'MARKET_VIEW', name: 'View Markets' },
];

  for (const permission of permissions) {
    await prisma.permission.upsert({
      where: { key: permission.key },
      update: {},
      create: permission,
    });
  }
  console.log('Permissions seeded successfully');

  // Call the market seeding function
  //await seedMarkets(prisma);
  //console.log('Markets seeded successfully');

    await seedInvoiceStaus(prisma);
  console.log('Invoice Statuses seeded successfully');
}



main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });