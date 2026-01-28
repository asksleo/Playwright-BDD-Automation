import {test, expect} from '@playwright/test';

test('finding the has function' , async ({page}) => {
    await page.goto('https://www.google.com');
await page.locator('.a4bIc',{has: page.locator('textarea.gLFyf')}).click();
await page.locator('.a4bIc',{hasNot: page.locator('textarea.gLFyf')}).send

});