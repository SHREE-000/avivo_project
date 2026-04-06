require("dotenv").config();
const mysql = require("mysql2/promise");

const USERS = [
  { first_name: "Emily",   last_name: "Johnson",  email: "emily.johnson@x.dummyjson.com",  phone: "+81 965-431-3024", age: 28, gender: "female", image_url: "https://dummyjson.com/icon/emilys/128",   company_name: "Dooley, Kozey and Cronin",      company_department: "Support",    role: "Support Specialist",       address_line: "626 Main Street", city: "Phoenix",      state: "Mississippi", country: "United States", postal_code: "29112" },
  { first_name: "Michael", last_name: "Williams", email: "michael.williams@x.dummyjson.com",phone: "+49 258-627-6644", age: 35, gender: "male",   image_url: "https://dummyjson.com/icon/michaelw/128", company_name: "Kemmer, Ernser and Crisp",      company_department: "Marketing",  role: "Marketing Analyst",        address_line: "385 Fifth Street", city: "Houston",     state: "Alabama",     country: "United States", postal_code: "38807" },
  { first_name: "Sophia",  last_name: "Brown",    email: "sophia.brown@x.dummyjson.com",    phone: "+81 210-652-2785", age: 42, gender: "female", image_url: "https://dummyjson.com/icon/sophiab/128",  company_name: "Predovic and Sons",             company_department: "Engineering",role: "Software Engineer",        address_line: "1642 Elm Street",  city: "Portland",    state: "Oregon",      country: "United States", postal_code: "52802" },
  { first_name: "James",   last_name: "Davis",    email: "james.davis@x.dummyjson.com",     phone: "+49 614-958-9364", age: 45, gender: "male",   image_url: "https://dummyjson.com/icon/jamesd/128",   company_name: "Zemlak-Pagac",                  company_department: "Finance",    role: "Financial Analyst",        address_line: "2470 Maple Avenue", city: "Dallas",    state: "Hawaii",      country: "United States", postal_code: "68354" },
  { first_name: "Emma",    last_name: "Miller",   email: "emma.miller@x.dummyjson.com",     phone: "+91 759-776-1614", age: 30, gender: "female", image_url: "https://dummyjson.com/icon/emmaj/128",    company_name: "Dickens, Metz and Gutmann",     company_department: "HR",         role: "HR Manager",               address_line: "3329 Oak Street",  city: "Seattle",     state: "Montana",     country: "United States", postal_code: "95680" },
  { first_name: "Olivia",  last_name: "Wilson",   email: "olivia.wilson@x.dummyjson.com",   phone: "+91 822-989-3914", age: 22, gender: "female", image_url: "https://dummyjson.com/icon/oliviaw/128",  company_name: "Pagac-Lebsack",                 company_department: "Engineering",role: "DevOps Engineer",          address_line: "4882 Cedar Avenue",city: "Seattle",     state: "Washington",  country: "United States", postal_code: "52868" },
  { first_name: "Alexander",last_name: "Jones",   email: "alexander.jones@x.dummyjson.com", phone: "+61 258-400-1009", age: 53, gender: "male",   image_url: "https://dummyjson.com/icon/alexanderj/128",company_name: "Smitham-Prosacco",             company_department: "Sales",      role: "Sales Manager",            address_line: "1975 Birch Lane",  city: "Los Angeles", state: "California",  country: "United States", postal_code: "90001" },
  { first_name: "Ava",     last_name: "Taylor",   email: "ava.taylor@x.dummyjson.com",      phone: "+81 730-804-2892", age: 25, gender: "female", image_url: "https://dummyjson.com/icon/avat/128",     company_name: "Turner-Romaguera",              company_department: "Design",     role: "UX Designer",              address_line: "750 Willow Way",   city: "Miami",       state: "Florida",     country: "United States", postal_code: "30456" },
  { first_name: "Ethan",   last_name: "Martinez", email: "ethan.martinez@x.dummyjson.com",  phone: "+92 933-608-5081", age: 38, gender: "male",   image_url: "https://dummyjson.com/icon/ethanm/128",   company_name: "O'Reilly and Sons",             company_department: "Engineering",role: "Backend Developer",        address_line: "188 Pine Road",    city: "Chicago",     state: "Illinois",    country: "United States", postal_code: "60601" },
  { first_name: "Isabella",last_name: "Anderson", email: "isabella.anderson@x.dummyjson.com",phone:"+81 470-661-1540", age: 33, gender: "female", image_url: "https://dummyjson.com/icon/isabellaa/128",company_name: "Stamm LLC",                    company_department: "Marketing",  role: "Content Strategist",       address_line: "975 Maple Drive",  city: "Austin",      state: "Texas",       country: "United States", postal_code: "73301" },
  { first_name: "Liam",    last_name: "Thomas",   email: "liam.thomas@x.dummyjson.com",     phone: "+92 812-455-7373", age: 27, gender: "male",   image_url: "https://dummyjson.com/icon/liamt/128",    company_name: "Jacobson-Smitham",              company_department: "Support",    role: "Technical Support",        address_line: "643 Elm Street",   city: "Denver",      state: "Colorado",    country: "United States", postal_code: "80201" },
  { first_name: "Mia",     last_name: "Jackson",  email: "mia.jackson@x.dummyjson.com",     phone: "+49 569-960-5498", age: 29, gender: "female", image_url: "https://dummyjson.com/icon/miaj/128",     company_name: "Veum-Howe",                     company_department: "Finance",    role: "Accountant",               address_line: "321 Oak Avenue",   city: "Nashville",   state: "Tennessee",   country: "United States", postal_code: "37201" },
  { first_name: "Noah",    last_name: "White",    email: "noah.white@x.dummyjson.com",      phone: "+61 203-397-3864", age: 31, gender: "male",   image_url: "https://dummyjson.com/icon/noahw/128",    company_name: "Lakin-Eichmann",                company_department: "HR",         role: "Recruiter",                address_line: "789 Birch Blvd",   city: "Boston",      state: "Massachusetts",country: "United States", postal_code: "02101" },
  { first_name: "Charlotte",last_name: "Harris",  email: "charlotte.harris@x.dummyjson.com",phone:"+81 803-603-1385", age: 40, gender: "female", image_url: "https://dummyjson.com/icon/charlotteh/128",company_name: "Osinski-Denesik",              company_department: "Engineering",role: "QA Engineer",              address_line: "555 Cedar Street", city: "Atlanta",     state: "Georgia",     country: "United States", postal_code: "30301" },
  { first_name: "Oliver",  last_name: "Clark",    email: "oliver.clark@x.dummyjson.com",    phone: "+49 811-910-0491", age: 48, gender: "male",   image_url: "https://dummyjson.com/icon/oliverc/128",  company_name: "Kulas-Gutkowski",               company_department: "Sales",      role: "Account Executive",        address_line: "1023 Walnut Street",city:"Phoenix",     state: "Arizona",     country: "United States", postal_code: "85001" },
  { first_name: "Amelia",  last_name: "Lewis",    email: "amelia.lewis@x.dummyjson.com",    phone: "+91 970-284-1351", age: 36, gender: "female", image_url: "https://dummyjson.com/icon/amelial/128",  company_name: "Mosciski and Partners",         company_department: "Design",     role: "Product Designer",         address_line: "47 Spruce Court",  city: "San Diego",   state: "California",  country: "United States", postal_code: "92101" },
  { first_name: "Elijah",  last_name: "Robinson", email: "elijah.robinson@x.dummyjson.com", phone: "+92 505-898-1960", age: 23, gender: "male",   image_url: "https://dummyjson.com/icon/elijahr/128",  company_name: "Hegmann-Stamm",                 company_department: "Engineering",role: "Mobile Developer",         address_line: "800 Aspen Drive",  city: "Las Vegas",   state: "Nevada",      country: "United States", postal_code: "89101" },
  { first_name: "Harper",  last_name: "Walker",   email: "harper.walker@x.dummyjson.com",   phone: "+61 348-758-8738", age: 26, gender: "female", image_url: "https://dummyjson.com/icon/harperw/128",  company_name: "Will-Deckow",                   company_department: "Marketing",  role: "SEO Specialist",           address_line: "222 Poplar Lane",  city: "Portland",    state: "Oregon",      country: "United States", postal_code: "97201" },
  { first_name: "Benjamin",last_name: "Hall",     email: "benjamin.hall@x.dummyjson.com",   phone: "+49 171-659-4842", age: 55, gender: "male",   image_url: "https://dummyjson.com/icon/benjaminh/128",company_name: "Leannon-Beatty",               company_department: "Finance",    role: "CFO",                      address_line: "9 Redwood Place",  city: "New York",    state: "New York",    country: "United States", postal_code: "10001" },
  { first_name: "Evelyn",  last_name: "Young",    email: "evelyn.young@x.dummyjson.com",    phone: "+81 515-109-1639", age: 44, gender: "female", image_url: "https://dummyjson.com/icon/evelyny/128",  company_name: "Batz Group",                    company_department: "Support",    role: "Customer Success Manager", address_line: "3412 Chestnut Ave",city:"San Jose",     state: "California",  country: "United States", postal_code: "95101" },
  { first_name: "Lucas",   last_name: "Allen",    email: "lucas.allen@x.dummyjson.com",     phone: "+92 670-887-0777", age: 32, gender: "male",   image_url: "https://dummyjson.com/icon/lucasa/128",   company_name: "Trantow-Gleichner",             company_department: "Engineering",role: "Data Engineer",            address_line: "76 Magnolia Drive",city:"Philadelphia", state: "Pennsylvania",country: "United States", postal_code: "19101" },
  { first_name: "Chloe",   last_name: "Scott",    email: "chloe.scott@x.dummyjson.com",     phone: "+61 183-592-8097", age: 24, gender: "female", image_url: "https://dummyjson.com/icon/chloes/128",   company_name: "Robel Inc",                     company_department: "HR",         role: "HR Coordinator",           address_line: "550 Sequoia Trail",city:"Charlotte",    state: "North Carolina",country:"United States", postal_code: "28201" },
  { first_name: "Mason",   last_name: "Green",    email: "mason.green@x.dummyjson.com",     phone: "+49 293-804-0827", age: 37, gender: "male",   image_url: "https://dummyjson.com/icon/masong/128",   company_name: "Mertz-Gleason",                 company_department: "Sales",      role: "Business Development Rep", address_line: "8 Cypress Lane",   city:"Indianapolis", state: "Indiana",     country: "United States", postal_code: "46201" },
  { first_name: "Lily",    last_name: "Adams",    email: "lily.adams@x.dummyjson.com",      phone: "+91 937-187-3567", age: 21, gender: "female", image_url: "https://dummyjson.com/icon/lilya/128",    company_name: "Krajcik-Krajcik",               company_department: "Design",     role: "Graphic Designer",         address_line: "990 Juniper Road", city:"Columbus",     state: "Ohio",        country: "United States", postal_code: "43201" },
  { first_name: "Logan",   last_name: "Nelson",   email: "logan.nelson@x.dummyjson.com",    phone: "+81 603-442-6673", age: 50, gender: "male",   image_url: "https://dummyjson.com/icon/logann/128",   company_name: "Mueller-Renner",                company_department: "Engineering",role: "CTO",                      address_line: "23 Hazel Court",   city:"San Antonio",  state: "Texas",       country: "United States", postal_code: "78201" },
  { first_name: "Zoe",     last_name: "Carter",   email: "zoe.carter@x.dummyjson.com",      phone: "+92 447-835-4889", age: 34, gender: "female", image_url: "https://dummyjson.com/icon/zoec/128",     company_name: "Vandervort-Hand",               company_department: "Marketing",  role: "Brand Manager",            address_line: "67 Dogwood Street",city:"Jacksonville", state: "Florida",     country: "United States", postal_code: "32201" },
  { first_name: "Jackson", last_name: "Mitchell", email: "jackson.mitchell@x.dummyjson.com",phone:"+61 800-660-8058", age: 39, gender: "male",   image_url: "https://dummyjson.com/icon/jacksonm/128", company_name: "Schaden-Hirthe",                company_department: "Finance",    role: "Financial Controller",     address_line: "101 Willow Street",city:"Austin",       state: "Texas",       country: "United States", postal_code: "73344" },
  { first_name: "Aria",    last_name: "Perez",    email: "aria.perez@x.dummyjson.com",      phone: "+49 744-219-6612", age: 20, gender: "female", image_url: "https://dummyjson.com/icon/ariap/128",    company_name: "Beatty-Tremblay",               company_department: "Engineering",role: "Junior Developer",         address_line: "234 Cedar Ridge",  city:"San Francisco",state: "California",  country: "United States", postal_code: "94101" },
  { first_name: "Aiden",   last_name: "Roberts",  email: "aiden.roberts@x.dummyjson.com",   phone: "+91 827-345-6754", age: 43, gender: "male",   image_url: "https://dummyjson.com/icon/aidenr/128",   company_name: "Howe-Hessel",                   company_department: "Support",    role: "IT Support Manager",       address_line: "456 Spruce Blvd",  city:"Minneapolis",  state: "Minnesota",   country: "United States", postal_code: "55401" },
  { first_name: "Scarlett",last_name: "Turner",   email: "scarlett.turner@x.dummyjson.com", phone: "+81 956-673-2089", age: 31, gender: "female", image_url: "https://dummyjson.com/icon/scarlettt/128",company_name: "Brekke-Ratke",                 company_department: "Design",     role: "Creative Director",        address_line: "789 Maple Court",  city:"Detroit",      state: "Michigan",    country: "United States", postal_code: "48201" },
];

const INSERT_SQL = `
  INSERT INTO users
    (first_name, last_name, email, phone, age, gender, image_url,
     company_name, company_department, role,
     address_line, city, state, country, postal_code)
  VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  ON DUPLICATE KEY UPDATE
    phone            = VALUES(phone),
    company_name     = VALUES(company_name),
    company_department = VALUES(company_department),
    role             = VALUES(role),
    country          = VALUES(country),
    updated_at       = CURRENT_TIMESTAMP;
`;

(async () => {
  const conn = await mysql.createConnection({
    host: process.env.DB_HOST || "localhost",
    port: parseInt(process.env.DB_PORT || "3306", 10),
    user: process.env.DB_USER || "root",
    password: process.env.DB_PASSWORD || "",
    database: process.env.DB_NAME || "avivo_users",
  });

  try {
    for (const u of USERS) {
      await conn.execute(INSERT_SQL, [
        u.first_name, u.last_name, u.email, u.phone, u.age, u.gender, u.image_url,
        u.company_name, u.company_department, u.role,
        u.address_line, u.city, u.state, u.country, u.postal_code,
      ]);
    }
    console.log(`✅ Seeded ${USERS.length} users into avivo_users.users`);
  } catch (err) {
    console.error("❌ Seed failed:", err.message);
    process.exit(1);
  } finally {
    await conn.end();
  }
})();

