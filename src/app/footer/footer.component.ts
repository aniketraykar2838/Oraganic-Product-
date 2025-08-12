import { Component } from '@angular/core';

@Component({
  selector: 'app-footer',
  templateUrl: './footer.component.html',
  styleUrls: ['./footer.component.css']
})
export class FooterComponent {
  newsletterEmail: string = '';
  newsletterSuccess: boolean = false;
  newsletterError: boolean = false;

  subscribeNewsletter() {
    if (this.validateEmail(this.newsletterEmail)) {
      this.newsletterSuccess = true;
      this.newsletterError = false;
      this.newsletterEmail = '';
      // Optional: store or send email to server
    } else {
      this.newsletterError = true;
      this.newsletterSuccess = false;
    }
  }

  validateEmail(email: string): boolean {
    const pattern = /^[\w-\.]+@([\w-]+\.)+[\w-]{2,4}$/;
    return pattern.test(email);
  }

  scrollToTop(): void {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
}
