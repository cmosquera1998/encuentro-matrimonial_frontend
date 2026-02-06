import { browser, element, by } from 'protractor';

export class LbdFreeAngularcliPage {
  navigateTo(path: string = '/') {
    return browser.get(path);
  }

  getLoginHeadingText() {
    return element(by.css('h3.heading-section')).getText();
  }

  getLoginButtonText() {
    return element(by.buttonText('Ingresar')).getText();
  }
}
