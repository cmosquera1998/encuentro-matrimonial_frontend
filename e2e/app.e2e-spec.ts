import { LbdFreeAngularcliPage } from './app.po';

describe('lbd-free-angularcli App', function() {
  let page: LbdFreeAngularcliPage;

  beforeEach(() => {
    page = new LbdFreeAngularcliPage();
  });

  it('should display login screen heading', () => {
    page.navigateTo('/login');
    expect(page.getLoginHeadingText()).toEqual('Iniciar sesión');
  });

  it('should render login submit button', () => {
    page.navigateTo('/login');
    expect(page.getLoginButtonText()).toEqual('Ingresar');
  });
});
