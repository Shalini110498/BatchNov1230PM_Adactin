import { Given, When } from '@cucumber/cucumber';

When('the user enters a {string} in first name field', async function (firstName) {
  await this.bookpage.enterFirstName(firstName);
});

When('the user enters a {string} in last name field', async function (lastName) {
  await this.bookpage.enterLastName(lastName);
});

When('the user enters a {string}  in address field', async function(billingaddress) {
  await this.bookpage.enterAddress(billingaddress);
});

When('the user enters a {string} in credit card no field', async function(creditcardNo) {
  await this.bookpage.enterCreditCardNumber(creditcardNo);
});

When('the user select a {string} in card type field', async function(creditcardtype) {
  await this.bookpage.selectCreditCardType(creditcardtype);
});

When('the user select a {string} exp month field', async function (expirymonth) {
  await this.bookpage.selectExpiryMonth(expirymonth);
});

When('the user select a {string} exp year field', async function (expiryyear) {
  await this.bookpage.selectExpiryYear(expiryyear);
});

When('the user enters a {string} in cvv field', async function (cvv) {
  await this.bookpage.enterCvv(cvv);
});

When('the user click the book now  button', async function () {
  await this.bookpage.clickBookNow();
});
