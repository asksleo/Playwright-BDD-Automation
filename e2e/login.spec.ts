import {test} from '@playwright/test';

    test('should login successfully', async ({page}) => {
        await page.goto('https://twfm-test-02.teleopticloud.com/Web/SSO/OpenId/Provider?openid.claimed_id=http%3A%2F%2Fspecs.openid.net%2Fauth%2F2.0%2Fidentifier_select&openid.identity=http%3A%2F%2Fspecs.openid.net%2Fauth%2F2.0%2Fidentifier_select&openid.return_to=https%3A%2F%2Ftwfm-test-02.teleopticloud.com%2FAuthenticationBridge%2Fresponse%3Fdnoa.userSuppliedIdentifier%3Ddnoahttps%253A%252F%252Ftwfm-test-02.teleopticloud.com%253A443%252FWeb%252FSSO%252F&openid.realm=https%3A%2F%2Ftwfm-test-02.teleopticloud.com%2FAuthenticationBridge%2F&openid.mode=checkid_setup&openid.ns=http%3A%2F%2Fspecs.openid.net%2Fauth%2F2.0');
        await page.locator('input[name="username"]').fill('superuserT01');
        await page.locator('input[name="password"]').fill('superuserT01');
        await page.locator('button[type="submit"]').click();
        await page.waitForURL('https://twfm-test-02.teleopticloud.com/Web/WFM/#/schedules');
    });