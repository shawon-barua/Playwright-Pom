const { test, expect } = require('@playwright/test');
const TimeLine = require('../pages/Timeline.page');
const MyPage = require('../pages/MyPage.page');
const PersonalInfo = require('../pages/PersonalInfo.page');
const ShippingAddress = require('../pages/ShippingAddress.page');
const AddAddress = require('../pages/AddAddress.page');

// Use describe.serial to maintain continuous browser state across all 5 tests
test.describe.serial('Add New address in personal profile of Web App', () => {
    let page;
    let timeLine;
    let mypage;
    let personalInfo;
    let shippingAddress;
    let addAddress;

    test.beforeAll(async ({ browser }) => {
        const baseURL = process.env.BASE_URL || 'http://localhost:3000';
        page = await browser.newPage({ baseURL });
        timeLine = new TimeLine(page);
        mypage = new MyPage(page);
        personalInfo = new PersonalInfo(page);
        shippingAddress = new ShippingAddress(page);
        addAddress = new AddAddress(page);

        await timeLine.navigate();
    });

    test.afterAll(async () => {
        if (page) await page.close();
    });

    test('1. Should Go to MyPage', async () => {
        const header = await timeLine.getTimelineHeader();
        expect(header).toContain('My Timeline');
        await timeLine.goMyPage();
        const myPageHeader = await mypage.getMyPageHeader();
        expect(myPageHeader).toContain('My Page');
    });

    test('2. Should go to Personal Information', async () => {
        await mypage.goPersonalInfo();
        const infoHeader = await personalInfo.getPersonalInfoHeader();
        expect(infoHeader).toContain('My Personal Info');
    });

    test('3. Should go to Shipping Address', async () => {
        await personalInfo.goShippingAddress();
        const addHeader = await shippingAddress.getShippingAddHeader();
        expect(addHeader).toContain('Addresses');
    });

    test('4. Click on Add shipping', async () => {
        await shippingAddress.addShippingAddress();
        const formH = await addAddress.getFormHeader();
        expect(formH).toContain('Add Details');
    });

    test('5. Fill the form and save a new address', async () => {
        const firstname = 'test';
        const lastname = 'lastname';
        const address = 'address details';
        const re = new RegExp(`\\b${firstname}\\b[\\s\\S]*\\b${lastname}\\b[\\s\\S]*\\b${address}`, 'gi');

        await addAddress.fillForm(firstname, lastname, address);
        const myPageHeaderAfterSave = await mypage.getMyPageHeader();
        expect(myPageHeaderAfterSave).toContain('My Page');

        await mypage.getPersonalInfo();
        await personalInfo.goShippingAddress();
        const lastAddressText = await shippingAddress.getLastAddress();
        expect(lastAddressText).toMatch(re);
    });
});
