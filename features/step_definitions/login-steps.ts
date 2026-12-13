import { Browser, chromium, Page } from "playwright";
import {Given, When, Then} from "@cucumber/cucumber"
let browser:Browser;
let page:Page;
       
         Given('user is on the home page', async function () {
           // Write code here that turns the phrase above into concrete actions
           browser=await chromium.launch({headless:false});
           page=await browser.newPage();

          await page.goto("https://demoblaze.com/")
         
         });
       
         Given('user click on login link', async function () {
           // Write code here that turns the phrase above into concrete actions
           await page.locator('//a[@id="login2"]').click()
         });
       


         When('user enters username as {string}', async function (username) {
           // Write code here that turns the phrase above into concrete actions
           await page.locator('//input[@id="loginusername"]').fill(username)
         });
       

       
         When('user enters password as {string}', async function (password) {
           // Write code here that turns the phrase above into concrete actions
           await page.locator('//input[@id="loginpassword"]').fill(password)
         });
       

       
         Then('click on login button', async function () {
           // Write code here that turns the phrase above into concrete actions
         await page.locator('//button[@onclick="logIn()"]').click()
         });