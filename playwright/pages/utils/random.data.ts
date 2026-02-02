import * as faker from 'faker';


export class DataGenerator {

  public static storedRandomNumber = '';
  private static storeNumber = '';

  public static phone;
  public static get PhoneNumberId() :string {
    return this.phone;
}

  public static generatedNumber;
  public static get GeneratedId() :string {
    return this.generatedNumber;
}
/*
async  generateRandomNumber() {
    // Generate 9 random digits (excluding the first digit which shouldn't be 0)
    let randomNumber = '';
    for (let i = 0; i < 9; i++) {
        randomNumber += Math.floor(Math.random() * 10).toString();
    }

    // Generate the first digit (1-9) to ensure it's not starting with 0
    const firstDigit = Math.floor(Math.random() * 9) + 1;
    randomNumber = firstDigit.toString() + randomNumber;

    DataGenerator.storedRandomNumber = randomNumber; // Store the generated random number

    return randomNumber;
}
*/

// ID Number starts with '1' and has 9 random digits
async generateRandomNumber(): Promise<string> {
  // Generate 9 random digits
  let randomNumber = '';
  for (let i = 0; i < 9; i++) {
      randomNumber += Math.floor(Math.random() * 10).toString();
  }

  // Prefix the number with '1'
  randomNumber = '1' + randomNumber;

  DataGenerator.storedRandomNumber = randomNumber; // Store the generated random number

  return randomNumber;
}


async getIdNumber() {
  DataGenerator.generatedNumber = (await this.generateRandomNumber()).toString();
  return DataGenerator.generatedNumber;
}

static async testNumber(): Promise<string>{
  // Generate 7 random digits
  let randomNumber = '';
  for (let i = 0; i < 7; i++) {
      randomNumber += Math.floor(Math.random() * 10).toString();
  }

  // Prefix the number with '051'
 randomNumber = '051' + randomNumber;

 DataGenerator.storeNumber = randomNumber;

 return randomNumber;
 
}
static async testgetNumber(): Promise<string>{
 DataGenerator.phone = (await this.testNumber()).toString();
 return DataGenerator.phone;

}

async generatePhoneNumber() {
  // Generate random number between 0 and 9999999999
  const randomNumber = faker.random.number({ min: 0, max: 9999999999 });

  // Convert to string and pad with zeros to ensure it's 10 digits
  const paddedNumber = randomNumber.toString().padStart(10, '0');

  // Prepend '051' to the number
  const phoneNumber = '051' + paddedNumber;

  return phoneNumber;
}


async generateRandomEmail(length: number = 10) {
  const characters = 'abcdefghijklmnopqrstuvwxyz';
  let localPart = '';
  for (let i = 0; i < length; i++) {
      localPart += characters.charAt(Math.floor(Math.random() * characters.length));
  }
  return `${localPart}@yopmail.com`;
}


}
