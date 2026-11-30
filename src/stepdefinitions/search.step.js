import { When, Then } from "@cucumber/cucumber";
import { expect } from "@playwright/test";

When('user select the {string} by clicking select location field', async function(location){
  await this.searchPage.selectlocation(location);
});

When('user select the {string} by clicking select hotel field', async function(hotel){
  await this.searchPage.selecthotel(hotel);
});

When('user select the {string} by clicking select room type field', async function(roomType){
  await this.searchPage.selectroomtype(roomType);
});

When('User select the {string} by clicking select click per room field', async function(childperroom){
  await this.searchPage.selectnochild(childperroom);
});

When('user click the search button', async function(){
 await this.searchPage.clickSearchButton();
});

Then('the user should navigate to select hotel page', async function() {
    await expect(this.page).toHaveURL(/\/SelectHotel/);
});