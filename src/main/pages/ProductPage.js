import BasePage from './BasePage.js';
import ReuseMethod from '../utils/ReuseMethod.js';
import ExcelUtils from '../utils/ExcelUtils.js';

class ProductPage extends BasePage {
    constructor(page) {
        super(page);
        this.productDropdown = page.getByRole('combobox');
        this.loanAmount = page.locator(`//input[@placeholder='Enter loan amount']`);
        this.continueButton = page.locator(`//div/div/button`);
        this.mobileNumber = page.locator(`//input[@type='tel']`);
        this.kycConsent = page.locator(`//input[@id='kycConsentLogin']`);
        this.creaditbeaurauconsent = page.locator(`//input[@id='creditBureauConsentLogin']`);
        this.getOtp = page.locator(`//span[normalize-space()='Get OTP']`);
        this.otp = page.locator("p:has-text('OTP')");
        this.panUpload = page.locator('//p[text()="Upload PAN Document"]/ancestor::div[1]');
        this.enterPancard = page.locator(`//input[@placeholder='Enter Applicant PAN Number']`);
        this.verifyKYC = page.locator(`//span[normalize-space()='Verify KYC']`);
        this.loaderXpath = ".swal2-loader";
        this.selectDocumentType = page.getByRole('combobox');
        this.aadhaarCardNumber = page.locator(`input[type="tel"][placeholder="Enter Applicant Aadhaar Number"]`);
        this.verify = page.locator(`//button[normalize-space()='Verify']`);
        this.verifyAdharOtp = page.locator(`//span[normalize-space()='Verify']`);
        this.ok = page.locator(`//button[normalize-space()='OK']`);
        this.dateOfBirth = page.locator(`//input[@id='dateOfBirth']`);
        this.genderSelection = page.locator(`//input[@id='genderSelect']`);
        this.maritalStatusSelection = page.locator(`//input[@id='maritalStatusSelect']`);
        this.saveAndNext = page.locator(`//span[normalize-space()='Save & Next']`);
        this.premiseOwnership = page.locator(`//input[@id='premiseOwnershipTypeSelect']`);
        this.addressType = page.locator(`//input[@id='addressTypeSelect']`);
        this.addressstability = page.locator(`//input[@id='addressStability']`);
        this.currentAddressSameAsPermanentAddressCheck = page.locator(`//label[normalize-space()='Current address is different from permanent address']`);
        this.industryType = page.locator(`//input[@id='industryTypeSelect']`);
        this.organizationName = page.locator(`//input[@id='organizationName']`);
        this.workExperience = page.locator(`//input[@id='workExperienceCurrent']`);
        this.totalWorkExperience = page.locator(`//input[@id='totalWorkExperience']`);
        this.officialemailAddress = page.locator(`//input[@id='officialEmail']`);
        this.officeAddress = page.locator(`//input[@id='officeAddress']`);
        this.pinCode = page.locator(`//input[@id='officePinCode']`);
        this.businessPincode = page.locator(`//input[@id='businessPinCode']`);
        this.officeAreaSelection = page.locator(`//input[@id='officeAreaSelect']`);
        this.businessAreaSelection = page.locator(`//input[@id='businessAreaSelect']`);
        this.buisnessVintage = page.locator(`//input[@id='businessVintage']`);
        this.anualTurnover = page.locator(`//input[@id='annualTurnover']`);
        this.netMargin = page.locator(`//input[@id='netMargin']`);
        this.monthlyIncom = page.locator(`//input[@id='monthlyIncome']`);
        this.existinEmi1 = page.locator('//input[@name="hasActiveEmis"]/parent::label[.//span[text()="Yes"]]');
        this.existingemiMomthly = page.locator(`//input[@id='existingEmisMonthly']`);

        this.ODCC = page.locator('//input[@name="hasOdCc"]/parent::label[.//span[text()="Yes"]]');
        this.ODCCLimit = page.locator(`//input[@id='odCcLimit']`);







        this.selfemployedCheck = page.getByLabel('Self-Employed');
        this.nameofBusiness = page.locator(`//input[@id='businessName']`);
        this.natureofBusiness = page.locator(`//input[@id='natureOfBusinessSelect']`);
        this.businessstartDate = page.locator(`//input[@id='businessStartDate']`);;
        this.gstCheck = page.getByLabel('Yes');
        this.enetergstNumber = page.locator(`//input[@id='gstin']`);
        this.verifyGST = page.locator(`//button[normalize-space()='Verify']`);
        this.businessAddress = page.locator(`//input[@id='businessAddress']`);
        this.salaryCeaditMode = page.locator(`//input[@id='salaryCreditModeSelect']`);
        this.salaryCreaditBank = page.locator(`//input[@id='salaryCreditBankSelect']`);
        this.netMonthlySalary = page.locator(`//input[@id='netMonthlySalary']`);
        this.variablePay = page.locator(`//input[@id='variableBonusIncentives']`);
        this.othermonthlyIncome = page.locator(`//input[@id='otherMonthlyIncome']`);
        this.existingEmi = page.locator(`//input[@id='existingEmisTotal']`);
        this.creaditcardOutstanding = page.locator(`//input[@id='creditCardOutstanding']`);
        this.uploadvoterDoc = page.locator(`//label[normalize-space()='Upload']`);
        this.save = page.locator(`//button[normalize-space()='Save']`);

        this.addCoApp = page.locator(`//button[normalize-space()='Add Co-Applicant']`);

        this.addGuarantor = page.locator(`//button[normalize-space()='Add Guarantor']`);
        this.NameofCopp = page.locator(`//input[@id='coApplicantName']`);
        this.mobilenoofCopp = page.locator(`//input[@id='coApplicantMobileNumber']`);
        this.coppDOB = page.locator(`//input[@id='coApplicantDateOfBirth']`);
        this.coppGender = page.locator(`//input[@id='coApplicantGenderSelect']`);
        this.coppMaritalStatus = page.locator(`//input[@id='coApplicantMaritalStatusSelect']`);
        this.copprelationshipwithApplicant = page.locator(`//input[@id='coApplicantRelationshipSelect']`);
        this.addressLine1 = page.locator(`//input[@id='coApplicantAddressLine1']`);
        this.addressLine2 = page.locator(`//input[@id='coApplicantAddressLine2']`);
        this.coppPincode = page.locator(`//input[@id='coApplicantPinCode']`);
        this.coppArea = page.locator(`//input[@id='coApplicantAreaSelect']`);
        this.coppPremiseOwnership = page.locator(`//input[@id='coApplicantPremiseOwnershipTypeSelect']`);
        this.coppaddressType = page.locator(`//input[@id='coApplicantAddressTypeSelect']`);
        this.coppAddressStability = page.locator(`//input[@id='coApplicantAddressStability']`);


        this.skip = page.locator(`//button[normalize-space()='Skip']`);
        this.nameofGurrantor = page.locator(`//input[@id='guarantorName']`);
        this.mobilenoofGurrantor = page.locator(`//input[@id='guarantorMobileNumber']`);
        this.dobofGurrantor = page.locator(`//input[@id='guarantorDateOfBirth']`);
        this.genderofGurrantor = page.locator(`//input[@id='guarantorGenderSelect']`);
        this.maritalStatusofGurrantor = page.locator(`//input[@id='guarantorMaritalStatusSelect']`);
        this.gurrantorrelationshipwithApplicant = page.locator(`//input[@id='guarantorRelationshipSelect']`);
        this.gurrantorAddressLine1 = page.locator(`//input[@id='guarantorAddressLine1']`);
        this.gurrantorAddressLine2 = page.locator(`//input[@id='guarantorAddressLine2']`);
        this.gurrantorPinCode = page.locator(`//input[@id='guarantorPinCode']`);
        this.gurrantorArea = page.locator(`//input[@id='guarantorAreaSelect']`);
        this.gurrantorPremiseOwnership = page.locator(`//input[@id='guarantorPremiseOwnershipTypeSelect']`);
        this.gurrantorAddressType = page.locator(`//input[@id='guarantorAddressTypeSelect']`);
        this.gurrantorAddressStability = page.locator(`//input[@id='guarantorAddressStability']`);





        this.coppEarner = page.locator(`//button[normalize-space()='Yes']`);
        this.coppIndustryType = page.locator(`//input[@id='coApplicantIndustryTypeSelect']`);
        this.coppOrganizationName = page.locator(`//input[@id='coApplicantOrganizationName']`);
        this.coppWorkExperience = page.locator(`//input[@id='coApplicantWorkExperienceCurrent']`);
        this.coppTotalWorkExperience = page.locator(`//input[@id='coApplicantTotalWorkExperience']`);
        this.coppOfficialEmail = page.locator(`//input[@id='coApplicantOfficialEmail']`);
        this.coppOfficeAddress = page.locator(`//input[@id='coApplicantOfficeAddress']`);
        this.coppPinCode = page.locator(`//input[@id='coApplicantOfficePinCode']`);
        this.coppArea = page.locator(`//input[@id='coApplicantOfficeAreaSelect']`);
        this.coppPremiseOwnership = page.locator(`//input[@id='coApplicantPremiseOwnershipTypeSelect']`);
        this.coppAddressType = page.locator(`//input[@id='coApplicantAddressTypeSelect']`);
        this.coppAddressStability = page.locator(`//input[@id='coApplicantAddressStability']`);
        this.coppNonEarner = page.locator(`//button[normalize-space()='No']`);

        this.coppSalaryCreditMode = page.locator(`//input[@id='coApplicantSalaryCreditModeSelect']`);
        this.coppSalaryCreaditBank = page.locator(`//input[@id='coApplicantSalaryCreditBankSelect']`);
        this.coppNetMonthlySalary = page.locator(`//input[@id='coApplicantNetMonthlySalary']`);
        this.coppVariableBonus = page.locator(`//input[@id='coApplicantVariableBonusIncentives']`);
        this.coppOtherMonthlyIncome = page.locator(`//input[@id='coApplicantOtherMonthlyIncome']`);
        this.coppExistingEmisTotal = page.locator(`//input[@id='coApplicantExistingEmisTotal']`);
        this.coppCreditCardOutstanding = page.locator(`//input[@id='coApplicantCreditCardOutstanding']`);

        this.coppSaveAndNext = page.locator(`//button[normalize-space()='Save & Next']`);

        this.collateralType = page.locator(`//input[@id='collateralType']`);
        this.propertyType = page.locator(`//input[@id='propertyType']`);
        this.completionStatus = page.locator(`//input[@id='completionStatus']`);
        this.aggrementValue = page.locator(`//input[@id='agreementValue']`);
        this.propertyAddress1 = page.locator(`//input[@id='propertyAddress']`);
        this.propertyAddress2 = page.locator(`//input[@id='propertyAddressLine2']`);
        this.propertyPincode = page.locator(`//input[@id='pincode']`);
        this.saveAndContinue = page.locator(`//button[normalize-space()='Save & Continue']`);


        //Solar
        this.solarState = page.locator(`//input[@id='solarState']`);
        this.nameofelectricityBoard = page.locator(`//input[@id='electricityBoardName']`);
        this.consumwerNumber = page.locator(`//input[@id='consumerNumber']`);
        this.verifybuttonforConsumerNumber = page.locator(`//button[normalize-space()='Verify']`);
        this.solarAreaname = page.locator(`//input[@id='solarAreaSelect']`);
        this.propertyAddress3 = page.locator(`//input[@id='propertyAddress']`);
        this.solarPincode = page.locator(`//input[@id='pincode']`);
        this.nameofVendor = page.locator(`//input[@id='vendorName']`);
        this.isloanavailedonabovePropertyYes = page.locator(`input[type="radio"][value="Yes"]`);
        this.isloanavailedonabovePropertyNo = page.locator(`input[type="radio"][value="No"]`);
        this.instiuteName = page.locator(`//input[@id='instituteName']`);
        this.loanoutstandingAmount = page.locator(`//input[@id='loanOutstandingAmount']`);
        this.propertyEmi = page.locator(`//input[@id='emiAmount']`);
        this.nextforOffers = page.locator(`//button[normalize-space()='Next']`);



        this.consentdata1 = page.locator(`//input[@id='consent-data']`);
        this.consentdata2 = page.locator(`//input[@id='accept-terms']`);
        this.checkOffer = page.locator(`//button[normalize-space()='Check Offer']`);



        this.exit = page.locator(`//button[normalize-space()='Exit']`);


    }

    /**
     * Complete end-to-end flow in a single method.
     * @param {Object} TD - Test Data object from Excel
     */
    async selectProduct(TD) {
        const url = process.env.BASE_URL;
        console.log(`Navigating to: ${url}`);
        await this.page.goto(url);

        // 1. Select Product
        await this.productDropdown.waitFor({ state: 'visible', timeout: 30000 });
        await this.productDropdown.click();
        if (TD.Product) {
            console.log(`Selecting product: ${TD.Product}`);
            await ReuseMethod.getDropDownOption(this.page, TD.Product);
        }

        // 2. Enter Loan Amount
        await this.loanAmount.waitFor({ state: 'visible', timeout: 30000 });
        console.log(`Entering Loan Amount: ${TD.LoanAmount}`);
        await this.loanAmount.fill(TD.LoanAmount);
        await ReuseMethod.Screenshot(this.page, TD.TUID, 'LoanAmountEntered');
        console.log("Clicking Continue button after Loan Amount");
        await this.continueButton.click();
        await ReuseMethod.Screenshot(this.page, TD.TUID, 'ContinueClicked_AfterLoanAmount');

        // 3. Login Flow (Mobile & Consents)
        await this.mobileNumber.waitFor({ state: 'visible', timeout: 30000 });
        // await this.mobileNumber.fill(TD.MobileNumber);
        const randomMobile = ReuseMethod.generateRandomMobileNumber();
        console.log(`Generated and entering Random Mobile Number: ${randomMobile}`);
        await this.mobileNumber.fill(randomMobile);
        console.log("Clicking KYC and Credit Bureau consents");
        await this.kycConsent.click();
        await this.creaditbeaurauconsent.click();
        console.log("Clicking Get OTP");
        await this.getOtp.click();



        // 4. Handle OTP Extraction and Entry
        await this.otp.waitFor({ state: 'visible', timeout: 30000 });
        const otpText = await this.otp.innerText();
        console.log(`OTP Message found: ${otpText}`);
        await ReuseMethod.Screenshot(this.page, TD.TUID, 'OTPHasBeenGenerated');
        const otpMatch = otpText.match(/\d+/);
        if (!otpMatch) throw new Error("Could not find numeric OTP in text");
        const otpDigits = otpMatch[0];
        console.log(`Extracted digits: ${otpDigits}`);

        for (let i = 0; i < otpDigits.length; i++) {
            const inputSelector = `body > app-root:nth-child(1) > app-otp:nth-child(2) > div:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(4) > div:nth-child(2) > div:nth-child(1) > input:nth-child(${i + 1})`;
            await this.page.locator(inputSelector).fill(otpDigits[i]);
        }
        await ReuseMethod.Screenshot(this.page, TD.TUID, 'OTPEntered');
        await this.page.getByRole('button', { name: 'Verify' }).click();

        if (TD.UploadPAN === 'Y') {
            console.log("Uploading PAN Card...");
            const filePath = `src/test/resources/PAN.png`;

            // Re-added loader wait for synchronization
            await ReuseMethod.waitForLoader(this.page, this.loaderXpath);

            // Attempt to use hidden file input directly if it exists, otherwise click the box
            const fileInput = this.page.locator('input[type="file"]');
            try {
                if (await fileInput.count() > 0) {
                    await fileInput.setInputFiles(filePath);
                } else {
                    const [fileChooser] = await Promise.all([
                        this.page.waitForEvent('filechooser', { timeout: 10000 }),
                        this.page.locator('text=Upload PAN Document').click({ force: true }),
                    ]);
                    await fileChooser.setFiles(filePath);
                }
            } catch (error) {
                console.log("File chooser timeout or input not found, trying fallback click on upload box");
                const [fileChooser] = await Promise.all([
                    this.page.waitForEvent('filechooser', { timeout: 10000 }),
                    this.panUpload.click({ force: true }),
                ]);
                await fileChooser.setFiles(filePath);
            }
        } else {
            console.log(`Entering PAN manually: ${TD.PAN}`);
            await this.enterPancard.waitFor({ state: 'visible', timeout: 30000 });
            await this.enterPancard.fill(TD.PAN);
        }
        await ReuseMethod.Screenshot(this.page, TD.TUID, 'PANEntered');

        console.log("Clicking Verify KYC");
        await this.verifyKYC.click();
        await ReuseMethod.Screenshot(this.page, TD.TUID, 'KYCVerificationStarted');



        await this.ok.waitFor({ state: 'visible', timeout: 30000 });
        await this.ok.click();
        await ReuseMethod.Screenshot(this.page, TD.TUID, 'KYC_Success_OkClicked');

        await this.selectDocumentType.waitFor({ state: 'visible', timeout: 30000 });
        await this.selectDocumentType.click();
        await ReuseMethod.getDropDownOption(this.page, TD.DocumentType);

        await this.aadhaarCardNumber.waitFor({ state: 'visible', timeout: 30000 });
        await this.aadhaarCardNumber.fill(TD.AadhaarCardNumber);
        await ReuseMethod.Screenshot(this.page, TD.TUID, 'AadhaarEntered');

        await this.verify.click();

        // Aadhaar OTP Entry (6 digits)
        const aadhaarOTP = TD.AadhaarOTP || "123456";
        console.log(`Entering Aadhaar OTP: ${aadhaarOTP}`);
        for (let i = 1; i <= 6; i++) {
            await this.page.locator(`//div[4]/div/input[${i}]`).fill(aadhaarOTP[i - 1]);
        }
        await ReuseMethod.Screenshot(this.page, TD.TUID, 'AadhaarOTPEntered');
        await this.verifyAdharOtp.click();
        await ReuseMethod.Screenshot(this.page, TD.TUID, 'AadhaarVerified');

        await this.ok.waitFor({ state: 'visible', timeout: 30000 });
        console.log("Aadhaar Verified - Clicking OK on success modal");
        await this.ok.click();
        await ReuseMethod.Screenshot(this.page, TD.TUID, 'Aadhaar_Success_OkClicked');

        await this.dateOfBirth.waitFor({ state: 'visible', timeout: 30000 });
        await this.dateOfBirth.click();
        await ReuseMethod.selectDate(this.page, TD.Dob || TD.DateOfBirth);
        await ReuseMethod.Screenshot(this.page, TD.TUID, 'DateOfBirthSelected');

        await this.genderSelection.waitFor({ state: 'visible', timeout: 30000 });
        await this.genderSelection.click();
        await ReuseMethod.getDropDownOption(this.page, TD.Gender);

        await this.maritalStatusSelection.waitFor({ state: 'visible', timeout: 30000 });
        await this.maritalStatusSelection.click();
        await ReuseMethod.getDropDownOption(this.page, TD.MaritalStatus);

        await this.saveAndNext.waitFor({ state: 'visible', timeout: 30000 });
        console.log("Clicking Save & Next for Personal Details");
        await this.saveAndNext.click();
        await ReuseMethod.Screenshot(this.page, TD.TUID, 'PersonalDetailsSaved');
        console.log("Personal Details Saved successfully");

        await this.premiseOwnership.waitFor({ state: 'visible', timeout: 30000 });
        await this.premiseOwnership.click();
        await ReuseMethod.getDropDownOption(this.page, TD.PremiseOwnership);

        await this.addressType.waitFor({ state: 'visible', timeout: 30000 });
        await this.addressType.click();
        await ReuseMethod.getDropDownOption(this.page, TD.AddressType);

        await this.addressstability.waitFor({ state: 'visible', timeout: 30000 });
        await this.addressstability.fill(TD.AddressStability);

        if (TD.CurrentAddressDiffernrtAsPermanant === 'Y') {
            console.log("Current address is different, clicking checkbox...");
            await this.currentAddressSameAsPermanentAddressCheck.click();
            await ReuseMethod.Screenshot(this.page, TD.TUID, 'CurrentAddressDifferent');
        }

        await this.saveAndNext.waitFor({ state: 'visible', timeout: 30000 });
        console.log("Clicking Save & Next for Address Details");
        await this.saveAndNext.click();
        await ReuseMethod.Screenshot(this.page, TD.TUID, 'AddressDetails_SaveAndNext_Clicked');
        await ReuseMethod.Screenshot(this.page, TD.TUID, 'AddressDetailsSaved');
        console.log("Address Details Saved successfully");


        if (TD.Salaried === 'Y') {
            await this.industryType.waitFor({ state: 'visible', timeout: 30000 });
            await this.industryType.click();
            await ReuseMethod.getDropDownOption(this.page, TD.IndustryType);

            await this.organizationName.waitFor({ state: 'visible', timeout: 30000 });
            await this.organizationName.fill(TD.OrganizationName);

            await this.workExperience.waitFor({ state: 'visible', timeout: 30000 });
            await this.workExperience.fill(TD.WorkExperience);

            await this.totalWorkExperience.waitFor({ state: 'visible', timeout: 30000 });
            await this.totalWorkExperience.fill(TD.TotalWorkExperience);

            await this.officialemailAddress.waitFor({ state: 'visible', timeout: 30000 });
            await this.officialemailAddress.fill(TD.OfficialEmail);

            await this.officeAddress.waitFor({ state: 'visible', timeout: 30000 });
            await this.officeAddress.fill(TD.OfficeAddress);

            await this.pinCode.waitFor({ state: 'visible', timeout: 30000 });
            await this.pinCode.fill(TD.PinCode);

            // await this.officeAreaSelection.waitFor({ state: 'visible', timeout: 30000 });
            // await this.officeAreaSelection.click();
            // await ReuseMethod.getDropDownOption(this.page, TD.OfficeArea);

            await this.saveAndNext.waitFor({ state: 'visible', timeout: 30000 });
            console.log("Clicking Save & Next for Employment Details");
            await this.saveAndNext.click();

            await this.salaryCeaditMode.waitFor({ state: 'visible', timeout: 30000 });
            await this.salaryCeaditMode.click();
            await ReuseMethod.getDropDownOption(this.page, TD.SalaryCeaditMode);

            await this.salaryCreaditBank.waitFor({ state: 'visible', timeout: 30000 });
            await this.salaryCreaditBank.click();
            await ReuseMethod.getDropDownOption(this.page, TD.SalaryCreaditBank);

            await this.netMonthlySalary.waitFor({ state: 'visible', timeout: 30000 });
            console.log(`Filling Financial Details - Net Monthly Salary: ${TD.NetMonthlySalary}`);
            await this.netMonthlySalary.fill(TD.NetMonthlySalary);

            await this.variablePay.waitFor({ state: 'visible', timeout: 30000 });
            await this.variablePay.fill(TD.VariablePay);

            await this.othermonthlyIncome.waitFor({ state: 'visible', timeout: 30000 });
            await this.othermonthlyIncome.fill(TD.OtherMonthlyIncome);

            await this.existingEmi.waitFor({ state: 'visible', timeout: 30000 });
            await this.existingEmi.fill(TD.ExistingEmi);

            await this.creaditcardOutstanding.waitFor({ state: 'visible', timeout: 30000 });
            await this.creaditcardOutstanding.fill(TD.CreditCardOutstanding);


        } else {

            console.log("Selecting Self-Employed employment type");
            await this.selfemployedCheck.waitFor({ state: 'visible', timeout: 30000 });
            await this.selfemployedCheck.click();

            await this.nameofBusiness.waitFor({ state: 'visible', timeout: 30000 });
            console.log(`Entering Name of Business: ${TD.NameOfBusiness}`);
            await this.nameofBusiness.fill(TD.NameOfBusiness);

            await this.natureofBusiness.waitFor({ state: 'visible', timeout: 30000 });
            await this.natureofBusiness.click();
            await ReuseMethod.getDropDownOption(this.page, TD.NatureOfBusiness);

            await this.businessstartDate.waitFor({ state: 'visible', timeout: 30000 });
            console.log("Clicking Business Start Date to open calendar");
            await this.businessstartDate.click();
            await ReuseMethod.selectDate(this.page, TD.BusinessStartDate);
            await ReuseMethod.Screenshot(this.page, TD.TUID, 'BusinessStartDateSelected');

            if (TD.GST === 'Y') {
                await this.gstCheck.waitFor({ state: 'visible', timeout: 30000 });
                console.log("Checking GST Yes");
                await this.gstCheck.click();

                await this.enetergstNumber.waitFor({ state: 'visible', timeout: 30000 });
                console.log(`Entering GST Number: ${TD.EnterGstNumber}`);
                await this.enetergstNumber.fill(TD.EnterGstNumber);

                await this.verifyGST.waitFor({ state: 'visible', timeout: 30000 });
                console.log("Clicking Verify GST");
                await this.verifyGST.click();

                await this.ok.waitFor({ state: 'visible', timeout: 30000 });
                await this.ok.click();
                await ReuseMethod.Screenshot(this.page, TD.TUID, 'GstVerified');

            }

            await this.businessAddress.waitFor({ state: 'visible', timeout: 30000 });
            console.log(`Entering Business Address: ${TD.BusinessAddress}`);
            await this.businessAddress.fill(TD.BusinessAddress);

            console.log(`Entering Pin Code: ${TD.PinCode}`);
            await this.businessPincode.fill(TD.PinCode);

            // await this.businessAreaSelection.waitFor({ state: 'visible', timeout: 30000 });
            // await this.businessAreaSelection.click();
            // await ReuseMethod.getDropDownOption(this.page, TD.OfficeArea);

            await this.saveAndNext.waitFor({ state: 'visible', timeout: 30000 });
            console.log("Clicking Save & Next for Employment Details");
            await this.saveAndNext.click();

            await this.buisnessVintage.waitFor({ state: 'visible', timeout: 30000 })
            await this.buisnessVintage.fill(TD.BuisnessVintage);

            await this.anualTurnover.waitFor({ state: 'visible', timeout: 30000 })
            await this.anualTurnover.fill(TD.AnnualTurnOver);

            await this.netMargin.waitFor({ state: 'visible', timeout: 30000 })
            await this.netMargin.fill(TD.NetMargin);

            await this.monthlyIncom.waitFor({ state: 'visible', timeout: 30000 })
            await this.monthlyIncom.fill(TD.MonthlyIncome);

            if (TD.ExistingEMI === 'Y') {
                await this.existinEmi1.waitFor({ state: 'visible', timeout: 30000 })
                await this.existinEmi1.click();

                await this.existingemiMomthly.waitFor({ state: 'visible', timeout: 30000 })
                await this.existingemiMomthly.fill(TD.existingemiMomthly); 8000
            }

            if (TD.ODCC === 'Y') {
                await this.ODCC.waitFor({ state: 'visible', timeout: 30000 })
                await this.ODCC.click();

                await this.ODCCLimit.waitFor({ state: 'visible', timeout: 30000 })
                await this.ODCCLimit.fill(TD.ODCCLimit);


            }



            await ReuseMethod.Screenshot(this.page, TD.TUID, 'EmploymentDetailsSaved');
            console.log("Employment Details Saved successfully");

        }



        await this.saveAndNext.waitFor({ state: 'visible', timeout: 30000 });
        console.log("Clicking Save & Next for Employment Details");
        await this.saveAndNext.click();

        await this.ok.waitFor({ state: 'visible', timeout: 30000 });
        await this.ok.click();





        if (TD.CoApplicant === 'Y') {
            console.log("Starting Co-applicant flow...");
            await this.addCoApp.waitFor({ state: 'visible', timeout: 30000 });
            await this.addCoApp.click();

            if (TD.UploadPAN === 'Y') {
                console.log("Uploading PAN Card...");
                const filePath = `src/test/resources/PAN.png`;

                // Re-added loader wait for synchronization
                await ReuseMethod.waitForLoader(this.page, this.loaderXpath);

                // Attempt to use hidden file input directly if it exists, otherwise click the box
                const fileInput = this.page.locator('input[type="file"]');
                if (await fileInput.count() > 0) {
                    await fileInput.setInputFiles(filePath);
                } else {
                    const [fileChooser] = await Promise.all([
                        this.page.waitForEvent('filechooser'),
                        this.panUpload.click(),
                    ]);
                    await fileChooser.setFiles(filePath);
                }
            } else {
                console.log(`Entering PAN manually: ${TD.PAN}`);
                await this.enterPancard.waitFor({ state: 'visible', timeout: 30000 });
                await this.enterPancard.fill(TD.PAN);
            }
            await ReuseMethod.Screenshot(this.page, TD.TUID, 'PANEntered');

            await this.page.waitForTimeout(3000);
            console.log("Clicking Verify KYC");
            await this.verifyKYC.click();
            await ReuseMethod.Screenshot(this.page, TD.TUID, 'KYCVerificationStarted');



            await this.ok.waitFor({ state: 'visible', timeout: 30000 });
            await this.ok.click();
            await ReuseMethod.Screenshot(this.page, TD.TUID, 'OkClicked');

            await this.selectDocumentType.waitFor({ state: 'visible', timeout: 30000 });
            await this.selectDocumentType.click();
            await ReuseMethod.getDropDownOption(this.page, TD.DocumentType);

            await this.aadhaarCardNumber.waitFor({ state: 'visible', timeout: 30000 });
            await this.aadhaarCardNumber.fill(TD.AadhaarCardNumber);
            await ReuseMethod.Screenshot(this.page, TD.TUID, 'AadhaarEntered');

            await this.verify.click();

            // Aadhaar OTP Entry (6 digits)
            const aadhaarOTP = TD.AadhaarOTP || "123456";
            console.log(`Entering Aadhaar OTP: ${aadhaarOTP}`);
            for (let i = 1; i <= 6; i++) {
                await this.page.locator(`//div[4]/div/input[${i}]`).fill(aadhaarOTP[i - 1]);
            }
            await ReuseMethod.Screenshot(this.page, TD.TUID, 'AadhaarOTPEntered');
            await this.verifyAdharOtp.click();
            await ReuseMethod.Screenshot(this.page, TD.TUID, 'AadhaarVerified');

            await this.ok.waitFor({ state: 'visible', timeout: 30000 });
            console.log("Aadhaar Verified - Clicking OK on success modal");
            await this.ok.click();

            await this.NameofCopp.waitFor({ state: 'visible', timeout: 30000 });
            console.log(`Filling Co-applicant Name: ${TD.NameofCopp}`);
            await this.NameofCopp.fill(TD.NameofCopp);

            await this.mobilenoofCopp.waitFor({ state: 'visible', timeout: 30000 });
            console.log(`Filling Co-applicant Mobile Number: ${TD.mobilenoofCopp}`);
            await this.mobilenoofCopp.fill(TD.mobilenoofCopp);

            await this.coppDOB.waitFor({ state: 'visible', timeout: 30000 });
            await this.coppDOB.click();
            await ReuseMethod.selectDate(this.page, TD.CoppDob || TD.CoppDateOfBirth);
            await ReuseMethod.Screenshot(this.page, TD.TUID, 'DateOfBirthSelected');

            await this.coppGender.waitFor({ state: 'visible', timeout: 30000 });
            await this.coppGender.click();
            await ReuseMethod.getDropDownOption(this.page, TD.CoppGender);

            await this.coppMaritalStatus.waitFor({ state: 'visible', timeout: 30000 });
            await this.coppMaritalStatus.click();
            await ReuseMethod.getDropDownOption(this.page, TD.CoppMaritalStatus);

            await this.copprelationshipwithApplicant.waitFor({ state: 'visible', timeout: 30000 });
            await this.copprelationshipwithApplicant.click();
            await ReuseMethod.getDropDownOption(this.page, TD.RelationshipwithApplicant);

            await this.saveAndNext.waitFor({ state: 'visible', timeout: 30000 });
            await this.saveAndNext.click();

            await this.addressLine1.waitFor({ state: 'visible', timeout: 30000 });
            console.log(`Filling Co-applicant Address Line 1: ${TD.AddressLine1}`);
            await this.addressLine1.fill(TD.AddressLine1);

            await this.addressLine2.waitFor({ state: 'visible', timeout: 30000 });
            console.log(`Filling Co-applicant Address Line 2: ${TD.AddressLine2}`);
            await this.addressLine2.fill(TD.AddressLine2);

            await this.coppPincode.waitFor({ state: 'visible', timeout: 30000 });
            await this.coppPincode.fill(TD.PinCode);




            await this.coppPremiseOwnership.waitFor({ state: 'visible', timeout: 30000 });
            await this.coppPremiseOwnership.click();
            await ReuseMethod.getDropDownOption(this.page, TD.CoppPremiseOwnership);

            await this.coppaddressType.waitFor({ state: 'visible', timeout: 30000 });
            await this.coppaddressType.click();
            await ReuseMethod.getDropDownOption(this.page, TD.CoppAddressType);

            await this.coppAddressStability.waitFor({ state: 'visible', timeout: 30000 });
            await this.coppAddressStability.fill(TD.CoppAddressStability);

            await this.saveAndNext.waitFor({ state: 'visible', timeout: 30000 });
            await this.saveAndNext.click();

            if (TD.CoppEarner === 'Y') {
                console.log("Co-applicant is Earner");
                await this.coppEarner.waitFor({ state: 'visible', timeout: 30000 });
                await this.coppEarner.click();

                await this.coppIndustryType.waitFor({ state: 'visible', timeout: 30000 });
                await this.coppIndustryType.click();
                await ReuseMethod.getDropDownOption(this.page, TD.CoppIndustryType);

                await this.coppOrganizationName.waitFor({ state: 'visible', timeout: 30000 });
                await this.coppOrganizationName.fill(TD.CoppOrganizationName);

                await this.coppWorkExperience.waitFor({ state: 'visible', timeout: 30000 });
                await this.coppWorkExperience.fill(TD.CoppWorkExperience);

                await this.coppTotalWorkExperience.waitFor({ state: 'visible', timeout: 30000 });
                await this.coppTotalWorkExperience.fill(TD.CoppTotalWorkExperience);

                await this.coppOfficialEmail.waitFor({ state: 'visible', timeout: 30000 });
                await this.coppOfficialEmail.fill(TD.CoppOfficialEmail);

                await this.coppOfficeAddress.waitFor({ state: 'visible', timeout: 30000 });
                await this.coppOfficeAddress.fill(TD.CoppOfficeAddress);

                await this.coppPinCode.waitFor({ state: 'visible', timeout: 30000 });
                await this.coppPinCode.fill(TD.CoppPinCode);

                await this.saveAndNext.waitFor({ state: 'visible', timeout: 30000 });
                await this.saveAndNext.click();

            } else if (TD.CoppNonEarner === 'N') {
                console.log("Co-applicant is Non-Earner");
                await this.coppNonEarner.waitFor({ state: 'visible', timeout: 30000 });
                await this.coppNonEarner.click();
            }





            await this.coppSalaryCreditMode.waitFor({ state: 'visible', timeout: 30000 });
            await this.coppSalaryCreditMode.click();
            await ReuseMethod.getDropDownOption(this.page, TD.CoppSalaryCeaditMode);

            await this.coppSalaryCreaditBank.waitFor({ state: 'visible', timeout: 30000 });
            await this.coppSalaryCreaditBank.click();
            await ReuseMethod.getDropDownOption(this.page, TD.CoppSalaryCreaditBank);

            await this.coppNetMonthlySalary.waitFor({ state: 'visible', timeout: 30000 });
            console.log(`Filling Financial Details - Net Monthly Salary: ${TD.CoppNetMonthlySalary}`);
            await this.coppNetMonthlySalary.fill(TD.CoppNetMonthlySalary);

            await this.coppVariableBonus.waitFor({ state: 'visible', timeout: 30000 });
            await this.coppVariableBonus.fill(TD.CoppVariablePay);

            await this.coppOtherMonthlyIncome.waitFor({ state: 'visible', timeout: 30000 });
            await this.coppOtherMonthlyIncome.fill(TD.CoppOtherMonthlyIncome);

            await this.coppExistingEmisTotal.waitFor({ state: 'visible', timeout: 30000 });
            await this.coppExistingEmisTotal.fill(TD.CoppExistingEmi);

            await this.coppCreditCardOutstanding.waitFor({ state: 'visible', timeout: 30000 });
            await this.coppCreditCardOutstanding.fill(TD.coppCreditCardOutstanding);

            await this.saveAndNext.waitFor({ state: 'visible', timeout: 30000 });
            console.log("Clicking Save & Next for Income Details");
            await this.saveAndNext.click();
            await ReuseMethod.Screenshot(this.page, TD.TUID, 'IncomeDetailsSaved');
            console.log("Income Details Saved successfully");

            await this.ok.waitFor({ state: 'visible', timeout: 30000 });
            await this.ok.click();
        }


        if (TD.Guarantor === 'Y') {
            console.log("Starting Guarantor flow...");
            await this.addGuarantor.waitFor({ state: 'visible', timeout: 30000 });
            await this.addGuarantor.click();

            if (TD.UploadPAN === 'Y') {
                console.log("Uploading PAN Card...");
                const filePath = `src/test/resources/PAN.png`;

                // Re-added loader wait for synchronization
                await ReuseMethod.waitForLoader(this.page, this.loaderXpath);

                // Attempt to use hidden file input directly if it exists, otherwise click the box
                const fileInput = this.page.locator('input[type="file"]');
                try {
                    if (await fileInput.count() > 0) {
                        await fileInput.setInputFiles(filePath);
                    } else {
                        const [fileChooser] = await Promise.all([
                            this.page.waitForEvent('filechooser', { timeout: 10000 }),
                            this.page.locator('text=Upload PAN Document').click({ force: true }),
                        ]);
                        await fileChooser.setFiles(filePath);
                    }
                } catch (error) {
                    console.log("File chooser timeout or input not found, trying fallback click on upload box");
                    const [fileChooser] = await Promise.all([
                        this.page.waitForEvent('filechooser', { timeout: 10000 }),
                        this.panUpload.click({ force: true }),
                    ]);
                    await fileChooser.setFiles(filePath);
                }
            } else {
                console.log(`Entering PAN manually: ${TD.PAN}`);
                await this.enterPancard.waitFor({ state: 'visible', timeout: 30000 });
                await this.enterPancard.fill(TD.PAN);
            }
            await ReuseMethod.Screenshot(this.page, TD.TUID, 'PANEntered');

            console.log("Clicking Verify KYC");
            await this.verifyKYC.click();
            await ReuseMethod.Screenshot(this.page, TD.TUID, 'KYCVerificationStarted');



            await this.ok.waitFor({ state: 'visible', timeout: 30000 });
            await this.ok.click();
            await ReuseMethod.Screenshot(this.page, TD.TUID, 'OkClicked');

            await this.skip.waitFor({ state: 'visible', timeout: 30000 });
            await this.skip.click();
            await ReuseMethod.Screenshot(this.page, TD.TUID, 'Skipped');

            await this.nameofGurrantor.waitFor({ state: 'visible', timeout: 30000 });
            console.log(`Filling Co-applicant Name: ${TD.nameofGurrantor}`);
            await this.nameofGurrantor.fill(TD.nameofGurrantor);

            await this.mobilenoofGurrantor.waitFor({ state: 'visible', timeout: 30000 });
            console.log(`Filling Co-applicant Mobile Number: ${TD.mobilenoofGurrantor}`);
            await this.mobilenoofGurrantor.fill(TD.mobilenoofGurrantor);

            await this.dobofGurrantor.waitFor({ state: 'visible', timeout: 30000 });
            await this.dobofGurrantor.click();
            await ReuseMethod.selectDate(this.page, TD.GurrantorDOB);
            await ReuseMethod.Screenshot(this.page, TD.TUID, 'DateOfBirthSelected');

            await this.genderofGurrantor.waitFor({ state: 'visible', timeout: 30000 });
            await this.genderofGurrantor.click();
            await ReuseMethod.getDropDownOption(this.page, TD.GurrantorGender);

            await this.maritalStatusofGurrantor.waitFor({ state: 'visible', timeout: 30000 });
            await this.maritalStatusofGurrantor.click();
            await ReuseMethod.getDropDownOption(this.page, TD.GurrantorMaritalStatus);

            await this.gurrantorrelationshipwithApplicant.waitFor({ state: 'visible', timeout: 30000 });
            await this.gurrantorrelationshipwithApplicant.click();
            await ReuseMethod.getDropDownOption(this.page, TD.GurrantorRelationshipwithApplicant);

            await this.saveAndNext.waitFor({ state: 'visible', timeout: 30000 });
            await this.saveAndNext.click();

            await this.gurrantorAddressLine1.waitFor({ state: 'visible', timeout: 30000 });
            console.log(`Filling Co-applicant Address Line 1: ${TD.GurrantorAddressLine1}`);
            await this.gurrantorAddressLine1.fill(TD.GurrantorAddressLine1);

            await this.gurrantorAddressLine2.waitFor({ state: 'visible', timeout: 30000 });
            console.log(`Filling Co-applicant Address Line 2: ${TD.GurrantorAddressLine2}`);
            await this.gurrantorAddressLine2.fill(TD.GurrantorAddressLine2);

            await this.gurrantorPinCode.waitFor({ state: 'visible', timeout: 30000 });
            await this.gurrantorPinCode.fill(TD.GurrantorPinCode);



            await this.gurrantorPremiseOwnership.waitFor({ state: 'visible', timeout: 30000 });
            await this.gurrantorPremiseOwnership.click();
            await ReuseMethod.getDropDownOption(this.page, TD.GurrantorPremiseOwnership);

            await this.gurrantorAddressType.waitFor({ state: 'visible', timeout: 30000 });
            await this.gurrantorAddressType.click();
            await ReuseMethod.getDropDownOption(this.page, TD.GurrantorAddressType);

            await this.gurrantorAddressStability.waitFor({ state: 'visible', timeout: 30000 });
            await this.gurrantorAddressStability.fill(TD.GurrantorAddressStability);

            await this.saveAndNext.waitFor({ state: 'visible', timeout: 30000 });
            await this.saveAndNext.click();

            await this.ok.waitFor({ state: 'visible', timeout: 30000 });
            console.log("Clicking OK on final confirmation modal");
            await this.ok.click();

        }

        await this.saveAndNext.waitFor({ state: 'visible', timeout: 30000 });
        await this.saveAndNext.click();

        await this.ok.waitFor({ state: 'visible', timeout: 30000 });
        console.log("Clicking OK on final confirmation modal");
        await this.ok.click();



        console.log("Uploading Voter Document...");
        const voterDocPath = `src/test/resources/PAN.png`;
        const [voterDocChooser] = await Promise.all([
            this.page.waitForEvent('filechooser'),
            this.uploadvoterDoc.click(),
        ]);
        await voterDocChooser.setFiles(voterDocPath);
        await ReuseMethod.waitForLoader(this.page, this.loaderXpath);
        await ReuseMethod.Screenshot(this.page, TD.TUID, 'VoterDocUploaded');

        await this.ok.waitFor({ state: 'visible', timeout: 30000 });
        await this.ok.click();
        await ReuseMethod.waitForLoader(this.page, this.loaderXpath);

        const coApplicantBtn = this.page.locator(`//button[normalize-space()='Co-Applicant']`);
        const guarantorBtn = this.page.locator(`//button[normalize-space()='Guarantor']`);

        if (await coApplicantBtn.isVisible()) {
            console.log("Co-Applicant button visible, clicking and re-uploading...");
            await coApplicantBtn.click();

            await ReuseMethod.waitForLoader(this.page, this.loaderXpath);

            console.log("Uploading Voter Document for Co-Applicant...");
            const [voterDocChooser2] = await Promise.all([
                this.page.waitForEvent('filechooser'),
                this.uploadvoterDoc.click(),
            ]);
            await voterDocChooser2.setFiles(voterDocPath);
            await ReuseMethod.waitForLoader(this.page, this.loaderXpath);
            await ReuseMethod.Screenshot(this.page, TD.TUID, 'VoterDocUploaded_CoApp');

            await this.ok.waitFor({ state: 'visible', timeout: 30000 });
            await this.ok.click();
            await ReuseMethod.waitForLoader(this.page, this.loaderXpath);
        }

        if (await guarantorBtn.isVisible()) {
            console.log("Guarantor button visible, clicking and re-uploading...");
            await guarantorBtn.click();

            await ReuseMethod.waitForLoader(this.page, this.loaderXpath);

            console.log("Uploading Voter Document for Guarantor...");
            const [voterDocChooser3] = await Promise.all([
                this.page.waitForEvent('filechooser'),
                this.uploadvoterDoc.click(),
            ]);
            await voterDocChooser3.setFiles(voterDocPath);
            await ReuseMethod.waitForLoader(this.page, this.loaderXpath);
            await ReuseMethod.Screenshot(this.page, TD.TUID, 'VoterDocUploaded_Guar');

            await this.ok.waitFor({ state: 'visible', timeout: 30000 });
            await this.ok.click();
            await ReuseMethod.waitForLoader(this.page, this.loaderXpath);
        }

        await this.save.waitFor({ state: 'visible', timeout: 30000 });
        console.log("Clicking Save for Document Uploads");
        await this.save.click();

        await this.ok.waitFor({ state: 'visible', timeout: 30000 });
        await this.ok.click();
        if (TD.Product === 'Home Loan') {
            console.log("Filling Property Details for Home Loan...");
            await this.collateralType.waitFor({ state: 'visible', timeout: 30000 });
            await this.collateralType.click();
            await ReuseMethod.getDropDownOption(this.page, TD.CollateralType);
            await ReuseMethod.Screenshot(this.page, TD.TUID, 'CollateralTypeSelected');

            await this.propertyType.waitFor({ state: 'visible', timeout: 30000 });
            await this.propertyType.click();
            await ReuseMethod.getDropDownOption(this.page, TD.PropertyType);
            await ReuseMethod.Screenshot(this.page, TD.TUID, 'PropertyTypeSelected');

            await this.completionStatus.waitFor({ state: 'visible', timeout: 30000 });
            await this.completionStatus.click();
            await ReuseMethod.getDropDownOption(this.page, TD.CompletionStatus);
            await ReuseMethod.Screenshot(this.page, TD.TUID, 'CompletionStatusSelected');

            await this.aggrementValue.waitFor({ state: 'visible', timeout: 30000 });
            await this.aggrementValue.fill(TD.AggrementValue);
            await ReuseMethod.Screenshot(this.page, TD.TUID, 'AggrementValueEntered');

            await this.propertyAddress1.waitFor({ state: 'visible', timeout: 30000 });
            await this.propertyAddress1.fill(TD.PropertyAddress1);
            await ReuseMethod.Screenshot(this.page, TD.TUID, 'PropertyAddress1Entered');

            await this.propertyAddress2.waitFor({ state: 'visible', timeout: 30000 });
            await this.propertyAddress2.fill(TD.PropertyAddress2);
            await ReuseMethod.Screenshot(this.page, TD.TUID, 'PropertyAddress2Entered');

            await this.propertyPincode.waitFor({ state: 'visible', timeout: 30000 });
            await this.propertyPincode.fill(TD.PropertyPincode);
            await ReuseMethod.Screenshot(this.page, TD.TUID, 'PropertyPincodeEntered');

            await this.saveAndContinue.waitFor({ state: 'visible', timeout: 30000 });
            await this.saveAndContinue.click();
            await ReuseMethod.waitForLoader(this.page, this.loaderXpath);

            await this.ok.waitFor({ state: 'visible', timeout: 30000 });
            await this.ok.click();
            await ReuseMethod.waitForLoader(this.page, this.loaderXpath);


        } else if (TD.Product === 'Solar Loan') {
            console.log("Filling Solar Details for Solar Loan...");
            await this.solarState.waitFor({ state: 'visible', timeout: 30000 });
            await this.solarState.click();
            await ReuseMethod.getDropDownOption(this.page, TD.SolarState);
            await ReuseMethod.Screenshot(this.page, TD.TUID, 'SolarStateSelected');

            await this.nameofelectricityBoard.waitFor({ state: 'visible', timeout: 30000 });
            await this.nameofelectricityBoard.click();
            await ReuseMethod.getDropDownOption(this.page, TD.NameOfElectricityBoard);
            await ReuseMethod.Screenshot(this.page, TD.TUID, 'NameOfElectricityBoardSelected');

            await this.consumwerNumber.waitFor({ state: 'visible', timeout: 30000 });
            await this.consumwerNumber.fill(TD.ConsumerNumber);
            await ReuseMethod.Screenshot(this.page, TD.TUID, 'ConsumerNumberEntered');

            await this.verifybuttonforConsumerNumber.waitFor({ state: 'visible', timeout: 30000 });
            await this.verifybuttonforConsumerNumber.click();
            await ReuseMethod.Screenshot(this.page, TD.TUID, 'ConsumerNumberVerified');

            await this.ok.waitFor({ state: 'visible', timeout: 30000 });
            await this.ok.click();

            // await this.solarAreaname.waitFor({ state: 'visible', timeout: 30000 });
            // await this.solarAreaname.click();
            // await ReuseMethod.getDropDownOption(this.page, TD.SolarAreaName);
            // await ReuseMethod.Screenshot(this.page, TD.TUID, 'SolarAreaNameSelected');

            // await this.propertyAddress3.waitFor({ state: 'visible', timeout: 30000 });
            // await this.propertyAddress3.fill(TD.PropertyAddress3);
            // await ReuseMethod.Screenshot(this.page, TD.TUID, 'PropertyAddress3Entered');

            // await this.solarPincode.waitFor({ state: 'visible', timeout: 30000 });
            // await this.solarPincode.fill(TD.SolarPincode);
            // await ReuseMethod.Screenshot(this.page, TD.TUID, 'SolarPincodeEntered');

            await this.nameofVendor.waitFor({ state: 'visible', timeout: 30000 });
            await this.nameofVendor.click();
            await ReuseMethod.getDropDownOption(this.page, TD.NameOfVendor);
            await ReuseMethod.Screenshot(this.page, TD.TUID, 'NameOfVendorSelected');

            if (TD.IsLoanAvailedOnAboveProperty === 'Yes') {
                await this.isloanavailedonabovePropertyYes.waitFor({ state: 'visible', timeout: 30000 });
                await this.isloanavailedonabovePropertyYes.click();
                await ReuseMethod.Screenshot(this.page, TD.TUID, 'IsLoanAvailedOnAbovePropertyYesSelected');

                await this.instiuteName.waitFor({ state: 'visible', timeout: 30000 });
                await this.instiuteName.fill(TD.InstiuteName);
                await ReuseMethod.Screenshot(this.page, TD.TUID, 'InstiuteNameEntered');

                await this.loanoutstandingAmount.waitFor({ state: 'visible', timeout: 30000 });
                await this.loanoutstandingAmount.fill(TD.loanoutstandingAmount);
                await ReuseMethod.Screenshot(this.page, TD.TUID, 'loanoutstandingAmountEntered');

                await this.propertyEmi.waitFor({ state: 'visible', timeout: 30000 });
                await this.propertyEmi.fill(TD.propertyEmi);
                await ReuseMethod.Screenshot(this.page, TD.TUID, 'propertyEmiEntered');
            }

            await this.isloanavailedonabovePropertyNo.waitFor({ state: 'visible', timeout: 30000 });
            await this.isloanavailedonabovePropertyNo.click();
            await ReuseMethod.Screenshot(this.page, TD.TUID, 'IsLoanAvailedOnAbovePropertyNoSelected');


            await this.nextforOffers.waitFor({ state: 'visible', timeout: 30000 });
            await this.nextforOffers.click();
            await ReuseMethod.waitForLoader(this.page, this.loaderXpath);
            await ReuseMethod.Screenshot(this.page, TD.TUID, 'NextForOffersClicked');


        }



        await this.consentdata1.waitFor({ state: 'visible', timeout: 30000 });
        console.log("Checking Consent Data 1");

        await this.consentdata1.click();

        await this.consentdata2.waitFor({ state: 'visible', timeout: 30000 });
        console.log("Checking Consent Data 2 (Terms & Conditions)");
        await this.consentdata2.click();

        await this.checkOffer.waitFor({ state: 'visible', timeout: 30000 });
        console.log("Clicking Check Offer");
        await ReuseMethod.Screenshot(this.page, TD.TUID, 'CheckOfferPage');
        await this.checkOffer.click();

        try {
            await this.page.locator('button:has-text("View Details")').first().waitFor({ state: 'visible', timeout: 10000 });
        } catch (e) {
            console.log("No 'View Details' buttons appeared after 30 seconds. Taking screenshot and ending script.");
            await ReuseMethod.Screenshot(this.page, TD.TUID, 'ViewDetails_Not_Visible');
            return;
        }

        const viewDetailsButtons = await this.page.locator('button:has-text("View Details")').all();
        console.log(`Found ${viewDetailsButtons.length} "View Details" buttons.`);

        if (viewDetailsButtons.length === 0) {
            console.log("No 'View Details' buttons found. Taking screenshot and ending script.");
            await ReuseMethod.Screenshot(this.page, TD.TUID, 'No_ViewDetailsButtons_Found');
            return;
        }

        const extractedData = [];
        for (let i = 0; i < viewDetailsButtons.length; i++) {
            console.log(`Clicking "View Details" button #${i + 1}`);
            await viewDetailsButtons[i].click();
            await this.page.waitForTimeout(2000); // Wait for modal to appear


            let detailContainer = this.page.locator('.modal-content, .offcanvas, .detail-view, .mat-dialog-container').first();

            if (!(await detailContainer.isVisible())) {
                detailContainer = this.page.locator('div:has-text("Payment Terms")').last();
            }

            if (await detailContainer.isVisible()) {
                const rowData = { TUID: TD.TUID, PAN: TD.PAN, ButtonIndex: i + 1 };

                const bankLocator = this.page.locator("//span[@class='text-white text-base font-semibold']");
                rowData["Bank"] = (await bankLocator.isVisible()) ? (await bankLocator.innerText()).trim() : "";

                const labels = [
                    "Loan Amount",
                    "Annual Interest Rate",
                    "Other Upfront Charges",
                    "Processing Fees",
                    "Insurance Charges",
                    "Financial Model",
                    "Tenure of Loan"
                ];

                for (let j = 0; j < labels.length; j++) {
                    const spanLocator = this.page.locator(`(//div/div/span[2])[${j + 1}]`);
                    if (await spanLocator.isVisible()) {
                        rowData[labels[j]] = (await spanLocator.innerText()).trim();
                    } else {
                        rowData[labels[j]] = "";
                    }
                }
                extractedData.push(rowData);

                // Close the details view
                const closeButton = this.page.locator("//button[@class='text-gray-600 hover:text-gray-800']");
                if (await closeButton.isVisible()) {
                    await closeButton.click();
                    await this.page.waitForTimeout(500);
                }
            } else {
                console.log(`Detail view not visible for button #${i + 1}`);
            }
        }

        if (extractedData.length > 0) {
            const fileName = `reports/OfferDetails/Offer_Details_${TD.TUID}.xlsx`;
            await ExcelUtils.writeExcel(extractedData, fileName);
            console.log(`Extracted offer details saved to ${fileName}`);


        }

        await this.page.waitForTimeout(3000);


        console.log("--- End-to-End Flow Completed Successfully ---");
    }
}

export default ProductPage;
