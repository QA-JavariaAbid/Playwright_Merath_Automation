import { Page } from 'playwright';
import { expect } from '@playwright/test';
import * as faker from 'faker';
import {heirRelationMapping} from '../../constants/testData/heirRelationMapping.text'
let requestNumber: string
let inheritanceId: string
let submittedId: string
let heirListId: string

export default class HeirCalculator {
private readonly page: Page;

readonly mockObjURL = 'inheritance/settings/8/change/'
readonly mockField = '#id_value'
readonly saveButton = 'Save'
readonly approveActionId = 5
readonly approveAPIURL = 'api/v1/inheritance/inheritance-webhook/'
readonly addHeirListURL = 'heirs_list/heirslist/add/'
readonly addHeirURL = 'heirs_list/heir/add/'
readonly defaultOption = '---------'
readonly inheritanceText = 'Inheritance object ('
readonly userDropdown = '#select2-id_user-container'
readonly userResultsList = '#select2-id_user-results li'
readonly heirsListDropdown ='#select2-id_heirs_list-container'
readonly heirsListResultsList = '#select2-id_heirs_list-results li'
readonly heirsListText = 'HeirsList object ('
readonly relationsDropdown = '#select2-id_relationship_to_deceased-container'
readonly is_wife_pregnantDropdown ='#select2-id_is_wife_pregnant-container'
readonly successLink =".success a"

readonly addInheritanceURL= 'inheritance/inheritance/add/'
readonly deceasedNameLabel= 'Deceased first name:'
readonly deceasedFatherNameLabel= 'Deceased father name:'
readonly deceasedGrandNameLabel= 'Deceased grandfather name:'
readonly deceasedFamilyNameLabel= 'Deceased family name:'
readonly deceasedFullNameLabel= 'Deceased full name:'
readonly testName = 'test'
readonly testNumber = '1234'
readonly deceasedGenderList = '#select2-id_deceased_gender-container'
readonly deceasedIDTypeList = '#select2-id_deceased_social_id_type-container'
readonly socialIDLabel= 'Deceased social id:'
readonly deedIdLabel= 'Deed id:'
readonly requestNumberLabel= 'Request Number:'
readonly requestIDLabel= 'Request ID:'
readonly tawtheeqNumberLabel= 'Tawtheeq request number:'
readonly draftStatus= 'مسودة'
readonly waitingStatus= 'بانتظار مراجعة كاتب العدل'
public approvedStatus ='موثق'
readonly waitingStatusID = '7'
readonly tawtheeqStatusLabel= 'Tawtheeq request status id:'
readonly is_there_pregnant_wifeList= '#select2-id_is_there_pregnant_wife-container'
readonly is_there_pregnant_divorcedwifeList= '#select2-id_is_irrevocably_divorced_and_pregnant-container'
readonly deceasedDOB = '#id_deceased_birth_date_0'
readonly testTime = '00:00'
readonly testOldDate = '2024-01-09'
readonly deceasedDOBTime = '#id_deceased_birth_date_1'
readonly deceasedDeathDate = '#id_deceased_death_date_0'
readonly deceasedDeathTime = '#id_deceased_death_date_1'

readonly addSumittedRequestURL= 'inheritance/submittedrequest/add/'
readonly defaultStatus = 'جديد'
readonly notActiveStatus = 'غير سارية'
readonly notPublishedStatus ='لم تصدر'
readonly inheritanceDropdown = '#select2-id_inheritance-container'
readonly calculationSummaryLabel = 'Calculation summary:'
readonly heirsSelectionLLabel= 'Heirs selection:'
readonly conclusionsLabel = 'Conclusions:'

readonly adminCSRFValue = '6kcHbIeb2UB8lHwcxP5prFejdMoULpqI'
readonly adminSessionId = 'eyzm5adgbt28ksll7rxxdku5zictxlym'
readonly adminUserId = '11'
readonly inheritanceURL = 'inheritance/inheritance/'
readonly editPath = '/change/'
readonly tawtheeq_request_status = '#select2-id_tawtheeq_request_status-container'
readonly request_status = '#select2-id_request_status-container'
readonly submittedRequestURL= 'inheritance/submittedrequest/'
readonly requestloggerSolveadvancedProblemURL = 'integrations/requestlogger/?name=solveadvancedProblem'
readonly solveadvancedProblemValue = 'solveadvancedProblem'
readonly successStatusCode = '200'
readonly jsonField = '#id_json'
readonly responseField = '#id_response'
readonly heirObjectURL = 'heirs_list/heir/'
readonly sharePercentageField = '#id_inheritance_share_percentage'



    constructor(page: Page) {
        this.page = page;  
    }

    async setIsMockFlagToFalse(){
        await  this.page.goto(`${process.env.TRKT_BE_ADMIN_URL}` + this.mockObjURL);
        await  this.page.locator(this.mockField).clear()
        await  this.page.locator(this.mockField).fill('False')
    
        await  this.page.getByRole('button', { name: this.saveButton, exact: true }).click();
    
    }

    async  approveInheritanceAPI () {
      const apiURL = `${process.env.TRKT_BE_ADMIN_URL}`.replace('/admin', '');
      const requestData = {
        identity_id: "string",
        request_number: requestNumber,
        action_id: this.approveActionId
      };
    
      const response = await  this.page.request.post(apiURL + this.approveAPIURL, {
        data: requestData,
        headers: {
          'Content-Type': 'application/json'
        }
      });
    
      // Check the response
      const responseBody = await response.json();
      console.log('Response:', responseBody);
      await expect(response.status()).toBe(200);
    
    }
    
    async addHierList () {
      await  this.page.goto(`${process.env.TRKT_BE_ADMIN_URL}` + this.addHeirListURL);
      await  this.page.getByTitle(this.defaultOption).click();
      this.page.getByRole('treeitem', { name: this.inheritanceText + inheritanceId}).click();
      await  this.page.getByRole('button', { name: this.saveButton, exact: true }).click();
    
      heirListId = await this.getIDFromSuccessMsg()
      return heirListId;
    }
    
    async addNewHeir( relation: string, isPregnant: string) {
      await  this.page.goto(`${process.env.TRKT_BE_ADMIN_URL}` + this.addHeirURL);

      await  this.page.locator(this.userDropdown).waitFor({ state: 'visible' });
      await  this.page.locator(this.userDropdown).click();
      const usersList =  this.page.locator(this.userResultsList);
      const itemCount = await usersList.count();
      const randomIndex = await Math.floor(Math.random() * (itemCount - 1)) + 1;
      await usersList.nth(randomIndex).click();
    
      await  this.page.locator(this.heirsListDropdown).waitFor({ state: 'visible' });
      await  this.page.locator(this.heirsListDropdown).click();
      await  this.page.locator(this.heirsListResultsList).first().waitFor({ state: 'visible' });
      const listItem = await this.page.locator(this.heirsListResultsList, { hasText: this.heirsListText + heirListId})
      listItem.click();


      await  this.page.locator(this.relationsDropdown).waitFor({ state: 'visible' });
      await this.page.locator(this.relationsDropdown).click();
      await this.page.getByRole('treeitem').first().waitFor({ state: 'visible' });
      const relationName =  relation.replace(/\./g, ' ')
      await this.selectListItem(relationName);


      await this.page.locator(this.is_wife_pregnantDropdown).waitFor({ state: 'visible' });
      await this.page.locator(this.is_wife_pregnantDropdown).click();
      await this.page.getByRole('treeitem').first().waitFor({ state: 'visible' });
      await this.selectListItem(isPregnant);

      await  this.page.getByRole('button', { name: this.saveButton, exact: true }).waitFor({ state: 'visible' });
      await  this.page.getByRole('button', { name: this.saveButton, exact: true }).click();


      let hrefValue, id: any;
      await  this.page.locator(this.successLink).waitFor({ state: 'visible' });
      hrefValue = await this.page.locator(this.successLink).getAttribute('href');

      const regex = /heir\/([a-f0-9-]+)\/change/;
      const match = hrefValue.match(regex);
      if (match && match[1]) {
          id = match[1];
      } else {
          console.log("Heir ID not found");
      }

      return id;
    }
    

    async addNewInheritance(deceasedData: any) {
        await  this.page.goto(`${process.env.TRKT_BE_ADMIN_URL}` + this.addInheritanceURL);
    
        await  this.page.getByLabel(this.deceasedNameLabel).fill(deceasedData.deceased_first_name);
        await  this.page.getByLabel(this.deceasedFatherNameLabel).fill(this.testName);
        await  this.page.getByLabel(this.deceasedGrandNameLabel).fill(this.testName);
        await  this.page.getByLabel(this.deceasedFamilyNameLabel).fill(deceasedData.deceased_family_name);
        await  this.page.getByLabel(this.deceasedFullNameLabel).fill(this.testName);
    
        await  this.page.locator(this.deceasedGenderList).click();
        await  this.selectListItem(deceasedData.deceased_gender);
        
    
        await  this.page.locator(this.deceasedIDTypeList).click();
        await  this.selectListItem(deceasedData.deceased_social_id_type);
    
        await  this.page.getByLabel(this.socialIDLabel).fill(deceasedData.deceased_social_id);
        requestNumber = (faker.random.number({ min: 1000000, max: 9999999 })).toString();
    
        await  this.page.getByLabel(this.requestNumberLabel, { exact: true }).fill(requestNumber);
        await  this.page.getByLabel(this.requestIDLabel).fill(requestNumber);
        await  this.page.getByLabel(this.tawtheeqNumberLabel).fill(requestNumber);
        await  this.page.getByTitle(this.draftStatus).click();
        await  this.selectListItem(this.waitingStatus);
        await  this.page.getByLabel(this.tawtheeqStatusLabel).fill(this.waitingStatusID);
    
        await  this.page.locator(this.is_there_pregnant_wifeList).click();
        await  this.selectListItem(deceasedData.is_there_pregnant_wife);
    
        await  this.page.locator(this.is_there_pregnant_divorcedwifeList).click();
        await  this.selectListItem(deceasedData.is_irrevocably_divorced_and_pregnant);

        await  this.page.locator(this.deceasedDOB).fill(deceasedData.deceased_birth_date_0);
        await  this.page.locator(this.deceasedDOBTime).fill(this.testTime);
        await  this.page.locator(this.deceasedDeathDate).fill(this.testOldDate);
        await  this.page.locator(this.deceasedDeathTime).fill(this.testTime);
    
        await  this.page.getByRole('button', { name: this.saveButton, exact: true }).click();
        
        inheritanceId = await this.getIDFromSuccessMsg()
        return inheritanceId;
    }
    
    async selectListItem(nameValue: string){
      await  this.page.getByRole('treeitem', { name: nameValue , exact:true}).click();

    }

    async addSubmittedRequest (){

        await  this.page.goto(`${process.env.TRKT_BE_ADMIN_URL}`+ this.addSumittedRequestURL);
        await  this.page.getByTitle(this.defaultStatus).click();
        await  this.selectListItem(this.waitingStatus);
        await  this.page.getByTitle(this.notActiveStatus).click();
        await  this.selectListItem(this.notPublishedStatus)

        await  this.page.getByLabel(this.requestNumberLabel).fill(requestNumber);
        await  this.page.getByLabel(this.requestIDLabel).fill(requestNumber);
        await  this.page.locator(this.inheritanceDropdown).click();
        this.page.getByRole('treeitem', { name: this.inheritanceText + inheritanceId}).click();

        await  this.page.getByLabel(this.calculationSummaryLabel).fill(this.testName);
        await  this.page.getByLabel(this.heirsSelectionLLabel).fill('{}');
        await  this.page.getByLabel(this.conclusionsLabel).fill(this.testName);
        await  this.page.getByRole('button', { name: this.saveButton, exact: true }).click();
              
        submittedId = await this.getIDFromSuccessMsg()
        return submittedId;
    }
    
    
    async getIDFromSuccessMsg(){
      let text: any;
      text = await  this.page.locator(this.successLink).textContent();
    
      const match = text.match(/\((.*?)\)/);
      const id = match ? match[1] : null;
      return id
    }
    

    async setCookiesAndStorageInfo () {
      let domainValue
      const domainMatch = `${process.env.TRKT_BE_ADMIN_URL}`.match(/^(?:https?:\/\/)?([^\/]+)/);

      if (domainMatch) {
        domainValue = domainMatch[1];
      } 

        await  this.page.context().addCookies([
            {
                name: 'csrftoken',
                value: this.adminCSRFValue ,
                domain: domainValue,
                path: '/',
            },
            {
                name: 'sessionid',
                value: this.adminSessionId,
                domain: domainValue,
                path: '/',
            }
        ]);
    
        // Set local storage
        await  this.page.evaluate(() => {
            localStorage.setItem('user_id', this.adminUserId);
        });
    }
    
    async checkInheritanceStatusIs(status: string) {
        await  this.page.goto(`${process.env.TRKT_BE_ADMIN_URL}`+ this.inheritanceURL + inheritanceId+ this.editPath)
        await expect( this.page.locator(this.tawtheeq_request_status)).toHaveText(status)
    }


    async checkSubmittedRequestStatusIs(status: string) {
      await  this.page.goto(`${process.env.TRKT_BE_ADMIN_URL}`+ this.submittedRequestURL + submittedId+ this.editPath)
      await expect( this.page.locator(this.request_status)).toHaveText(status)
    }
    
    async checkRequestLogger(heirInfo: any) {
      console.log("Checking the request logger .....")
      await  this.page.goto(`${process.env.TRKT_BE_ADMIN_URL}` + this.requestloggerSolveadvancedProblemURL);
      await expect( this.page.getByRole('row').locator('td').nth(1)).toContainText(this.solveadvancedProblemValue)
      await expect( this.page.getByRole('row').locator('td').nth(2)).toContainText(this.successStatusCode)
    
      await  this.page.locator('tbody tr a').nth(0).waitFor({ state: 'visible' });
      await  this.page.locator('tbody tr a').nth(0).click();
        
      let jsonRequest , jsonResponse
      jsonRequest = await  this.page.locator(this.jsonField).textContent();
      jsonResponse = await  this.page.locator(this.responseField).textContent();
      jsonResponse = jsonResponse.replace(/'/g, '"')
      .replace(/False/g, "false")
      .replace(/True/g, "true")
      .replace(/None/g, "null");
    
      const requestData = JSON.parse(jsonRequest);
      const responseDate = JSON.parse(jsonResponse);
    
    
    /***************************************************************** */
    /************************Request data check****************** */
    /***************************************************************** */
    for (const item of heirInfo){
      const relation = this.getRelationInArabic(item.relation);
      if (relation) {
        
        const isAvaibale = await this.checkSplitRelation(requestData, relation);
    
        if (!isAvaibale) {
          throw new Error(`${relation} : relation does not exist`);
        }
      } else {
        throw item.relation + ': relation is not defined'
      }
    };
    
    
    const requestChildrenCount = requestData.origin.children.length;
    expect (heirInfo.length).toEqual(requestChildrenCount)
    
    console.log("Request data checked successfully!")

    /***************************************************************** */
    /************************Response data check****************** */
    /***************************************************************** */
    for (const item of heirInfo){
      const relation = heirRelationMapping[item.relation].response
      if (relation) {
        const isAvaibale = await this.checkRelationDisplayName(responseDate, relation)
    
        if (!isAvaibale) {
          throw new Error(`${relation} : relation does not exist`);
        }
      } else {
        throw relation + ': relation is not defined'
      }
    };
    
    const childrenCount = responseDate.aliveTreeAqareb.length;
    expect (heirInfo.length).toEqual(childrenCount)
    console.log("Response data checked successfully!")
    
}

  async checkHeirsShare(heirInfo: any) {
    console.log("Checking the heirs shares .....")
      for (const item of heirInfo){
          await this.page.goto(`${process.env.TRKT_BE_ADMIN_URL}` + this.heirObjectURL + item.heirId + this.editPath)
          const sharePercentageLocator = await this.page.locator(this.sharePercentageField);
          const sharePercentageValue = await sharePercentageLocator.inputValue();
            try{
              expect(sharePercentageValue).not.toBeNull();
              expect(sharePercentageValue).not.toBe('');
            }catch(error){
              throw new Error(`${item.relation} : Expected the inheritance share percentage value to be not null or empty.`)
            }
        }
    }


    checkRelationDisplayName = (data: any, value: string): boolean => {
      return data.aliveTreeAqareb.some((child: any) => child.displayName === value);
    };
    
    
    async checkSplitRelation (requestData: any, relation: string): Promise<boolean> {
      const splitRelation = relation.split(".");
      const depth = splitRelation.length;
    
      switch (depth) {
        case 1:
          return this.checkSingleLevelRelation(splitRelation[0], requestData.origin);
        case 2:
          return this.checkTwoLevelRelation(splitRelation, requestData.origin);
        case 3:
          return this.checkThreeLevelRelation(splitRelation, requestData.origin);
        default:
          return false;
      }
    }
    
      checkSingleLevelRelation(relation: string, origin: any): boolean {
      return origin.children.some((child: any) => 
        child.relationWithParent === relation && child.children.length === 0
      );
    }
    
      checkTwoLevelRelation(relations: string[], origin: any): boolean {
      const [parentRelation, childRelation] = relations.reverse();
      const childrenWithMatchingParent = origin.children.filter((child: any) => 
        child.relationWithParent === parentRelation
      );
    
      return childrenWithMatchingParent.some((child: any) =>
        child.children.some((grandchild: any) => 
          grandchild.relationWithParent === childRelation
        )
      );
    }
    
      checkThreeLevelRelation(relations: string[], origin: any): boolean {
      const [grandparentRelation, parentRelation, childRelation] = relations.reverse();
    
      const matchingGrandparents = origin.children.filter((child: any) =>
        child.relationWithParent === grandparentRelation
      );
    
      const matchingParents = matchingGrandparents.flatMap((grandparent: any) =>
        grandparent.children.filter((parent: any) =>
          parent.relationWithParent === parentRelation
        )
      );
    
      return matchingParents.some((parent: any) =>
        parent.children.some((grandchild: any) =>
          grandchild.relationWithParent === childRelation
        )
      );
    }
    

    getRelationInArabic = (key: string): string | undefined => {
      return heirRelationMapping[key].request
    };
    
 
}
