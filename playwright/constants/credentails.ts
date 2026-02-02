import { encryptedCredentials } from '../pages/utils/Decryption';
import * as fs from 'fs';
import * as path from 'path';

// Credentials file path
const dataFilePath = path.join(__dirname, 'data.json');


// Read Data from the file
export function readJson(): any {
    try {
        if (!fs.existsSync(dataFilePath)) {
            return {};
        }
        const rawData = fs.readFileSync(dataFilePath, 'utf-8');
        return JSON.parse(rawData);
    } catch (error) {
        console.error('Error reading JSON file:', error);
        return {};
    }
}

// Update Data in the file
export function updateJson(key: string, value: any): void {
    try {
        let jsonData = readJson();

        // Ensure the directory exists before writing
        const dirPath = path.dirname(dataFilePath);
        if (!fs.existsSync(dirPath)) {
            fs.mkdirSync(dirPath, { recursive: true });
        }

        jsonData[key] = value;

        fs.writeFileSync(dataFilePath, JSON.stringify(jsonData, null, 4), 'utf-8');
        console.log(`Updated ${key} in data.json`);
    } catch (error) {
        console.error('Error updating JSON file:', error);
    }
}
// Decrypted credentials with plaintext usernames

export type HeirCredential = {
    name: string;
    id: string;
    username: string;
    password: string;
  };
  
export const credentials = {

    // ----- Applicant User -----//
    ElmSa10: {
        username: "ElmSa10",
        password: (encryptedCredentials.ElmSa10),
    },

    // ----- Najiz User's ----- //
    Najiz01: {
        name: 'عبدالرحمن أحمد عبدالرحمن العباد',
        id: '1082986272',
        username: "najiz01",
        password: (encryptedCredentials.Najiz01),
    },
    Najiz02: {
        name: 'عبدالرحمن عمر احمد ابوجليله',
        id: '2160880114',
        username: "najiz02",
        password: (encryptedCredentials.Najiz02),
    },
    Najiz03: {
        name: 'عبدالرحمن محمد عبدالله الحنيشل',
        id: '1059608891',
        username: "najiz03",
        password: (encryptedCredentials.Najiz03),
    },
    Najiz04: {
        name: 'محمود جمال سليمان',
        id: '2476745944',
        username: "najiz04",
        password: (encryptedCredentials.Najiz04),
    },
    Najiz05: {
        name: 'محمد صلاح المرسي',
        id: '2476322058',
        username: "najiz05",
        password: (encryptedCredentials.Najiz05),
    },
    Najiz06: {
        name: 'رغد سعد العقيل',
        id: '1090888353',
        username: "najiz06",
        password: (encryptedCredentials.Najiz06),
    },
    // Najiz07 is used as Agency User as well
    Najiz07: {
        name: 'روان عبدالرحمن السحيم',
        id: '1072016163',
        username: "najiz07",
        password: (encryptedCredentials.Najiz07),
    },
    Najiz08: {
        name: 'عمرو محمد علي حمد',
        id: '2487449122',
        username: "najiz08",
        password: (encryptedCredentials.Najiz08),
    },
    Najiz09: {
        name: 'أحمد حسين الروسان',
        id: '2371988797',
        username: "najiz09",
        password: (encryptedCredentials.Najiz09),
    },
    Najiz10: {
        name: 'رئام ناصر اليحيى',
        id: '1088244569',
        username: "najiz10",
        password: (encryptedCredentials.Najiz10),
    },
    Najiz11: {
        name: 'احمد بهى الدين الامير',
        id: '2499878821',
        username: "najiz11",
        password: (encryptedCredentials.Najiz11),
    },
    // ----- MOJ Users ----- //
    Moj06: {
        name: 'محمد أسامة ناصف زيتون',
        id: '',
        username: "moj06",
        password: (encryptedCredentials.Moj06),
    },
    Moj07: {
        name: 'عبدالرحمن عبدالله سليمان الصغير',
        id: '10869490941',
        username: "moj07",
        password: (encryptedCredentials.Moj07),
    },
    Moj08: {
        name: 'العنود سعود عواض المطيرى',
        id: '1049502980',
        username: "moj08",
        password: (encryptedCredentials.Moj08),
    },
    Moj09: {
        name: 'ثروه محمد علي العنزه',
        id: '1092034121',
        username: "moj09",
        password: (encryptedCredentials.Moj09),
    },
    Moj10: {
        name: 'عبدالاله عبدالعزيز عبدالله الموسى',
        id: '1021735533',
        username: "moj10",
        password: (encryptedCredentials.Moj10),
    },
    Moj11: {
        name: 'عون سعد عبدالله الشمراني',
        id: '1039069644',
        username: "moj11",
        password: (encryptedCredentials.Moj11),
    },
    Moj12: {
        name: 'فيصل حمزه بهىالدين الخولي',
        id: '1021341175',
        username: "moj12",
        password: (encryptedCredentials.Moj12),
    },
    Moj13: {
        name: 'محمد عبدالله بادويل المرحبي',
        id: '1021341175',
        username: "moj13",
        password: (encryptedCredentials.Moj13),
    },

    // ----- DJango User ----- //
    DJango: 
    {
        username: "abubakar.qasim@azm.dev",
        password: (encryptedCredentials.DJango),
    } ,



    // ----- Invalid User ----- //
    InvalidCredentials:
    {
        name : 'ريال سعودي' ,
        id : '804' ,
        username : "najiz03",
        password : (encryptedCredentials.InvalidCredentials),
    } ,

    // ----- Supervisor Approvals Tauseeq ----- //
    sc_supervisor1: {
        username: "sc_supervisor1",
        password: (encryptedCredentials.sc_supervisor1),
    },
    sc_supervisor3: {
        username: "sc_supervisor3",
        password: (encryptedCredentials.sc_supervisor2),
    },

    // ----- Qatab-Al-Adal Approval Tauseeq ----- //
    sc_katebadlmanager: {
        username: "sc_katebadlmanager",
        password: (encryptedCredentials.sc_katebadlmanager),
    },

    // Store Request Number
    RequestNumber :
    {
        reqno : '4692',
    } ,

    InheritanceDetails: {
        inheritanceId: "", // Placeholder to store the inheritance ID
    },
    auditorID: {
        "auditorId": "485c5d5b-e747-0e01-7234-3a1836309323"
    },

    EstatesList: {
        id: '', // Placeholder for the EstatesList ID
    },

    EstateListIDs: 
    {
        estateListId: '', // Stored the selected inheritance ID
    },

    HeirList:
    { 
        heirID: '', // Stored the Heir List ID
    } ,

    NafithDetails: 
    {
        nafithNumBank: '', // Stored the selected inheritance ID
    } ,

    BankMessageDetails: 
    {
        msgUID: '', // Stored the selected inheritance ID
    } ,

    NafithDetailsInvestmenet: 
    {
        nafithNumInvestment: '', // Stored the selected inheritance ID
    } ,

    InvestmenetMessageDetails: 
    {
        msgUIDInvestment: '', // Stored the selected inheritance ID
    } ,

    BillingsToken : 
    {
         token : '',
    } , 

    // Saved Deceased Name 
    DeceasedName :
    {
        deceasedName : '',
    } ,

    // Saved Deceased ID Number 
    DeceasedID : 
    {
        idNumber : '',
    },

    HeirInquiries: {
        heirID: '',
    },
    HeirInquiryDetails: {} as Record<string, { SRN: string; MsgUID: string; Status: string }> , 
   
    

    tawtheeqRequestID : 
    {
        tawthereqID : '471326'
    } , 

    estateDivisiin : 
    { 
        estateDivisionID : ''
    },

    // Deceased Bank Account Details
    DeceasedBankAccount : 
    {
        accFirst : '',
        ibanFirst : '',
        accSecond : '',
        ibanSecond : '',
    },

    DeceasedInvestmentAccount :                 
    {
        accFirst : '',
        accSecond : '',
    },
    HeirBankAccounts : 
    {
        accFirst : '',
        ibanFirst : '',
        accSecond : '',
        ibanSecond : '',
    },
    DeceasedPortfolio:
    {
        number: ''
    },

    DistributionInquiry: {
        nafithNum: '',
    },

    CancelRequest : 
    {
        cancelRequestNo : '4636447',
        cancelDeceasedID : '1204795759'
    } ,

    // Tarika Distribution Details
    WarithList: [] as { id: string; share: string }[],

    // // Saved Heir Names
    // HeirName : 
    // { 
    //     heirName : '',
    // },

    // // Saved Heir IDs
    // HeirID : 
    // {
    //     heirId : '',
    // }

    Heirs: [] as { name: string; id: string, relation: string }[],

    heirPortfolioMap: new Map<string, string>(),

};




// Generate Random Account Number
export function generateRandomAccNum(): string {
    const bankCode = "000"; // Keep this part fixed for the Bank Code
    const randomPart = Array.from({ length: 15 }, () => Math.floor(Math.random() * 10)).join("");
    return `${bankCode}${randomPart}`; // Concatenate Bank Code with random digits
}

// Generate Random IBAN
export function generateRandomIBAN(accNum: string): string {
    const countryCode = "SA";
    const checkDigits = "03";
    const bankCode = "80";
    return `${countryCode}${checkDigits}${bankCode}${accNum}`;
}
