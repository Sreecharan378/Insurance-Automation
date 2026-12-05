class QuotePage {
    constructor(page) {
        this.page = page;

        this.url = 'https://jstestingacademy.co.in/qa-apps/insurehub/quote.html?type=health';

        this.ageInput = page.locator('#age');
        this.cityDropdown = page.locator('#cover-city');
        this.membersDropdown = page.locator('#members');
        this.coverAmountDropdown = page.locator('#cover-amount');
        this.smokerCheckbox = page.locator('#smoker');
        this.coverTypeDropdown = page.locator('#cover-type');
        this.seePlansButton = page.getByRole('button', { name: 'See plans' });
    }

    async open() {
        await this.page.goto(this.url);
    }

    async selectInsuranceType(type) {
        await this.coverTypeDropdown.selectOption({ label: type });
    }

    async enterAge(age) {
        await this.ageInput.fill(String(age));
    }

    async selectCity(city) {
        await this.cityDropdown.selectOption({ label: city });
    }

    async selectMembers(members) {
        await this.membersDropdown.selectOption({ label: members });
    }

    async selectCoverAmount(amount) {
        await this.coverAmountDropdown.selectOption({ label: amount });
    }

    async setSmokerStatus(isSmoker) {
        await this.smokerCheckbox.setChecked(isSmoker);
    }

    async clickSeePlans() {
        await this.seePlansButton.click();
    }
}

module.exports = { QuotePage };