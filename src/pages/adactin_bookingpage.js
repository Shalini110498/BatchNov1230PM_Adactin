export default class BookingHotel {
  constructor(page) {
    this.page = page;
    this.firstName = this.page.locator('//input[@id="first_name"]');
    this.lastName = this.page.locator('//input[@id="last_name"]');
    this.billingaddress = this.page.locator('//textarea[@id="address"]');
    this.creditcardNo = this.page.locator('//input[@id="cc_num"]');
    this.creditcardtype = this.page.locator('//select[@id="cc_type"]');
    this.expirymonth = this.page.locator('//select[@id="cc_exp_month"]');
    this.expiryyear = this.page.locator('//select[@id="cc_exp_year"]');
    this.cvvnumber = this.page.locator('//input[@id="cc_cvv"]');
    this.booknoubtn = this.page.locator('//input[@id="book_now"]');
  }

  async enterFirstName(firstName) {
    await this.firstName.fill(firstName);
  }
  async enterLastName(lastName) {
    await this.lastName.fill(lastName);
  }
  async enterAddress(billingaddress) {
    await this.billingaddress.fill(billingaddress);
  }
  async enterCreditCardNumber(creditcardNo) {
    await this.creditcardNo.fill(creditcardNo);
  }
  async selectCreditCardType(creditcardtype) {
    await this.creditcardtype.selectOption({ label: creditcardtype });
  }
 async selectExpiryMonth(expirymonth) {
  await this.expirymonth.selectOption(expirymonth);
}
  async selectExpiryYear(expiryyear) {
  await this.expiryyear.selectOption(expiryyear);
}
  async enterCvv(cvv) {
    await this.cvvnumber.fill(cvv);
  }
  async clickBookNow() {
    await this.booknoubtn.click();
    await this.page.waitForTimeout(5000);
  }
}