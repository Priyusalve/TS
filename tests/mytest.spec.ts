// import test from "node:test";

import { hasUncaughtExceptionCaptureCallback, title } from "node:process";
import test from "node:test";

import (test,expect) from "@playwright/test";

test("title",()=>{

}) 

//Fixture - global variable : page, browser

test("verify page title",async ({page})=>{

    await page.goto("https://www.amazon.in/Clothing-Accessories-My-Shop/s?rh=n%3A1571271031%2Cp_4%3AMy.Shop");
    let title:string=await page.title();
    console.log("Title", title);

    await expect(page).toHaveTitle("Amazon Fashion");

})